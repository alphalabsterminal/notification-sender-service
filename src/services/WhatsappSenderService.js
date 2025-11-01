import { SenderService } from "./SenderService.js";

export class WhatsappSenderService extends SenderService {
    async send(to, message) {
        console.log(`[WhatsApp] To: ${to} | Message: ${message}`);
        // TODO: use WA api
        await new Promise(r => setTimeout(r, 200));
    }
}