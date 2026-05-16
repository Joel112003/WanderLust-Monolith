const required = (name) => {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === 'production') {
    console.error(`Missing required env var: ${name}`);
    process.exit(1);
  }
  return value || '';
};

module.exports = {
  ATLAS_DB:         required('ATLAS_DB'),
  JWT_SECRET:       required('JWT_SECRET'),
  ADMIN_JWT_SECRET: process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET || '',
  CLOUD_NAME:       process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUD_API_KEY:    process.env.CLOUDINARY_API_KEY || '',
  CLOUD_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  EMAIL_HOST:       process.env.EMAIL_HOST || '',
  EMAIL_USER:       process.env.EMAIL_USER || '',
  EMAIL_PASS:       process.env.EMAIL_PASS || '',
  FRONTEND_URL:     process.env.FRONTEND_URL || 'http://localhost:3000',
  PORT:             parseInt(process.env.PORT || '8000', 10),
  NODE_ENV:         process.env.NODE_ENV || 'development',
  IS_PROD:          process.env.NODE_ENV === 'production',
};
