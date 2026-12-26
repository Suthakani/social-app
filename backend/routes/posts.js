import { Router } from 'express';
import jwt from 'jsonwebtoken';
import Post from '../models/Post.js';
const router = Router();
const PAGE = 10;
function auth(req, res, next) {
  try {
    req.user = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again' });
  }
}
router.get('/', async (req, res) => {
  const filter = req.query.before ? { _id: { $lt: String(req.query.before) } } : {};
  const posts = await Post.find(filter).sort({ _id: -1 }).limit(PAGE + 1).lean();
  res.json({ posts: posts.slice(0, PAGE), hasMore: posts.length > PAGE });
});
router.post('/', auth, async (req, res) => {
  const text = String(req.body?.text ?? '').trim();
  const image = String(req.body?.image ?? '');
  if (!text && !image) return res.status(400).json({ message: 'Add some text or an image' });
  if (image && !image.startsWith('data:image/')) return res.status(400).json({ message: 'Invalid image' });
  res.status(201).json(await Post.create({ author: req.user.id, username: req.user.username, text, image }));
});
const send = (res, post) => (post ? res.json(post) : res.status(404).json({ message: 'Post not found' }));
router.post('/:id/like', auth, async (req, res) => {
  const { username } = req.user;
  const liked = await Post.exists({ _id: req.params.id, likes: username });
  const change = liked ? { $pull: { likes: username } } : { $addToSet: { likes: username } };
  send(res, await Post.findByIdAndUpdate(req.params.id, change, { new: true }));
});
router.post('/:id/comments', auth, async (req, res) => {
  const text = String(req.body?.text ?? '').trim();
  if (!text) return res.status(400).json({ message: 'Comment cannot be empty' });
  const change = { $push: { comments: { username: req.user.username, text } } };
  send(res, await Post.findByIdAndUpdate(req.params.id, change, { new: true, runValidators: true }));
});
export default router;