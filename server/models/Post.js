import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  topic: String,
  content: String,
  status: String,
  date: { type: Date, default: Date.now },
});

const Post = mongoose.model("Post", postSchema);
export default Post;
