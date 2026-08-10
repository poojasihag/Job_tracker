import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  PORT: process.env.PORT || '5000',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/job_tracker_db',
  JWT_SECRET: process.env.JWT_SECRET || 'fallback_jwt_secret_key_12345',
};
