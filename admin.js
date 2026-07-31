import { kafka } from './client.js';

async function init() {
    const admin = kafka.admin();
    console.log('Admin Connecting');
    await admin.connect();
    console.log('Admin Connected Successfully');

    console.log('Creating Topic [send-message]');
    await admin.createTopics({
        topics: [{
            topic: 'send-message',
            numPartitions: 2
        }]
    });
    console.log('Topic Created SuccessFully');

    console.log('Disconnecting Admin');
    await admin.disconnect();
}

init();