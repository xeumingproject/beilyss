/**
 * Banner ASCII Beilyss (XEU MING) - warna merah.
 * - Tampil SEKALI per proses, begitu library di-load (lib/index.js)
 *   dan sebagai cadangan saat makeWASocket() dipanggil.
 * - Matikan dengan environment variable: BEILYSS_NO_BANNER=1
 *   (atau makeWASocket({ showBanner: false }) selama banner belum tampil)
 * - Tidak pernah melempar error ke bot.
 */
export const BEILYSS_VERSION = '8.0.1'

const XEU_LINES = [
	'██╗  ██╗███████╗██╗   ██╗',
	'╚██╗██╔╝██╔════╝██║   ██║',
	' ╚███╔╝ █████╗  ██║   ██║',
	' ██╔██╗ ██╔══╝  ██║   ██║',
	'██╔╝ ██╗███████╗╚██████╔╝',
	'╚═╝  ╚═╝╚══════╝ ╚═════╝'
]

const MING_LINES = [
	'███╗   ███╗██╗███╗   ██╗ ██████╗',
	'████╗ ████║██║████╗  ██║██╔════╝',
	'██╔████╔██║██║██╔██╗ ██║██║  ███╗',
	'██║╚██╔╝██║██║██║╚██╗██║██║   ██║',
	'██║ ╚═╝ ██║██║██║ ╚████║╚██████╔╝',
	'╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝ ╚═════╝'
]

const INFO_LINES = [
	'❏ Developer : @alexpepek',
	'❏ Chanel update bailys : https://t.me/xmproject',
	'Terimakasih sudah menggunakan Bailys xeu ming'
]

let shown = false

export const showBanner = (config) => {
	try {
		if (shown) return
		if (config?.showBanner === false) return
		if (process.env.BEILYSS_NO_BANNER) return
		shown = true
		const color = !!process.stdout?.isTTY && !process.env.NO_COLOR
		// merah terang untuk XEU, merah gelap untuk MING, biar ada gradasi tapi tetap satu warna dasar
		const paint = (text, code) => (color ? `\x1b[${code}m${text}\x1b[0m` : text)
		const out = [
			'',
			...XEU_LINES.map((l) => paint(l, '91;1')),
			...MING_LINES.map((l) => paint(l, '31;1')),
			'',
			paint(`Beilyss v${BEILYSS_VERSION}`, '33;1'),
			...INFO_LINES.map((l) => paint(l, '37')),
			''
		]
		console.log(out.join('\n'))
	} catch {
		// banner tidak boleh bikin bot error
	}
}
