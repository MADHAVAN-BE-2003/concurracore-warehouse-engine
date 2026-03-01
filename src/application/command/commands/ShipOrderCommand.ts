import { Command } from "../Command";

export class ShipOrderCommand implements Command {
  readonly type = "SHIP_ORDER";

  constructor(public readonly orderId: string) {}
}
