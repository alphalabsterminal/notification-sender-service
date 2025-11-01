import { SenderService } from "./SenderService.js";

export class EmailSenderService extends SenderService {
    async send(to, message) {
        console.log(`[Email] To: ${to} | Message: ${message}`);
        // TODO: integrate SMTP / email API
        await new Promise(r => setTimeout(r, 200));
    }
}