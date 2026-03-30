const express = require('express');
const { bookTable, getMyReservations, getAllReservations, updateReservationStatus } = require('../controllers/reservationController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, bookTable);
router.get('/my', protect, getMyReservations);
router.get('/all', protect, admin, getAllReservations);
router.put('/:id', protect, admin, updateReservationStatus);

module.exports = router;
