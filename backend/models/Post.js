import mongoose from 'mongoose';
const comment = new mongoose.Schema({
  username: String,
  text: { type: String, required: true, maxlength: 500 },
}, { timestamps: true });
export default mongoose.model('Post', new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },
  text: { type: String, default: '', maxlength: 2000 },
  image: { type: String, default: '' }, 
  likes: [String], 
  comments: [comment],
}, { timestamps: true }));
