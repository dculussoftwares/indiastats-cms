/**
 * One-time Google sign-in for the AdSense importer (read-only AdSense access).
 *
 *   pnpm exec tsx scripts/adsense-auth.mts ~/Downloads/client_secret_XXXX.json
 *
 * Takes the JSON downloaded for a "Desktop app" OAuth client and writes the credentials to
 * `.env.adsense` (git-ignored, owner-only). Secrets are never printed.
 * Existing OPENPANEL_SERVER_* values in that file are kept.
 */
import { createHash, randomBytes } from 'node:crypto'
import { chmodSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'

const ENV_FILE = '.env.adsense'
const ADSENSE_ACCOUNT = 'accounts/pub-1763933782558190'

const clientFile = process.argv[2]
if (!clientFile) throw new Error('Pass the path to the downloaded OAuth client JSON file')

const client = JSON.parse(readFileSync(clientFile, 'utf8')).installed as
  | { client_id?: string; client_secret?: string }
  | undefined
if (!client?.client_id || !client.client_secret) {
  throw new Error('That file is not a "Desktop app" OAuth client file')
}

const state = randomBytes(24).toString('base64url')
const verifier = randomBytes(48).toString('base64url')
const server = createServer()
await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
const redirectUri = `http://127.0.0.1:${(server.address() as AddressInfo).port}`

const code = new Promise<string>((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Timed out waiting for sign-in')), 10 * 60_000)
  server.on('request', (req, res) => {
    const params = new URL(req.url ?? '/', redirectUri).searchParams
    // Ignore anything that is not the answer to this sign-in attempt.
    if (params.get('state') !== state) {
      res.writeHead(404).end()
      return
    }
    clearTimeout(timer)
    const value = params.get('code')
    res.writeHead(200, { 'Content-Type': 'text/plain', Connection: 'close' })
    res.end(value ? 'Signed in. You can close this tab.' : 'Sign-in was not completed.')
    if (value) resolve(value)
    else reject(new Error(`Sign-in was not completed: ${params.get('error')}`))
  })
})

const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
  client_id: client.client_id,
  redirect_uri: redirectUri,
  response_type: 'code',
  scope: 'https://www.googleapis.com/auth/adsense.readonly',
  access_type: 'offline',
  prompt: 'consent',
  state,
  code_challenge: createHash('sha256').update(verifier).digest('base64url'),
  code_challenge_method: 'S256',
})}`

console.log('Open this link, choose your AdSense Google account, and allow read-only access:\n')
console.log(authUrl)

let authCode: string
try {
  authCode = await code
} finally {
  server.close()
}

const res = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST',
  body: new URLSearchParams({
    grant_type: 'authorization_code',
    code: authCode,
    code_verifier: verifier,
    redirect_uri: redirectUri,
    client_id: client.client_id,
    client_secret: client.client_secret,
  }),
})
// Do not print the response body: it contains tokens.
if (!res.ok) throw new Error(`Token exchange failed: HTTP ${res.status}`)
const { refresh_token: refreshToken } = (await res.json()) as { refresh_token?: string }
if (!refreshToken) throw new Error('Google did not return a refresh token')

const kept = existsSync(ENV_FILE)
  ? readFileSync(ENV_FILE, 'utf8')
      .split('\n')
      .filter((line) => /^OPENPANEL_SERVER_CLIENT_(ID|SECRET)=./.test(line))
  : []
const openPanel = ['OPENPANEL_SERVER_CLIENT_ID', 'OPENPANEL_SERVER_CLIENT_SECRET'].map(
  (name) => kept.find((line) => line.startsWith(`${name}=`)) ?? `${name}=`,
)

writeFileSync(
  ENV_FILE,
  [
    `ADSENSE_ACCOUNT=${ADSENSE_ACCOUNT}`,
    `ADSENSE_OAUTH_CLIENT_ID=${client.client_id}`,
    `ADSENSE_OAUTH_CLIENT_SECRET=${client.client_secret}`,
    `ADSENSE_OAUTH_REFRESH_TOKEN=${refreshToken}`,
    ...openPanel,
    '',
  ].join('\n'),
  { mode: 0o600 },
)
chmodSync(ENV_FILE, 0o600)
console.log(`\nSaved credentials to ${ENV_FILE}.`)
