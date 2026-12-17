import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import { showBanner } from './Socket/banner.js';

// Tampilkan banner Beilyss (XEU MING) saat library dimuat.
showBanner();

export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export * from './Builder/ButtonV2.js';
export * from './Builder/CarouselV2.js';
export * from './Builder/ViewOnceAndEphemeral.js';
export * from './Builder/PollV2V3.js';
export * from './Builder/InteractiveV2.js';
export * from './Builder/UnsupportedFix.js';
export * from './Builder/AIRich.js';
export * from './Builder/GroupManager.js';
export * from './Builder/VCard.js';
export * from './Builder/MenuBuilder.js';
export * from './Builder/comment-metadata.js';
export { makeWASocket };
export default makeWASocket;
