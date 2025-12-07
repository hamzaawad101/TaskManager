import mongoose from 'mongoose';

export const connectDB = async () => {
  await mongoose
    .connect(
      'mongodb+srv://hamzaawad101a_db_user:taskmanager25@cluster0.hrvzhry.mongodb.net/TaskManager'
    )
    .then(() => console.log('DB CONNECTED'));
};
