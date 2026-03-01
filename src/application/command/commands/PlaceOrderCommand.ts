import { Command } from "../Command";

export class PlaceOrderCommand implements Command {
  readonly type = "PLACE_ORDER";

  constructor(
    public readonly orderId: string,
    public readonly productId: string,
    public readonly quantity: number,
  ) {}
}
