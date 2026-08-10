import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const startServer = async () => {
  await connectDB();
  
  app.listen(env.PORT, () => {
    console.log(`[Server] Server is running on http://localhost:${env.PORT}`);
  });
};

startServer();
