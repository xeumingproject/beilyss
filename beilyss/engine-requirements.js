const [major, minor] = process.versions.node.split('.').map(Number)

// require() hanya bisa memuat paket ESM ini lewat fitur native Node "require(esm)",
// yang baru tersedia default mulai: 20.19.0, 22.12.0, dan semua versi 23+.
// import/ESM tetap jalan di semua Node >= 20, caveat ini cuma soal require().
const canRequireEsm =
	(major === 20 && minor >= 19) ||
	(major === 22 && minor >= 12) ||
	major >= 23

if (major < 20) {
	console.error(
		`\n❌ Beilyss requires Node.js 20 or newer.\n` +
		`   You are using Node.js ${process.versions.node}.\n` +
		`   Please upgrade to Node.js 20+ to proceed.\n`
	)
	process.exit(1)
}

if (!canRequireEsm) {
	console.warn(
		`\n⚠️  Beilyss v8 is an ESM package (import/export).\n` +
		`   You are using Node.js ${process.versions.node}.\n` +
		`   "import makeWASocket from '@xeumingproject/beilyss'" works fine on this version.\n` +
		`   "require('@xeumingproject/beilyss')" needs Node 20.19+, 22.12+, or 23+ to work\n` +
		`   (Node's native require(esm) support). On your version, require() will fail.\n` +
		`   Either upgrade Node, or switch your bot to "import" (see README).\n`
	)
}
