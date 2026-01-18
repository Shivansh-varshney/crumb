import type { CrumbContract } from "../core/contracts.js";
import { CrumbError } from "../core/errors.js";

type NumberValidator = CrumbContract<number> & {
    min(num: number): NumberValidator
    max(num: number): NumberValidator
    int(): NumberValidator
    positive(): NumberValidator
    negative(): NumberValidator
    finite(): NumberValidator
}

export function number(): NumberValidator {

    const base: CrumbContract<number> = {
        parse(value: unknown, path = []) {
            if (typeof value !== 'number' || Number.isNaN(value)) {
                throw new CrumbError({
                    message: "Expected number",
                    path,
                    expected: "number",
                    received: value
                })
            }

            return value
        }
    }

    function withMin(prev: CrumbContract<number>, num: number): NumberValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path)

                if (result < num) {
                    throw new CrumbError({
                        message: `Expected number >= ${num}`,
                        path,
                        expected: `Expected >= ${num}`,
                        received: value
                    })
                }

                return result;
            },
            min(num) {
                return withMin(this, num)
            },
            max(num) {
                return withMax(this, num)
            },
            int() {
                return withInt(this)
            },
            positive() {
                return withPositive(this)
            },
            negative(){
                return withNegative(this)
            },
            finite() {
                return withFinite(this)
            },
        }
    }

    function withMax(prev: CrumbContract<number>, num: number): NumberValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path)

                if (result > num) {
                    throw new CrumbError({
                        message: `Expected number <= ${num}`,
                        path,
                        expected: `Expected <= ${num}`,
                        received: value
                    })
                }

                return result;
            },
            min(num) {
                return withMin(this, num)
            },
            max(num) {
                return withMax(this, num)
            },
            int() {
                return withInt(this)
            },
            positive() {
                return withPositive(this)
            },
            negative(){
                return withNegative(this)
            },
            finite() {
                return withFinite(this)
            },
        }
    }

    function withInt(prev: CrumbContract<number>): NumberValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (!Number.isInteger(result)) {
                    throw new CrumbError({
                        message: "Expected integer",
                        path,
                        expected: `integer`,
                        received: value
                    })
                }

                return result;
            },
            min(num) {
                return withMin(this, num)
            },
            max(num) {
                return withMax(this, num)
            },
            int() {
                return withInt(this)
            },
            positive() {
                return withPositive(this)
            },
            negative(){
                return withNegative(this)
            },
            finite() {
                return withFinite(this)
            },
        }
    }

    function withPositive(prev: CrumbContract<number>): NumberValidator {
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);

                if (result <= 0) {
                    throw new CrumbError({
                        message: "Expected positive number",
                        path,
                        expected: `number > 0`,
                        received: value
                    })
                }
                return result;
            },
            min(num) {
                return withMin(this, num)
            },
            max(num) {
                return withMax(this, num)
            },
            int() {
                return withInt(this, )
            },
            positive() {
                return withPositive(this, )
            },
            negative(){
                return withNegative(this, )
            },
            finite() {
                return withFinite(this)
            },
        }
    }

    function withNegative(prev: CrumbContract<number>): NumberValidator{
        return {
            parse(value: unknown, path = []) {
                const result = prev.parse(value, path);
                
                if (result >= 0) {
                    throw new CrumbError({
                        message: "Expected negative number",
                        path, 
                        expected: "number < 0",
                        received: value
                    })
                }

                return result;
            },
            min(num) {
                return withMin(this, num)
            },
            max(num) {
                return withMax(this, num)
            },
            int() {
                return withInt(this)
            },
            positive() {
                return withPositive(this)
            },
            negative(){
                return withNegative(this)
            },
            finite() {
                return withFinite(this)
            },
        }
    }

    function withFinite(prev: CrumbContract<number>): NumberValidator{
        return {
            parse(value:unknown, path=[]) {
                const result = prev.parse(value, path);

                if (!Number.isFinite(result)) {
                    throw new CrumbError({
                        message: "Expected finite number",
                        path, 
                        expected: "finite number",
                        received: value
                    })
                }

                return result;
            },
            min(num) {
                return withMin(this, num)
            },
            max(num) {
                return withMax(this, num)
            },
            int() {
                return withInt(this)
            },
            positive() {
                return withPositive(this)
            },
            negative() {
                return withNegative(this)
            },
            finite() {
                return withFinite(this)
            },
        }
    }

    return {
        ...base,
        min(num) {
            return withMin(this, num)
        },
        max(num) {
            return withMax(this, num)
        },
        int() {
            return withInt(this)
        },
        positive() {
            return withPositive(this)
        },
        negative(){
            return withNegative(this)
        },
        finite() {
            return withFinite(this)
        },
    }
}