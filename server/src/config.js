function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const config = {
  get isProd() {
    return process.env.NODE_ENV === 'production';
  },
  get isTest() {
    return process.env.NODE_ENV === 'test';
  },
  get port() {
    return Number(process.env.PORT) || 4000;
  },
  get mongoUri() {
    return requireEnv('MONGODB_URI');
  },
  get jwtSecret() {
    return requireEnv('JWT_SECRET');
  },
  get signupCode() {
    return (process.env.SIGNUP_CODE || '').trim();
  },
  get allowSignup() {
    return process.env.ALLOW_SIGNUP !== 'false' && this.signupCode.length > 0;
  },
  get trustProxy() {
    return process.env.TRUST_PROXY === '1' || process.env.TRUST_PROXY === 'true' || this.isProd;
  },
};

export function assertServerEnv() {
  const errors = [];
  if (!process.env.MONGODB_URI) errors.push('MONGODB_URI is required');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
    errors.push('JWT_SECRET is required and must be at least 16 characters');
  }
  if (errors.length) throw new Error(errors.join('; '));
}
