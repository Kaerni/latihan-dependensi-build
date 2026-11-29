const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.json({ status: 'ok', service: 'latihan-dependensi-build', nodeVersion: process.version }));
if (require.main === module) { app.listen(PORT, () => console.log('Server running on port ' + PORT)); }
module.exports = app;
const rusak = (; 
