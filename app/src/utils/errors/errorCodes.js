export const ERROR_CODES = {
  MISSING_FIELDS: {
    code: "MISSING_FIELDS",
    status: 400,
    message: "Missing required fields",
  },
  INVALID_TYPE: {
    code: "INVALID_TYPE",
    status: 400,
    message: "Invalid field type",
  },
  USERNAME_EXISTS: {
    code: "USERNAME_EXISTS",
    status: 409,
    message: "This username already exists",
  },
  EMAIL_EXISTS: {
    code: "EMAIL_EXISTS",
    status: 409,
    message: "This email already exists",
  },
  NOT_FOUND: {
    code: "NOT_FOUND",
    status: 404,
    message: "Resource not found",
  },
  SERVER_ERROR: {
    code: "SERVER_ERROR",
    status: 500,
    message: "Internal server error",
  },
};
