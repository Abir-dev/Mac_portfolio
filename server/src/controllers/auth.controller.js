import { env } from '../config/env.js';
import * as authService from '../services/auth.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getAuthCookieOptions } from '../utils/jwt.js';

export const login = asyncHandler(async (req, res) => {
  const { token, user } = await authService.loginAdmin(req.body);

  res.cookie(env.cookieName, token, getAuthCookieOptions());

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Logged in successfully.',
    data: { user, token },
  });
});

export const logout = asyncHandler(async (_req, res) => {
  const cookieOptions = getAuthCookieOptions();
  res.clearCookie(env.cookieName, {
    httpOnly: cookieOptions.httpOnly,
    secure: cookieOptions.secure,
    sameSite: cookieOptions.sameSite,
    path: cookieOptions.path,
  });

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Logged out successfully.',
    data: null,
  });
});

export const me = asyncHandler(async (req, res) => {
  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Authenticated user retrieved.',
    data: { user: req.user },
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  await authService.changeAdminPassword(req.user.id, req.body);

  return ApiResponse.success(res, {
    statusCode: 200,
    message: 'Password updated successfully.',
    data: null,
  });
});
