import * as readline from "readline";
import { CommandParser } from "./CommandParser";
import { CommandBus } from "../../application/command/CommandBus";

export class ConsoleInterface {
  constructor(
    private readonly parser: CommandParser,
    private readonly commandBus: CommandBus,
  ) {}

  public start(): void {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    console.log("ConcurraCore Warehouse Engine Started");
    console.log("Enter commands:");

    rl.on("line", (input) => {
      const command = this.parser.parse(input);

      if (!command) {
        console.log("Invalid command");
        return;
      }

      try {
        this.commandBus.dispatch(command);
      } catch (error: any) {
        console.error("Error:", error.message);
      }
    });
  }
}
