import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { uploadCommands } from './deploy-sftp.js'

test('deployment uploads resources before HTML and preserves unrelated remote files', () => {
  const commands = uploadCommands('/build/dist', '/', '/tmp/known_hosts')
  assert.ok(commands.indexOf('mirror --reverse') < commands.indexOf('-o "events/index.html"'))
  assert.ok(commands.indexOf('-o "events/index.html"') < commands.indexOf('-o "index.html"'))
  assert.match(commands, /--exclude-glob "\*\.html"/)
  assert.doesNotMatch(commands, /--delete/)
  assert.match(commands, /StrictHostKeyChecking=yes/)
})

test('deployment rejects ambiguous paths and command injection before connecting', () => {
  for (const remote of ['', '.', '../site', '/site/../other', '/site"; bye', '/site\nbye']) {
    assert.throws(() => uploadCommands('/build/dist', remote, '/tmp/known_hosts'))
  }
  assert.match(uploadCommands('/build/dist', '/website', '/tmp/known_hosts'), /cd "\/website"/)
})

test('missing credentials stop deployment before starting an SFTP client', () => {
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('SFTP_')))
  const result = spawnSync(process.execPath, [fileURLToPath(new URL('./deploy-sftp.js', import.meta.url))], { env, encoding: 'utf8' })
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /Missing deployment settings:/)
})
