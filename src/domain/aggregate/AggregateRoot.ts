export abstract class AggregateRoot {
  protected version: number = 0;

  public getVersion(): number {
    return this.version;
  }

  protected incrementVersion(): void {
    this.version++;
  }
}
