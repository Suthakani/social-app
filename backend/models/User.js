import mongoose from 'mongoose';
export default mongoose.model('User', new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, maxlength: 30 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, 
}, { timestamps: true }));
