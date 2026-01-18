import type { CrumbContract } from "../core/contracts.js";
import { CrumbError } from "../core/errors.js";

type Infer<C> = C extends CrumbContract<infer T> ? T : never
type ObjectSchema = Record<string, CrumbContract<any>>
type ObjectOutput<S extends ObjectSchema> = {
    [key in keyof S]: Infer<S[key]>
}
type ObjectValidator<S extends ObjectSchema> = CrumbContract<ObjectOutput<S> | undefined> & {
    optional(): ObjectValidator<S>
}

export function object<S extends ObjectSchema>(schema: S): ObjectValidator<S>{
    const base: CrumbContract<ObjectOutput<S>> = {
        parse(value: unknown, path = []) {
            if (value === undefined) {
                throw new CrumbError({
                    message: "Expected object",
                    path,
                    expected: "object",
                    received: value
                })
            }

            if (typeof value !== 'object' || value === null || Array.isArray(value)) {
                throw new CrumbError({
                    message: "Expected object",
                    path,
                    expected: "object",
                    received: value
                })
            }

            const result: any = {}
            
            for (const key in schema) {
                const validator = schema[key]
                const input = (value as any)[key]

                result[key] = validator?.parse(input, [...path, key])
            }

            return result
        }
    }

    function withOptional(prev: CrumbContract<ObjectOutput<S> | undefined>): ObjectValidator<S>{
        return {
            parse(value: unknown, path = []) {
                if (value === undefined) {
                    return undefined
                }

                return prev.parse(value, path)
            },
            optional() {
                return withOptional(this)
            }
        }
    }

    return {
        ...base,
        optional() {
            return withOptional(this)
        },
    }
}