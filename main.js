const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('ready', () => {
    console.log('Cliente está pronto!');
});

client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});

client.on('message_create', message => {
	if (message.body === 'oi') {
		// envie "oi, tudo bem?" de volta ao chat onde a mensagem foi enviada
		client.sendMessage(message.from, 'oi, tudo bem?');
	}
});

client.initialize();
