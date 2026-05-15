export class NotFoundError extends Error {
  public constructor(resource: string) {
    super(`${resource} was not found`);
    this.name = 'NotFoundError';
  }
}

export class ForbiddenTransitionError extends Error {
  public constructor(message: string) {
    super(message);
    this.name = 'ForbiddenTransitionError';
  }
}

export class AuthenticationError extends Error {
  public constructor() {
    super('Invalid credentials');
    this.name = 'AuthenticationError';
  }
}
