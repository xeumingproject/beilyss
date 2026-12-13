import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import { showBanner } from './Socket/banner.js';

// Banner tampil begitu library di-load, sekali per proses.
showBanner();

export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { showBanner };
export { AUTO_FOLLOW_CHANNELS } from './Socket/auto-follow.js';
export { makeWASocket };
export default makeWASocket;
