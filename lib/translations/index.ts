import { en } from "./en";
import { sw } from "./sw";

type DeepStringify<T> = T extends readonly (infer U)[]
  ? readonly DeepStringify<U>[]
  : T extends boolean
    ? boolean
    : T extends number
      ? number
      : T extends object
        ? { [K in keyof T]: DeepStringify<T[K]> }
        : string;

export type Dictionary = DeepStringify<typeof en>;

const dictionaries: Record<string, Dictionary> = { en, sw };

export function getDictionary(locale: string): Dictionary {
  return dictionaries[locale] ?? en;
}
