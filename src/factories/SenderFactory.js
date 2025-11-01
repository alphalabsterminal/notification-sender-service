import { EmailSenderService } from "../services/EmailSenderService.js";
import { WhatsappSenderService } from "../services/WhatsappSenderService.js";
import { TelegramSenderService } from "../services/TelegramSenderService.js";

export class SenderFactory {
    constructor() {
        this.registry = {
            E: new EmailSenderService(),
            W: new WhatsappSenderService(),
            T: new TelegramSenderService(),
        };
    }

    getSender(platformCode) {
        return this.registry[platformCode.toUpperCase()] || null;
    }
}