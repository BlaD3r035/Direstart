import {ERROR_CODES} from './errorCodes.js'

export default class ApiError extends Error {
  constructor(errorKey, details = null) {
    const errorDef = ERROR_CODES[errorKey] || ERROR_CODES.SERVER_ERROR;

    super(errorDef.message);
    this.statusCode = errorDef.status;
    this.code = errorDef.code;
    this.details = details; 
    Error.captureStackTrace(this, this.constructor);
  }
}