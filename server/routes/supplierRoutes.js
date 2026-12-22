const router = require("express").Router();
const c = require("../controllers/supplierController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.use(protect);
router.route("/").get(c.list).post(c.create);
router.route("/:id").put(c.update).delete(adminOnly, c.remove);

module.exports = router;
