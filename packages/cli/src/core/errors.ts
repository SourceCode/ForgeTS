export class ForgeError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ForgeError';
    }
}

export class UserError extends ForgeError {
    constructor(message: string, public readonly remediation?: string) {
        super(message);
        this.name = 'UserError';
    }
}

export class SystemError extends ForgeError {
    constructor(message: string, public readonly code?: string) {
        super(message);
        this.name = 'SystemError';
    }
}

export class ProgrammerError extends ForgeError {
    constructor(message: string) {
        super(`Internal Error: ${message}. This is a bug in the CLI.`);
        this.name = 'ProgrammerError';
    }
}
