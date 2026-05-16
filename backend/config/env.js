/**
 * config/env.js  (backend)
 * Single source of truth for all environment variables.
 * Validates required vars at startup and provides typed accessors.
 */

const required = (name) => {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === 'production') {
    console.error(`❌ Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value || '';
};

module.exports = {
  /** MongoDB connection string */
  ATLAS_DB: required('ATLAS_DB'),

  /** JWT secret for user tokens */
  JWT_SECRET: required('JWT_SECRET'),

  /** JWT secret for admin tokens */
  ADMIN_JWT_SECRET: process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET || '',

  /** Cloudinary configuration */
  CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUD_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUD_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',

  /** Email service */
  EMAIL_HOST: process.env.EMAIL_HOST || '',
  EMAIL_USER: process.env.EMAIL_USER || '',
  EMAIL_PASS: process.env.EMAIL_PASS || '',

  /** App URLs */
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
  PORT: parseInt(process.env.PORT || '8000', 10),

  /** Environment */
  NODE_ENV: process.env.NODE_ENV || 'development',
  IS_PROD: process.env.NODE_ENV === 'production',
};
