import { Command } from "../Command";

export class CreateProductCommand implements Command {
  readonly type = "CREATE_PRODUCT";

  constructor(
    public readonly productId: string,
    public readonly name: string,
    public readonly initialStock: number,
  ) {}
}
