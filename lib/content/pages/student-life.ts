import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';

/** New sections, keyed `page/section`. */
export const STUDENT_LIFE_SECTIONS = {} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const STUDENT_LIFE_EXTRA: Record<string, Extra> = {};
