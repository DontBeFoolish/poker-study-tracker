import { AppError } from '../errors.js';

export function notFound(req, res, next) {
  next(new AppError(404, 'Not found'));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  let status = 500;
  let message = 'Something went wrong on the server';

  if (err instanceof AppError) {
    status = err.status;
    message = err.message;
  } else if (err && (err.name === 'ValidationError' || err.name === 'CastError')) {
    status = 400;
    message = 'Invalid data';
  } else if (err && err.type === 'entity.too.large') {
    status = 413;
    message = 'That file is too large';
  } else if (err instanceof SyntaxError && err.status === 400) {
    status = 400;
    message = 'Malformed JSON body';
  }

  if (status >= 500) console.error('[error]', err);
  res.status(status).json({ error: message });
}
