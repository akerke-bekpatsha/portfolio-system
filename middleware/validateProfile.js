// Middleware: checks required fields before creating or updating a profile
const requiredFields = ['name', 'email', 'professionalTitle', 'biography'];

const validateProfile = (req, res, next) => {
  const body = req.body || {};

  const invalid = requiredFields.filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );

  if (invalid.length > 0) {
    const err = new Error(
      `Missing or invalid required fields: ${invalid.join(', ')}`
    );
    err.status = 400;
    return next(err);
  }

  next();
};

module.exports = validateProfile;
