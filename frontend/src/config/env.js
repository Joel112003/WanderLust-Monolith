

const env = {
  API_URL: import.meta.env.VITE_APP_API_URL || 'http://localhost:8000',

  MAPBOX_TOKEN: import.meta.env.VITE_APP_MAPBOX_TOKEN || '',

  RAZORPAY_KEY: import.meta.env.VITE_RAZORPAY_KEY_ID || '',

  NODE_ENV: import.meta.env.MODE || 'development',

  IS_PROD: import.meta.env.PROD === true,
};

export default env;
