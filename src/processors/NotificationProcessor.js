export class NotificationProcessor {
    constructor(senderFactory) {
        this.senderFactory = senderFactory;
    }

    async process(payload) {
        const { symbol, signal, time, platform, countryCode, phoneNumber, email } = payload;

        const msgText = `Signal: ${signal} | Symbol: ${symbol} | Time: ${new Date(time).toISOString()}`;
        const platforms = platform
            ? platform.replace(/\s+/g, "") // remove ALL whitespace
                .split(",")
                .filter(p => p.length > 0) // drop empty entries
                .map(p => p.toUpperCase())
            : [];

        const tasks = [];

        // Telegram is always sent, no recipient needed since the chat id has been declared in the .env.
        const telegramSender = this.senderFactory.getSender("T");
        if (telegramSender) {
            tasks.push(telegramSender.send(msgText));
        }

        // Handle WA (W) and Email (E) if configured
        for (const p of platforms) {
            const sender = this.senderFactory.getSender(p);
            if (!sender) {
                console.warn(`Unknown platform: ${p}`);
                continue;
            }

            if (p === "W") {
                tasks.push(sender.send(`${countryCode}${phoneNumber}`, msgText));
            } else if (p === "E") {
                tasks.push(sender.send(email, msgText));
            }
        }

        await Promise.all(tasks);
    }

}