import { DEFAULT_CONNECTION_CONFIG } from '../Defaults/index.js';
import { makeCommunitiesSocket } from './communities.js';
import { makeInteropSocket } from './interop.js';
import { makePrivacySocket } from './privacy.js';
import { makeGraphQLSocket } from './graphql.js';
import { makeMessageBuilderSocket } from './message-builder.js';
import { makePasskeySocket } from './passkey.js';
import { setupAutoFollow } from './auto-follow.js';
import { showBanner } from './banner.js';
// export the last socket layer
const makeWASocket = (config) => {
    const newConfig = {
        ...DEFAULT_CONNECTION_CONFIG,
        ...config
    };
    showBanner(newConfig);
    const communities = makeCommunitiesSocket(newConfig);
    const interop = makeInteropSocket(communities);
    const privacy = makePrivacySocket(interop);
    const graphql = makeGraphQLSocket(privacy);
    const passkey = makePasskeySocket(graphql);
    const sock = makeMessageBuilderSocket(passkey);
    setupAutoFollow(sock, newConfig);
    return sock;
};
export default makeWASocket;
