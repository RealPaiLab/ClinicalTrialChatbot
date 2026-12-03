import type { z } from 'zod';
import type { settingsSchema } from '#config';
import type { ENVIRONMENTS } from '#constants';

export type Environment = (typeof ENVIRONMENTS)[number];

export type Settings = z.output<typeof settingsSchema>;
