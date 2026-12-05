export class ApiResponse {
  static success(res, { statusCode = 200, message = 'OK', data = null, meta = null } = {}) {
    const payload = {
      success: true,
      message,
      data,
    };
    if (meta) payload.meta = meta;
    return res.status(statusCode).json(payload);
  }
}
