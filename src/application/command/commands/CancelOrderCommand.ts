import { Command } from "../Command";

export class CancelOrderCommand implements Command {
  readonly type = "CANCEL_ORDER";

  constructor(public readonly orderId: string) {}
}
