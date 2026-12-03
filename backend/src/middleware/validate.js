/**
 * Validates req.body against a Zod schema and returns 400 with formatted error messages on failure.
 * @param {import('zod').ZodType} schema
 */
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body ?? {});

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : 'body',
        message: issue.message,
      }));

      return res.status(400).json({
        error: errors.map((e) => `${e.field}: ${e.message}`).join('; '),
        errors,
      });
    }

    req.body = result.data;
    return next();
  };
}

module.exports = validate;
