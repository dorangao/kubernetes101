const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Kubernetes Node.js app!');
});

app.listen(port, () => {
  console.log(`Node app is listening on port ${port}`);
});
