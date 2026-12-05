import * as projectService from '../services/project.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getPublicProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.listProjects({
    includeUnpublished: false,
    featured: req.query.featured,
    search: req.query.search,
  });

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Projects retrieved successfully.',
    data: projects,
    meta: { count: projects.length },
  });
});

export const getAdminProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.listProjects({
    includeUnpublished: true,
    featured: req.query.featured,
    search: req.query.search,
  });

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'All projects retrieved successfully.',
    data: projects,
    meta: { count: projects.length },
  });
});

export const getProjectByIdOrSlug = asyncHandler(async (req, res) => {
  const includeUnpublished = req.user?.role === 'ADMIN';
  const project = await projectService.getProjectByIdOrSlug(req.params.idOrSlug, {
    includeUnpublished,
  });

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Project retrieved successfully.',
    data: project,
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.body, req.user.id);

  return ApiResponse.success(res, {
    statusCode: 201,
    message: 'Project created successfully.',
    data: project,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.body);

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Project updated successfully.',
    data: project,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const deleted = await projectService.deleteProject(req.params.id);

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Project deleted successfully.',
    data: deleted,
  });
});
