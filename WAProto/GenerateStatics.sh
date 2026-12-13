#!/bin/sh
set -eu

PACKAGE_DIR="node_modules/@wppconnect/wa-proto"
if [ ! -f "$PACKAGE_DIR/WAProto.proto" ] || [ ! -f "$PACKAGE_DIR/dist/index.js" ]; then
  echo "@wppconnect/wa-proto is not installed. Run: npm install" >&2
  exit 1
fi

cp "$PACKAGE_DIR/WAProto.proto" ./WAProto/WAProto.proto
cat > ./WAProto/index.js <<'JS'
import waProtoRoot from '@wppconnect/wa-proto';

const proto = waProtoRoot.waproto;

if (!proto || typeof proto.Message?.encode !== 'function' || typeof proto.Message?.decode !== 'function') {
    throw new Error('Incompatible @wppconnect/wa-proto package: waproto.Message encode/decode is unavailable');
}

waProtoRoot.proto = proto;

export { proto };
export default waProtoRoot;
JS
cp "$PACKAGE_DIR/dist/index.d.ts" ./WAProto/wppconnect-index.d.ts
cat > ./WAProto/index.d.ts <<'DTS'
import { waproto } from '@wppconnect/wa-proto';

export { waproto as proto };

declare const waProtoRoot: {
    waproto: typeof waproto;
    proto: typeof waproto;
};

export default waProtoRoot;
DTS

echo "WAProto synced from @wppconnect/wa-proto $(node -p \"require('./node_modules/@wppconnect/wa-proto/package.json').version\")"
