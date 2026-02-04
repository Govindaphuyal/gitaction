import express from 'express';
import { createServer } from 'http';

const app = express();
const PORT=process.env.PORT || 8000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello World!' });
});

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});