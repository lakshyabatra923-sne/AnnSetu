/**
 * Validates a request property ('body' | 'params' | 'query') against a Zod schema.
 * @param {'body'|'params'|'query'} target
 * @param {import('zod').ZodType} schema
 */
function validateTarget(target, schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req[target] ?? {});

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : target,
        message: issue.message,
      }));

      return res.status(400).json({
        error: errors.map((e) => `${e.field}: ${e.message}`).join('; '),
        errors,
      });
    }

    if (target === 'body') {
      req.body = result.data;
    }

    return next();
  };
}

/**
 * Validates req.body against a Zod schema and returns 400 with formatted error messages on failure.
 * @param {import('zod').ZodType} schema
 */
function validate(schema) {
  return validateTarget('body', schema);
}

validate.params = (schema) => validateTarget('params', schema);
validate.query = (schema) => validateTarget('query', schema);

module.exports = validate;
