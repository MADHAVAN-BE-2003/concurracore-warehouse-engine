import { Command } from "../../application/command/Command";
import { CreateProductCommand } from "../../application/command/commands/CreateProductCommand";
import { RestockProductCommand } from "../../application/command/commands/RestockProductCommand";
import { PlaceOrderCommand } from "../../application/command/commands/PlaceOrderCommand";
import { CancelOrderCommand } from "../../application/command/commands/CancelOrderCommand";
import { ShipOrderCommand } from "../../application/command/commands/ShipOrderCommand";

export class CommandParser {
  public parse(input: string): Command | null {
    const parts = input.trim().split(" ");

    switch (parts[0]) {
      case "create-product":
        return new CreateProductCommand(parts[1], parts[2], Number(parts[3]));

      case "restock":
        return new RestockProductCommand(parts[1], Number(parts[2]));

      case "place-order":
        return new PlaceOrderCommand(parts[1], parts[2], Number(parts[3]));

      case "cancel-order":
        return new CancelOrderCommand(parts[1]);

      case "ship-order":
        return new ShipOrderCommand(parts[1]);

      default:
        return null;
    }
  }
}
