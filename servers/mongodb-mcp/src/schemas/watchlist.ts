import { z } from 'zod'

export const WatchlistStatusSchema = z.enum(['pending', 'contacted', 'joined'])

export const MetadataSchema = z.record(z.string(), z.unknown()).default({})

export const WatchlistInsertSchema = z.object({
  full_name: z.string().min(1, 'Full name is required'),
  email: z.string().email(),
  phone: z.string().min(3).max(50).optional(),
  website: z.string().url().optional(),
  job_title: z.string().optional(),
  company: z.string().optional(),
  experience: z.string().optional(),
  service_interest: z.string().optional(),
  engagement_type: z.string().optional(),
  motivation: z.string().optional(),
  goals: z.string().optional(),
  ai_experience: z.string().optional(),
  projects: z.string().optional(),
  metadata: MetadataSchema,
  status: WatchlistStatusSchema.default('pending'),
})

export type WatchlistInsertInput = z.infer<typeof WatchlistInsertSchema>

export const WatchlistFilterSchema = z
  .record(z.string(), z.unknown())
  .default({})
  .transform((value) => value ?? {})

export const ProjectionSchema = z.record(z.union([z.literal(0), z.literal(1), z.number()])).optional()

export const SortSchema = z.record(z.union([z.literal(1), z.literal(-1), z.number()])).optional()

export const FindArgsSchema = z.object({
  filter: WatchlistFilterSchema,
  limit: z.number().int().min(1).max(200).default(20),
  skip: z.number().int().min(0).default(0),
  sort: SortSchema,
  projection: ProjectionSchema,
})

export type FindArgs = z.infer<typeof FindArgsSchema>

export const UpdateArgsSchema = z.object({
  filter: WatchlistFilterSchema,
  update: z.record(z.string(), z.unknown()),
  options: z.record(z.string(), z.unknown()).optional(),
  many: z.boolean().default(false),
})

export type UpdateArgs = z.infer<typeof UpdateArgsSchema>

export const DeleteArgsSchema = z.object({
  filter: WatchlistFilterSchema,
  many: z.boolean().default(false),
})

export type DeleteArgs = z.infer<typeof DeleteArgsSchema>

export const AggregateArgsSchema = z.object({
  pipeline: z.array(z.record(z.string(), z.unknown())).nonempty('Pipeline must contain at least one stage'),
  options: z.record(z.string(), z.unknown()).optional(),
})

export type AggregateArgs = z.infer<typeof AggregateArgsSchema>

export const CountArgsSchema = z.object({
  filter: WatchlistFilterSchema,
})

export type CountArgs = z.infer<typeof CountArgsSchema>
