import { Command } from "./Command";
import { CommandHandler } from "./CommandHandler";

export class CommandHandlerRegistry {
  private readonly handlers = new Map<string, CommandHandler<any>>();

  register(type: string, handler: CommandHandler<any>): void {
    this.handlers.set(type, handler);
  }

  getHandler(command: Command): CommandHandler<any> {
    const handler = this.handlers.get(command.type);
    if (!handler) {
      throw new Error(`No handler registered for ${command.type}`);
    }
    return handler;
  }
}
