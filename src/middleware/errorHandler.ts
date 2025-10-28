import { Request, Response, NextFunction } from 'express';
import { Error as MongooseError } from 'mongoose';

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log for debugging (keep remote-safe in production)
  console.error(err);

  // Handle mongoose validation and cast errors
  if (err instanceof MongooseError.ValidationError) {
    return res.status(400).json({
      message: 'Validation Error',
      errors: Object.values(err.errors).map((e: any) => e.message),
    });
  }

  if (err instanceof MongooseError.CastError) {
    return res.status(400).json({ message: 'Invalid ID format' });
  }

  // If the code used next({ status, message }) or next({ status, message, errors })
  if (err && typeof err === 'object' && 'status' in err) {
    const status = (err as any).status || 500;
    const message = (err as any).message || 'Error';
    const errors = (err as any).errors;
    return res.status(status).json(errors ? { message, errors } : { message });
  }

  // Generic fallback
  return res.status(500).json({ message: 'Internal Server Error' });
};