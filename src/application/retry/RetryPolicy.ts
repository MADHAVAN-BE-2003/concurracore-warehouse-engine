export class RetryPolicy {
  constructor(private readonly maxAttempts: number = 3) {}

  public execute<T>(action: () => T): T {
    let attempts = 0;

    while (true) {
      try {
        return action();
      } catch (error) {
        attempts++;
        if (attempts >= this.maxAttempts) {
          throw error;
        }
      }
    }
  }
}
