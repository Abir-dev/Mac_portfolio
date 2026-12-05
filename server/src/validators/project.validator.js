import { z } from 'zod';

const optionalAssetOrUrl = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    if (typeof val !== 'string') return null;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (val) => {
      if (val === null) return true;
      if (val.startsWith('/')) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Must be a valid http(s) URL or a relative path starting with "/".' }
  );

const stringArrayField = z
  .union([z.array(z.string()), z.string()])
  .transform((val) => {
    if (Array.isArray(val)) {
      return val.map((item) => item.trim()).filter(Boolean);
    }
    return val
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  });

const techStackField = z
  .union([z.array(z.string()), z.string()])
  .transform((val) => {
    if (Array.isArray(val)) {
      return val.map((item) => item.trim()).filter(Boolean);
    }
    return val
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  });

export const createProjectSchema = z.object({
  title: z.string().trim().min(2, 'Project title must be at least 2 characters.').max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug can only contain lowercase letters, numbers, and hyphens.')
    .optional(),
  summary: z
    .union([z.string(), z.null(), z.undefined()])
    .transform((val) => (typeof val === 'string' && val.trim() ? val.trim() : null)),
  description: stringArrayField.default([]),
  techStack: techStackField.default([]),
  liveUrl: optionalAssetOrUrl.optional(),
  githubUrl: optionalAssetOrUrl.optional(),
  designUrl: optionalAssetOrUrl.optional(),
  imageUrl: optionalAssetOrUrl.optional(),
  finderPosition: z.string().trim().min(1).max(80).default('top-10 left-5'),
  windowPosition: z.string().trim().min(1).max(80).default('top-[5vh] left-5'),
  featured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export const updateProjectSchema = z
  .object({
    title: z.string().trim().min(2, 'Project title must be at least 2 characters.').max(120).optional(),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug can only contain lowercase letters, numbers, and hyphens.')
      .optional(),
    summary: z
      .union([z.string(), z.null()])
      .transform((val) => (typeof val === 'string' && val.trim() ? val.trim() : null))
      .optional(),
    description: stringArrayField.optional(),
    techStack: techStackField.optional(),
    liveUrl: optionalAssetOrUrl.optional(),
    githubUrl: optionalAssetOrUrl.optional(),
    designUrl: optionalAssetOrUrl.optional(),
    imageUrl: optionalAssetOrUrl.optional(),
    finderPosition: z.string().trim().min(1).max(80).optional(),
    windowPosition: z.string().trim().min(1).max(80).optional(),
    featured: z.boolean().optional(),
    isPublished: z.boolean().optional(),
    sortOrder: z.coerce.number().int().min(0).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Provide at least one field to update.',
  });
