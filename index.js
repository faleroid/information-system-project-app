require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./src/middlewares/errorHandler');
const app = express();

const PORT = process.env.PORT || 3000;

const bookingsRoutes = require('./src/api/bookings/routes');

app.use(cors());
app.use(express.json());
app.use('/bookings', bookingsRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});