const db = require('../../config/db');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');

class BookingService {
    constructor() {
        this.db = db;
    }

    async checkAvailability(facility_id, tanggal_booking) {
        const query = 'SELECT COUNT(*) AS cnt FROM bookings WHERE facility_id = ? AND tanggal_booking = ?';
        const [rows] = await this.db.query(query, [facility_id, tanggal_booking]);
        const cnt = rows[0].cnt || rows[0]['COUNT(*)'] || 0;
        return Number(cnt) === 0;
    }

    async createBooking(payload) {
        const { facility_id, tanggal_booking } = payload;

        const isAvailable = await this.checkAvailability(facility_id, tanggal_booking);

        if (!isAvailable) {
            throw new InvariantError('Gagal melakukan booking. Jadwal sudah terisi penuh.');
        }

        const query = 'INSERT INTO bookings (facility_id, tanggal_booking) VALUES (?, ?)';
        const [result] = await this.db.query(query, [facility_id, tanggal_booking]);

        return result.insertId;
    }

    async getAllBookings() {
        const query = 'SELECT * FROM bookings';
        const [rows] = await this.db.query(query);
        return rows;
    }

    async getBookingById(id) {
        const query = 'SELECT * FROM bookings WHERE id = ?';
        const [rows] = await this.db.query(query, [id]);

        if (rows.length === 0) {
            throw new NotFoundError('Booking tidak ditemukan');
        }

        return rows[0];
    }
}

module.exports = BookingService;