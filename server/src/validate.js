import { AppError } from './errors.js';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isDateStr(value) {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function isObjectId(value) {
  return typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value);
}

/**
 * Validate `data` against a zod schema and throw a clean 400 on failure.
 */
export function parse(schema, data) {
  const result = schema.safeParse(data === undefined ? {} : data);
  if (result.success) return result.data;
  const issue = result.error.issues[0];
  const path = issue && issue.path && issue.path.length ? `${issue.path.join('.')}: ` : '';
  throw new AppError(400, `${path}${issue ? issue.message : 'Invalid request body'}`);
}

export function firstErrorMessage(error) {
  if (!error) return 'Invalid value';
  if (Array.isArray(error.issues) && error.issues[0]) return error.issues[0].message;
  return error.message || 'Invalid value';
}
