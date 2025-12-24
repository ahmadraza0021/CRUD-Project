import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import route from './routes/user.js';

dotenv.config(); // ✅ load env first

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4000;
const MONGOURL = process.env.MONGODB_URL;

// ✅ Routes before server start
app.use('/api/user', route);
// Example URLs:
// http://localhost:4000/api/user/create
// http://localhost:4000/api/user/getall
// http://localhost:4000/api/user/getone/:id
// http://localhost:4000/api/user/update/:id
// http://localhost:4000/api/user/delete/:id

mongoose.connect(MONGOURL).then(() => {
    console.log("✅ Database connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Database connection failed:", error);
  });
