export interface CommandHandler<T> {
  handle(command: T): void;
}
