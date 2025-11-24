const express = require('express');
const router = express.Router();

const BookingService = require('../../services/mysql/bookingService');
const BookingHandler = require('./handler');

const bookingService = new BookingService();
const bookingController = new BookingHandler(bookingService);

router.get('/', bookingController.getAll.bind(bookingController));
router.post('/', bookingController.create.bind(bookingController));

module.exports = router;