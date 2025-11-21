const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Docker + Git Integration!');
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
