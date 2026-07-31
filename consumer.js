import { kafka } from './client.js';

const groupId = process.argv[2];

async function init() {
    const consumer = kafka.consumer({ groupId });
    console.log('Consumer Connecting');
    await consumer.connect();
    console.log('Consumer Connected Successfully');

    await consumer.subscribe({ topics: ['send-message'], fromBeginning: true });

    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(`${groupId}: ${topic}: PART:${partition}: ${message.value.toString()}`);
        },
    });
}

init();