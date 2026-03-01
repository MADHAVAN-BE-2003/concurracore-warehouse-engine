import { AggregateRoot } from "../aggregate/AggregateRoot";

export class Product extends AggregateRoot {
  private readonly id: string;
  private readonly name: string;
  private availableQuantity: number;
  private reservedQuantity: number;

  constructor(id: string, name: string, initialStock: number) {
    super();

    if (initialStock < 0) {
      throw new Error("Initial stock cannot be negative");
    }

    this.id = id;
    this.name = name;
    this.availableQuantity = initialStock;
    this.reservedQuantity = 0;
  }

  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getAvailable(): number {
    return this.availableQuantity;
  }

  public getReserved(): number {
    return this.reservedQuantity;
  }

  public reserve(quantity: number): void {
    if (quantity <= 0) {
      throw new Error("Reserve quantity must be positive");
    }

    if (this.availableQuantity < quantity) {
      throw new Error("Insufficient stock available");
    }

    this.availableQuantity -= quantity;
    this.reservedQuantity += quantity;
    this.incrementVersion();
  }

  public release(quantity: number): void {
    if (quantity <= 0) {
      throw new Error("Release quantity must be positive");
    }

    if (this.reservedQuantity < quantity) {
      throw new Error("Cannot release more than reserved");
    }

    this.reservedQuantity -= quantity;
    this.availableQuantity += quantity;
    this.incrementVersion();
  }

  public restock(quantity: number): void {
    if (quantity <= 0) {
      throw new Error("Restock quantity must be positive");
    }

    this.availableQuantity += quantity;
    this.incrementVersion();
  }

  public static rehydrate(
    id: string,
    name: string,
    available: number,
    reserved: number,
    version: number,
  ): Product {
    const product = new Product(id, name, available + reserved);
    product.availableQuantity = available;
    product.reservedQuantity = reserved;
    product.version = version;
    return product;
  }
}
