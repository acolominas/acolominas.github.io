import { en } from './en';
import { es } from './es';
import { ca } from './ca';
import type { Content, Lang } from './shared';

export const content: Record<Lang, Content> = { en, es, ca };
export * from './shared';
