import { Router } from 'express';
import * as projectController from '../controllers/project.controller.js';
import { authenticate, requireAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createProjectSchema, updateProjectSchema } from '../validators/project.validator.js';

const router = Router();

// Public routes
router.get('/', projectController.getPublicProjects);

// Admin routes (ordered before /:idOrSlug so "admin" isn't treated as a slug)
router.get('/admin', authenticate, requireAdmin, projectController.getAdminProjects);
router.post(
  '/',
  authenticate,
  requireAdmin,
  validate(createProjectSchema),
  projectController.createProject
);
router.patch(
  '/:id',
  authenticate,
  requireAdmin,
  validate(updateProjectSchema),
  projectController.updateProject
);
router.delete('/:id', authenticate, requireAdmin, projectController.deleteProject);

// Public single project lookup
router.get('/:idOrSlug', projectController.getProjectByIdOrSlug);

export default router;
