import waProtoRoot from '@wppconnect/wa-proto';

const proto = waProtoRoot.waproto;

if (!proto || typeof proto.Message?.encode !== 'function' || typeof proto.Message?.decode !== 'function') {
    throw new Error('Incompatible @wppconnect/wa-proto package: waproto.Message encode/decode is unavailable');
}

waProtoRoot.proto = proto;

export { proto };
export default waProtoRoot;
