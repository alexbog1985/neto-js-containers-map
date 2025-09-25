export class ErrorRepository {
  constructor() {
    this.errors = new Map([
      [404, 'Page not found'],
      [500, 'Internal server error'],
    ]);
  }

  translate(code) {
    return this.errors.get(code) || 'Unknown error';
  }
}
