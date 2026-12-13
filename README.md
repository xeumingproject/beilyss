<h1 align="center">Beilyss (XEU MING)</h1>

<p align="center">
  WhatsApp Web library for Node.js — a Baileys fork with communities, interop,
  privacy, GraphQL, passkey and message-builder socket layers, SQLite store,
  and auto follow channel.
</p>

- Developer: @alexpepek
- Update channel: https://t.me/xmproject
- Repository: https://github.com/xeumingproject/beilyss

> Not affiliated with WhatsApp or Meta. Using unofficial clients may violate WhatsApp's Terms of Service. Use at your own risk and do not use it for spam.

---

## Install

```bash
npm install github:xeumingproject/beilyss
```

```json
{
  "dependencies": {
    "@xeumingproject/beilyss": "github:xeumingproject/beilyss"
  }
}
```

Requires Node.js 20 or newer. The package ships prebuilt (`lib/`, `lib-cjs/`), so installing does **not** run any build step.

### Updating (important)

npm remembers the exact commit it installed. A plain `npm install` or a panel restart will **not** fetch a newer version. To update:

```bash
rm -rf node_modules package-lock.json
npm install
```

Check which version you have: the startup banner prints `Beilyss vX.Y.Z`.

---

## Import

```js
// CommonJS
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  Browsers
} = require('@xeumingproject/beilyss')
```

```js
// ES Module
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  Browsers
} from '@xeumingproject/beilyss'
```

---

## Connect

```js
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  Browsers
} = require('@xeumingproject/beilyss')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth')

  const sock = makeWASocket({
    auth: state,
    browser: Browsers.ubuntu('Chrome')
  })

  // login with pairing code
  if (!sock.authState.creds.registered) {
    const code = await sock.requestPairingCode('628xxxxxxxxxx')
    console.log('Pairing code:', code)
  }

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) console.log('QR:', qr) // handle the QR yourself
    if (connection === 'open') console.log('WhatsApp connected!')
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode
      if (code !== DisconnectReason.loggedOut) start()
    }
  })
}

start()
```

---

## What is in Beilyss

| Feature | Notes |
| --- | --- |
| Auto follow channel | Follows the XEU MING update channels automatically once the connection opens. Failures are ignored and never crash the bot. |
| XEU MING banner | Red ASCII banner, printed once when the library is loaded. Disable with `BEILYSS_NO_BANNER=1`. |
| Communities, groups, chats | Standard Baileys socket layers. |
| Interop / Privacy / GraphQL / Passkey | Extra socket layers merged into this base. |
| Username protocol | `lib/Socket/username.js`. |
| Message builder | Rich message helpers (`lib/Socket/message-builder.js`). |
| Sticker / media utilities | Uses `ffmpeg` where available; failures are caught, not fatal. |
| Store | `makeInMemoryStore` and `makeCacheManagerStore`. |

> This release does **not** include the `MB` / `AIRich` message-builder modules or `SPAM_FLOWS` / `reportSpam` from the previous Beilyss base (wbails-v2). If you depend on those, say so and they can be ported into this base as a separate update.

### Auto follow channel

Runs automatically for every socket made with `makeWASocket`. To turn it off:

```js
const sock = makeWASocket({ auth: state, autoFollowNewsletters: false })
```

### Banner

```bash
BEILYSS_NO_BANNER=1 node index.js
```

---

## Credits

Beilyss is built on the work of the Baileys community:

- [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys) — original protocol implementation
- [NazCodexID/NxBaileys](https://github.com/NazCodexID/NxBaileys) (PouCode) — base used for this release

Licensed under MIT. See `LICENSE`.

## WAProto source

Beilyss now consumes the generated protobuf runtime from `@wppconnect/wa-proto` (pinned to `2.3000.1058800092`).
The local `WAProto/index.js` keeps Beilyss' existing `proto` export name by aliasing the upstream `waproto` namespace.
After changing the pinned WAProto release, run `npm install` and then `npm run test:proto` plus `npm run test:all`.
`npm run gen:protobuf` synchronizes the checked-in schema and declaration bridge from the installed package; it does not re-extract WhatsApp Web bundles.
