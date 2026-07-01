const router = require('express').Router();
const auth = require('../middleware/auth');
const { createOrder, getUserOrders } = require('../controllers/orderController');
router.post('/', auth, createOrder);
router.get('/my', auth, getUserOrders);
module.exports = router;
