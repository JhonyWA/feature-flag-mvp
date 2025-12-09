import joi from '@hapi/joi';

// schema base reutilizável para key
const keySchema = joi
  .string()
  .trim()
  .min(3)
  .max(100)
  .pattern(/^[a-zA-Z0-9\-_]+$/)
  .messages({
    'string.pattern.base':
      'key must contain only letters, numbers, "-" and "_" (no spaces or special characters)',
  });

const flagRegisterValidate = (data) => {
  const schema = joi.object({
    key: keySchema.required(),
    name: joi.string().trim().min(3).max(200).required(),
    description: joi.string().allow(null, '').max(1000),
    enabled: joi.boolean().optional(),
  });

  return schema.validate(data);
};

const flegEditValidate = (data) => {
  const schema = joi.object({
    key: keySchema.optional(),
    name: joi.string().trim().min(3).max(200).optional(),
    description: joi.string().allow(null, '').max(1000).optional(),
    enabled: joi.boolean().optional(),
  });

  return schema.validate(data);
};

export { flagRegisterValidate, flegEditValidate };
