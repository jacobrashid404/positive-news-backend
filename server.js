import express from 'express';
import "dotenv/config";
import newsRoutes from './routes/newRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use("/api/news", newsRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});