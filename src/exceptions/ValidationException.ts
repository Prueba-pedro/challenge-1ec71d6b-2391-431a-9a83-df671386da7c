export class ConnectivityException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConnectivityException';
  }
}