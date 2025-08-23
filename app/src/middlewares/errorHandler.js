import ApiError from "../utils/errors/apiError.js";

export default function errorHandler(err,req,res,next){
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      type:"error",
      code: err.code,
      message: err.message,
      ...(err.details && { details: err.details }),
    });
  }

  console.error("Unexpected error:", err);

  return res.status(500).json({
    code: "SERVER_ERROR",
    message: "Internal server error",
  });
}