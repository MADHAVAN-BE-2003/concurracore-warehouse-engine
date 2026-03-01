export class VersionConflictError extends Error {
  constructor(message: string = "Version conflict detected") {
    super(message);
    this.name = "VersionConflictError";
  }
}
