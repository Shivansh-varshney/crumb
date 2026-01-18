import type { CrumbPath } from "./errors.js"

export interface CrumbContract<T> {
    parse(value: unknown, path?: CrumbPath): T
}
