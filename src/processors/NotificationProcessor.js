export class NotificationProcessor {
    constructor(senderFactory) {
        this.senderFactory = senderFactory;
    }

    async process(payload) {
        const { symbol, signal, time, userId, data, platform, countryCode, phoneNumber, email } = payload;

        const prev = data[0]; // ~1 hour ago
        const curr = data[data.length - 1]; // latest

        const msgText =
            `Signal: ${signal}\n` +
            `Symbol: ${symbol}\n` +
            `Funding Rate: ${prev?.fundingRate ?? "N/A"} -> ${curr?.fundingRate ?? "N/A"}\n` +
            `Open Interests: ${prev?.openInterest ?? "N/A"} -> ${curr?.openInterest ?? "N/A"}\n` +
            `VDelta: ${prev?.vdelta ?? "N/A"} -> ${curr?.vdelta ?? "N/A"}\n` +
            `Market Cap: ${prev?.marketCap ?? "N/A"} -> ${curr?.marketCap ?? "N/A"}`;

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