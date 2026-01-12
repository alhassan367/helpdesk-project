export const validateRequest = (schema) => {
  return (req, res, next) => {
    const options = {
      abortEarly: false,   // return all errors, not just the first
      allowUnknown: true,  // allow extra fields not in schema
      stripUnknown: true   // remove unknown fields
    };

    const { error, value } = schema.validateRequest(req.body, options);

    if (error) {
      return res.status(400).json({
        message: "Validation error",
        details: error.details.map((detail) => detail.message)
      });
    }

    req.body = value; // sanitized input
    next();
  };
};