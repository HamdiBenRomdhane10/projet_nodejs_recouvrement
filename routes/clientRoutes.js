const router = require("express").Router();
const client = require("../controllers/clientController");
const auth = require("../middleware/auth");

router.get("/",auth,client.getClients);
router.post("/",auth,client.createClient);
router.put("/:id",auth,client.updateClient);
router.delete("/:id",auth,client.deleteClient);

module.exports = router;