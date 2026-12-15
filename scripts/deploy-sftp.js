import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, rmdirSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const quote = (value) => `"${value.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`

export function uploadCommands(dist, remote, knownHosts) {
  assert.ok(/^\/[A-Za-z0-9._/-]*$/.test(remote), 'SFTP_REMOTE_DIR must be an absolute SFTP directory')
  assert.ok(!remote.split('/').includes('..'), 'SFTP_REMOTE_DIR cannot contain parent traversal')
  return [
    'set cmd:fail-exit yes',
    'set net:timeout 20',
    'set net:max-retries 2',
    'set sftp:auto-confirm no',
    `set sftp:connect-program ${quote(`ssh -a -x -o StrictHostKeyChecking=yes -o UserKnownHostsFile=${knownHosts}`)}`,
    'set xfer:use-temp-file yes',
    'set xfer:temp-file-name .*.uploading',
    `cd ${quote(remote)}`,
    `mirror --reverse --parallel=2 --no-perms --transfer-all --exclude-glob "*.html" ${quote(dist)} "."`,
    'mkdir -p events || cd events',
    `cd ${quote(remote)}`,
    `put ${quote(join(dist, 'events/index.html'))} -o "events/index.html"`,
    `put ${quote(join(dist, 'index.html'))} -o "index.html"`,
    'bye',
    '',
  ].join('\n')
}

function deploy() {
  const required = ['SFTP_HOST', 'SFTP_USERNAME', 'SFTP_PASSWORD', 'SFTP_KNOWN_HOSTS', 'SFTP_REMOTE_DIR']
  const missing = required.filter((name) => !process.env[name]?.trim())
  assert.equal(missing.length, 0, `Missing deployment settings: ${missing.join(', ')}`)
  const { SFTP_HOST: host, SFTP_USERNAME: username, SFTP_KNOWN_HOSTS: knownHosts, SFTP_REMOTE_DIR: remote } = process.env
  assert.ok(/^[A-Za-z0-9][A-Za-z0-9.-]*$/.test(host), 'Invalid SFTP_HOST')
  assert.ok(/^[A-Za-z0-9._-]+$/.test(username), 'Invalid SFTP_USERNAME')
  const dist = fileURLToPath(new URL('../dist', import.meta.url))
  for (const page of ['index.html', 'events/index.html']) {
    assert.ok(statSync(join(dist, page)).isFile(), `Build the site before deployment: ${page}`)
  }
  const temporary = mkdtempSync(join(tmpdir(), 'literra-sftp-'))
  try {
    const keyFile = join(temporary, 'known_hosts')
    writeFileSync(keyFile, `${knownHosts.trim()}\n`, { mode: 0o600 })
    const commands = uploadCommands(dist, remote, keyFile)
    const result = spawnSync('lftp', ['--norc', '--env-password', '-u', username, '-p', '22', `sftp://${host}`], {
      input: commands,
      stdio: ['pipe', 'inherit', 'inherit'],
      env: { ...process.env, LFTP_PASSWORD: process.env.SFTP_PASSWORD },
    })
    if (result.error) throw result.error
    assert.equal(result.status, 0, 'SFTP upload failed; inspect the transfer log above')
    console.log('Uploaded static files, then HTML pages. Existing unrelated remote files were retained.')
  } finally {
    rmSync(join(temporary, 'known_hosts'), { force: true })
    rmdirSync(temporary)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    deploy()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
