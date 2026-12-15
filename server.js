const http = require('http');
const app = require('./app.js');

const PORT = process.env.PORT || 5001;

const httpServer = http.createServer(app);

httpServer.listen(PORT, () => {
  console.log('[server] Server is listening on port ', PORT);
});
