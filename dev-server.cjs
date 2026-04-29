const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files from the root directory
app.use(express.static('.'));

// Serve the main HTML file for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(port, '0.0.0.0', () => {
  console.log(`Development server running at http://localhost:${port}`);
  console.log('Note: This is a basic Express server. For full development features, the Rollup/Vite issue needs to be resolved.');
});
