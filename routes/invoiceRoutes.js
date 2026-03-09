const router = require("express").Router();
const invoice = require("../controllers/invoiceController");
const auth = require("../middleware/auth");

router.get("/",auth,invoice.getInvoices);
router.post("/",auth,invoice.createInvoice);
router.put("/:id/status",auth,invoice.updateStatus);

module.exports = router;