import type { CrumbContract } from "../core/contracts.js";
import { CrumbError } from "../core/errors.js";

type BooleanValidator<T extends boolean | undefined> = CrumbContract<T> & {
    true(): BooleanValidator<T>
    false(): BooleanValidator<T>
    optional(): BooleanValidator<T | undefined>
}

export function boolean(): BooleanValidator<boolean> {
    
    const base: CrumbContract<boolean> = {
        parse(value: unknown, path = []) {
            if (typeof value !== "boolean") {
                throw new CrumbError({
                    message: "Expected boolean",
                    path,
                    expected: "boolean",
                    received: value
                })
            }
            return value
        }
    }

    function withFalse<T extends boolean | undefined>(prev: CrumbContract<T>): BooleanValidator<T> {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (result === undefined) {
                    return result
                }
                
                if (result !== false) {
                    throw new CrumbError({
                        message: "Expected false",
                        path,
                        expected: "false",
                        received: value
                    })
                }

                return result
            },
            false() {
                return withFalse(this)
            },
            true() {
                return withTrue(this)
            },
            optional() {
                return withOptional(this)
            }
        }
    }

    function withTrue<T extends boolean | undefined>(prev: CrumbContract<T>): BooleanValidator<T> {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (result === undefined) {
                    return result
                }
                if (result !== true) {
                    throw new CrumbError({
                        message: "Expected true",
                        path,
                        expected: "true",
                        received: value
                    })
                }

                return result
            },
            false() {
                return withFalse(this)
            },
            true() {
                return withTrue(this)
            },
            optional() {
                return withOptional(this)
            }
        }
    }

    function withOptional<T extends boolean | undefined>(prev: CrumbContract<T>): BooleanValidator<T | undefined> {
        return {
            parse(value: unknown, path = []) {

                if (value === undefined) {
                    return undefined;
                }

                return prev.parse(value, path)
            },
            false() {
                return withFalse(this)
            },
            true() {
                return withTrue(this)
            },
            optional() {
                return withOptional(this)
            }
        }
    }

    return {
        ...base,
        false() {
            return withFalse(this)
        },
        true() {
            return withTrue(this)
        },
        optional() {
            return withOptional(this)
        }
    }
}