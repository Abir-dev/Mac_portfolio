import prisma from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'project';
}

async function ensureUniqueSlug(baseSlug, excludeId = null) {
  let candidate = slugify(baseSlug);
  let counter = 2;

  while (true) {
    const existing = await prisma.project.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) {
      return candidate;
    }

    candidate = `${slugify(baseSlug)}-${counter}`;
    counter += 1;
  }
}

export async function listProjects({ includeUnpublished = false, featured, search } = {}) {
  const where = {};

  if (!includeUnpublished) {
    where.isPublished = true;
  }
  if (featured === 'true') {
    where.featured = true;
  }
  if (search && search.trim()) {
    where.OR = [
      { title: { contains: search.trim(), mode: 'insensitive' } },
      { summary: { contains: search.trim(), mode: 'insensitive' } },
    ];
  }

  return prisma.project.findMany({
    where,
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
  });
}

export async function getProjectByIdOrSlug(idOrSlug, { includeUnpublished = false } = {}) {
  const project = await prisma.project.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
    },
  });

  if (!project || (!includeUnpublished && !project.isPublished)) {
    throw new ApiError(404, 'Project not found.');
  }

  return project;
}

export async function createProject(data, userId) {
  const slug = await ensureUniqueSlug(data.slug || data.title);

  return prisma.project.create({
    data: {
      ...data,
      slug,
      createdById: userId,
    },
  });
}

export async function updateProject(id, data) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { id: true, slug: true },
  });

  if (!existing) {
    throw new ApiError(404, 'Project not found.');
  }

  const updateData = { ...data };
  if (data.slug) {
    updateData.slug = await ensureUniqueSlug(data.slug, id);
  }

  return prisma.project.update({
    where: { id },
    data: updateData,
  });
}

export async function deleteProject(id) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) {
    throw new ApiError(404, 'Project not found.');
  }

  await prisma.project.delete({
    where: { id },
  });

  return { id };
}
