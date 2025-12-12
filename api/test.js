import express from 'express';

const app = express();
app.use(express.json());

app.get('/test', (req, res) => {
  res.json({ message: 'Test réussi !' });
});

app.listen(3001, () => {
  console.log('Test server listening on PORT: 3001');
});
