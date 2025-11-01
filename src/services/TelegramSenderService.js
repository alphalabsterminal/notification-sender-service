import dotenv from "dotenv";
dotenv.config();
import { SenderService } from "./SenderService.js";
import axios from "axios";

export class TelegramSenderService extends SenderService {
    constructor() {
        super();
        this.to = process.env.TELE_BOT_CHAT_ID;
        this.botToken = process.env.TELE_BOT_TOKEN;
        this.baseUrl = `https://api.telegram.org/bot${this.botToken}`;
    }

    async send(message) {
        try {
            const res = await axios.post(`${this.baseUrl}/sendMessage`, {
                chat_id: this.to,
                text: message,
            });

            console.log(`[Telegram] Sent to ${this.to}: ${message}`);
            return res.data;
        } catch (err) {
            console.error("[Telegram] Error sending:", err.response?.data || err.message);
            throw err;
        }
    }
}