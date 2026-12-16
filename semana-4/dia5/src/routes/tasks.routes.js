const express = require("express");
const taskController = require("../controllers/tasks.controller");

const router = express.Router();

router.get("/stats", taskController.stats);
router.get("/", taskController.list);
router.get("/:id", taskController.getById);
router.post("/", taskController.create);
router.put("/:id", taskController.update);
router.delete("/:id", taskController.remove);
router.post("/:id/complete", taskController.complete);

module.exports = router;
