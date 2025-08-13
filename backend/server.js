// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const menuRoutes = require('./routes/menu');
const customerRoutes = require('./routes/customers'); 
const orderRoutes = require('./routes/orders');
const reviewRoutes = require("./routes/reviews");
const reportRoutes = require('./routes/reports');

app.use(cors());
app.use(express.json());

app.use("/api/menu", menuRoutes);     
app.use('/api/customers', customerRoutes); 
app.use('/api/orders', orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use('/api/reports', reportRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
