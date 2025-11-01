import { kafka } from "../config/kafka.js";

export async function createConsumer(groupId, topic, handler) {
    const consumer = kafka.consumer({ groupId });
    console.log(`[Kafka] Creating consumer with groupId=${groupId}`);

    await consumer.connect();
    console.log("[Kafka] Connected to broker");

    await consumer.subscribe({ topic, fromBeginning: true });
    console.log(`[Kafka] Subscribed to topic: ${topic}`);

    await consumer.run({
        eachMessage: async ({ message }) => {
            try {
                const payload = JSON.parse(message.value.toString());
                await handler(payload);
            } catch (err) {
                console.error("Error processing message:", err);
            }
        },
    });
}