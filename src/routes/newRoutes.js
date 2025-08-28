import express from 'express';
import { fetchPositiveNews } from '../services/newsService';

const router = express.Router();

router.get('/positive', async (req, res) => {
  try {
    const articles = await fetchPositiveNews();
    res.json(articles);
  } catch (error) {
    console.error("Error fetching news: ", error);
    res.status(500).json({ error: 'Failed to fetch news articles' });
  }
});

export default router;