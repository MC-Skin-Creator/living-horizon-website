import type { LINKS } from '../config/site';

/** A link of `LINKS`: an address, or an anchor of this page (`#…`). */
export type LinkKey = keyof typeof LINKS;

/**
 * A piece of a sentence: plain text, a setting's name (`em`), a file or a value (`code`), or
 * a link. Each language orders the pieces of its own sentence, as with `{ before, after }`.
 */
export type Segment = string | { em: string } | { code: string } | { link: LinkKey; text: string };

/** A paragraph, or a bulleted list of them. */
export type Block = Segment[] | { list: Segment[][] };

export interface Question {
  q: string;
  /** The answer, block by block. */
  a: Block[];
}

/** Keeps each question's key in `Messages` and checks every answer against `Question`. */
export function questions<K extends string>(items: Record<K, Question>): Record<K, Question> {
  return items;
}

/** A part of a feature's details: a heading and its blocks. */
export interface Detail {
  title: string;
  body: Block[];
}

/** Checks every part of a feature's details against `Detail`. */
export function details(items: Detail[]): Detail[] {
  return items;
}

/** The lines of a feature: one list of short sentences, as the changelog writes them. */
export function bullets(lines: Segment[][]): Block[] {
  return [{ list: lines }];
}
