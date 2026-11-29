const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'latihan-dependensi-build',
    nodeVersion: process.version
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan pada port ${PORT}`);
  });
}

module.exports = app;
EOF
