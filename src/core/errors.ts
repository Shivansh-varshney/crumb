export type CrumbPath = Array<string | number>

export class CrumbError extends Error {
    readonly path: CrumbPath
    readonly expected: string
    readonly received: unknown

    constructor(options: {
        message: string
        path?: CrumbPath
        expected: string
        received: unknown
    }) {
        super(options.message);
        this.name = "CrumbError"
        this.path = options.path ?? []
        this.expected = options.expected
        this.received = options.received
    }

    toJSON() {
        return {
            name: this.name,
            message: this.message,
            path: this.path,
            expected: this.expected,
            received: this.received
        }
    }
}