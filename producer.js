import { kafka } from './client.js';
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

async function init() {
    const producer = kafka.producer();

    console.log('Producer Connecting');

    await producer.connect();
    console.log('Producer Connected Successfully');

    rl.setPrompt('> ');
    rl.prompt();

    rl.on('line', async (line) => {
        const [input, output] = line.split(' ');

        await producer.send({
            topic: 'send-message',
            messages: [{
                partition: input.toLowerCase() === 'thor' ? 0 : 1,
                key: input,
                value: JSON.stringify({ message: output }),
            },
        ],
        });
    }).on('close', async () => {
        await producer.disconnect();
        console.log('Producer Disconnected');
    });

    
}

init();