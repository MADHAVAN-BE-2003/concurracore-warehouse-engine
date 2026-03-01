import { Command } from "./Command";
import { CommandHandlerRegistry } from "./CommandHandlerRegistry";

export class CommandBus {
  constructor(private readonly registry: CommandHandlerRegistry) {}

  dispatch(command: Command): void {
    const handler = this.registry.getHandler(command);
    handler.handle(command);
  }
}
