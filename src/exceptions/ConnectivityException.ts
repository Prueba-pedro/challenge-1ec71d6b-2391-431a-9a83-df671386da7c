export class FraudException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FraudException';
  }
}