import { Command } from "../Command";

export class RestockProductCommand implements Command {
  readonly type = "RESTOCK_PRODUCT";

  constructor(
    public readonly productId: string,
    public readonly quantity: number,
  ) {}
}
