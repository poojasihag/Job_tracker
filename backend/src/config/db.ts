import mongoose from 'mongoose';
import { env } from './env';

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(env.MONGODB_URI);
    console.log(`[MongoDB] Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error('[MongoDB] Connection Error:', error?.message || error);
    console.warn('[MongoDB] Please ensure MongoDB is running on 127.0.0.1:27017 or update MONGODB_URI in backend/.env');
  }
};
