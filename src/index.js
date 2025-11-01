import { SenderFactory } from "./factories/SenderFactory.js";
import { NotificationProcessor } from "./processors/NotificationProcessor.js";
import { createConsumer } from "./consumers/KafkaConsumer.js";

const senderFactory = new SenderFactory();
const processor = new NotificationProcessor(senderFactory);

async function start() {
    await createConsumer(
        "notification-sender",
        "signal-notifications",
        payload => processor.process(payload)
    );
}

start().catch(console.error);