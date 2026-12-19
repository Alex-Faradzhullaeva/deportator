import { Injectable } from "@nestjs/common";

@Injectable()
export class SmsSender {
  send(phone: string, text: string): void {
    console.log(`[sms] ${phone}: ${text}`);
  }
}
