#!/usr/bin/env node
import { string } from "./validators/string.js";
import { boolean } from "./validators/boolean.js";
import { number } from "./validators/number.js";
import { array } from "./validators/array.js";
import { object } from "./validators/objects.js";

export const crumb = {
    string,
    boolean,
    number,
    array,
    object
}

export type {CrumbError} from "./core/errors.js"