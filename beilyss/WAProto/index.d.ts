import { waproto } from '@wppconnect/wa-proto';

export { waproto as proto };

declare const waProtoRoot: {
    waproto: typeof waproto;
    proto: typeof waproto;
};

export default waProtoRoot;
