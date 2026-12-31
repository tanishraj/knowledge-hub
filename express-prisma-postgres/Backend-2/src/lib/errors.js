export class AppError extends Error {
  constructor(message, status, code, options) {
    super(message, options);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}
