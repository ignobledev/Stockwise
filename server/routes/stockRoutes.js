const router = require("express").Router();
const c = require("../controllers/stockController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.post("/in", c.stockIn);
router.post("/out", c.stockOut);
router.get("/history", c.history);

module.exports = router;
