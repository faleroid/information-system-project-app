class BookingHandler {
    constructor(bookingService) {
        this.bookingService = bookingService;
    }

    async getAll(req, res, next) {
        try {
            const result = await this.bookingService.getAllBookings();

            return res.status(200).json({
                status: 'success',
                data: result
            });
        } catch (err) {
            return next(err);
        }
    }

    async create(req, res, next) {
        try {
            const newId = await this.bookingService.createBooking(req.body);

            return res.status(201).json({
                status: 'success',
                message: 'Booking berhasil ditambahkan',
                data: { bookingId: newId }
            });
        } catch (err) {
            return next(err);
        }
    }
}

module.exports = BookingHandler;