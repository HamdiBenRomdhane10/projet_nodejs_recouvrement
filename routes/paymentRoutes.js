const router = require("express").Router();
const payment = require("../controllers/paymentController");
const auth = require("../middleware/auth");

router.get("/",auth,payment.getPayments);
router.post("/",auth,payment.createPayment);

module.exports = router;