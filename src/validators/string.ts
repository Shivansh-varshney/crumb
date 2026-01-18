import type { CrumbContract } from "../core/contracts.js";
import { CrumbError } from "../core/errors.js";

type StringValidator = CrumbContract<string> & {
    min(length: number): StringValidator
    max(length: number): StringValidator
    email(): StringValidator
    nonempty(): StringValidator
    regex(pattern: RegExp): StringValidator
    startsWith(prefix: string): StringValidator
    endsWith(suffix: string): StringValidator
    length(length: number): StringValidator
}

const validEmail = /\w+@\w+\.\w+/;

export function string(): StringValidator {

    const base: CrumbContract<string> = {
        parse(value: unknown, path = []) {
            if (typeof value !== "string") {
                throw new CrumbError({
                    message: "Expected string",
                    path,
                    expected: "string",
                    received: value
                })
            }

            return value
        }
    }

    function withMin(prev: CrumbContract<string>, minLength: number): StringValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path)

                if (result.length < minLength) {
                    throw new CrumbError({
                        message: `Expected string length >= ${minLength}`,
                        path,
                        expected: `string(length >= ${minLength}), got ${result.length}`,
                        received: value
                    })
                }

                return result
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    function withMax(prev: CrumbContract<string>, maxlength: number): StringValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path)

                if (result.length > maxlength) {
                    throw new CrumbError({
                        message: `Expected string length =< ${maxlength}`,
                        path,
                        expected: `string(length =< ${maxlength}), got ${result.length}`,
                        received: value
                    })
                }

                return result
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    function withEmail(prev: CrumbContract<string>): StringValidator {
        return {
            parse(value: unknown, path = []) {

                const result = prev.parse(value, path)

                if (!validEmail.test(result)) {
                    throw new CrumbError({
                        message: 'Not a valid email.',
                        path,
                        expected: "Email address",
                        received: value
                    })
                }

                return result;
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    function withNonEmpty(prev: CrumbContract<string>): StringValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path)

                if (result.length === 0) {
                    throw new CrumbError({
                        message: "String length is zero",
                        path,
                        expected: "string(length > 0)",
                        received: value
                    })
                }

                return result;
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },

        }
    }

    function withRegex(prev: CrumbContract<string>, pattern: RegExp): StringValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (!pattern.test(result)) {
                    throw new CrumbError({
                        message: "Regex failed",
                        path,
                        expected: `${pattern} was the expected pattern`,
                        received: value
                    })
                }

                return result;
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    function withPrefix(prev: CrumbContract<string>, prefix: string): StringValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (!result.startsWith(prefix)) {
                    throw new CrumbError({
                        message: "Does not start with given prefix",
                        path,
                        expected: `add ${prefix} as prefix`,
                        received: value
                    })
                }

                return result;
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    function withSuffix(prev: CrumbContract<string>, suffix: string): StringValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (!result.endsWith(suffix)) {
                    throw new CrumbError({
                        message: "Does not end with given suffix",
                        path,
                        expected: `add ${suffix} as suffix`,
                        received: value
                    })
                }

                return result;
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    function withLength(prev: CrumbContract<string>, length: number): StringValidator{
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path)

                if (result.length !== length) {
                    throw new CrumbError({
                        message: `Expected string length = ${length}`,
                        path,
                        expected: `string(length = ${length}), got ${result.length}`,
                        received: value
                    })
                }

                return result
            },
            min(length: number) {
                return withMin(this, length)
            },
            max(length: number) {
                return withMax(this, length)
            },
            email() {
                return withEmail(this)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            regex(pattern) {
                return withRegex(this, pattern)
            },
            startsWith(prefix) {
                return withPrefix(this, prefix)
            },
            endsWith(suffix) {
                return withSuffix(this, suffix)
            },
            length(length) {
                return withLength(this, length)
            },
        }
    }

    return {
        ...base,
        min(length: number) {
            return withMin(this, length)
        },
        max(length: number) {
            return withMax(this, length)
        },
        email() {
            return withEmail(this)
        },
        nonempty() {
            return withNonEmpty(this)
        },
        regex(pattern) {
            return withRegex(this, pattern)
        },
        startsWith(prefix) {
            return withPrefix(this, prefix)
        },
        endsWith(suffix) {
            return withSuffix(this, suffix)
        },
        length(length) {
            return withLength(this, length)
        },
    }
}
