import type { CrumbContract } from "../core/contracts.js";
import { CrumbError } from "../core/errors.js";

type ArrayValidator<T> = CrumbContract<T[] | undefined> & {
    of<U>(contract: CrumbContract<U>): ArrayValidator<U>
    min(length: number): ArrayValidator<T>
    max(length: number): ArrayValidator<T>
    nonempty(): ArrayValidator<T>
    optional(): ArrayValidator<T>
}

export function array(): ArrayValidator<unknown>{

    const base: CrumbContract<unknown[]>={
        parse(value: unknown, path = []) {
            if (!Array.isArray(value)) {
                throw new CrumbError({
                    message: "Expected array",
                    path,
                    expected: "array []",
                    received: value
                })
            }

            return value
        }
    }

    function withOf<U>(prev: CrumbContract<unknown[] | undefined>, contract: CrumbContract<U>): ArrayValidator<U>{
        return {
            parse(value: unknown, path = []) {
                
                const array = prev.parse(value, path)
                
                if (array === undefined) {
                    return undefined
                }

                array.forEach((element, index) => {
                    contract.parse(element, [...path, index])
                });

                return array as U[]
            },
            of(contract) {
                return withOf(this, contract)
            },
            min(length){
                return withMin(this, length)
            },
            max(length){
                return withMax(this, length)
            },
            nonempty(){
                return withNonEmpty(this)
            },
            optional() {
                return withOptional(this)
            },
        }
    }

    function withMin<T>(prev: CrumbContract<T[] | undefined>, length: number): ArrayValidator<T>{
        return {
            parse(value: unknown, path = []) {

                const array = prev.parse(value, path);
                
                if (array === undefined) {
                    return undefined
                }

                if (array.length < length) {
                    throw new CrumbError({
                        message: `Expected array length >= ${length}`,
                        path,
                        expected: `array length >= ${length}`,
                        received: value
                    })
                }

                return array as T[]
            },
            of(contract) {
                return withOf(this, contract)
            },
            min(length){
                return withMin(this, length)
            },
            max(length){
                return withMax(this, length)
            },
            nonempty(){
                return withNonEmpty(this)
            },
            optional() {
                return withOptional(this)
            },
        }
    }

    function withMax<T>(prev: CrumbContract<T[] | undefined>, length: number): ArrayValidator<T>{
        return {
            parse(value: unknown, path = []) {
                const array = prev.parse(value, path);

                if (array === undefined) {
                    return undefined
                }

                if (array.length > length) {
                    throw new CrumbError({
                        message: `Expected array length <= ${length}`,
                        path,
                        expected: `array length <= ${length}`,
                        received: value
                    })
                }

                return array as T[]
            },
            of(contract) {
                return withOf(this, contract)
            },
            min(length) {
                return withMin(this, length)
            },
            max(length){
                return withMax(this, length)
            },
            nonempty(){
                return withNonEmpty(this)
            },
            optional() {
                return withOptional(this)
            },
        }
    }

    function withNonEmpty<T>(prev: CrumbContract<T[] | undefined>): ArrayValidator<T>{
        return {
            parse(value: unknown, path = []) {

                const array = prev.parse(value, path);
                
                if (array === undefined) {
                    return undefined
                }

                if (array.length === 0) {
                    throw new CrumbError({
                        message: `Expected array length > 0`,
                        path,
                        expected: `array length > 0`,
                        received: value
                    })
                }

                return array as T[]
            },
            of(contract) {
                return withOf(this, contract)
            },
            min(length) {
                return withMin(this, length)
            },
            max(length) {
                return withMax(this, length)
            },
            nonempty(){
                return withNonEmpty(this)
            },
            optional() {
                return withOptional(this)
            },
        }
    }

    function withOptional<T>(prev: CrumbContract<T[] | undefined>): ArrayValidator<T>{
        return {
            parse(value:unknown, path=[]) {
                if (value === undefined) {
                    return undefined
                }

                return prev.parse(value, path);
            },
            of(contract) {
                return withOf(this, contract)
            },
            min(length) {
                return withMin(this, length)
            },
            max(length) {
                return withMax(this, length)
            },
            nonempty() {
                return withNonEmpty(this)
            },
            optional() {
                return withOptional(this)
            },
        }
    }

    return {
        ...base,
        of(contract) {
            return withOf(this, contract)
        },
        min(length){
            return withMin(this, length)
        },
        max(length){
            return withMax(this, length)
        },
        nonempty(){
            return withNonEmpty(this)
        },
        optional() {
            return withOptional(this)
        },
    }
}