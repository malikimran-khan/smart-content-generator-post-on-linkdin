import Post from "../models/Post.js";
import { postLinkedIn } from "../puppeteer/linkedinPoster.js";

export const postToLinkedIn = async (req, res) => {
  const { topic, content } = req.body;

  try {
    const result = await postLinkedIn(content);
    const newPost = new Post({
      topic,
      content,
      status: result ? "Posted" : "Failed",
    });
    await newPost.save();

    res.json({ success: true, status: result ? "Posted" : "Failed" });
  } catch (err) {
    console.error("LinkedIn posting error:", err.message);
    res.status(500).json({ error: "Failed to post to LinkedIn" });
  }
};
