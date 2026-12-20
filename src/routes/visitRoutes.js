const express = require("express");
const { requireAuth } = require("../middleware/requireAuth");
const router = express.Router();
const {
  showNewVisit,
  saveDraft,
  createVisit,
  removeVisit,
} = require("../controllers/reservationConrtroller");

router.post("/", requireAuth, createVisit);
router.get("/new", showNewVisit);
router.post("/draft", saveDraft);
router.post("/", createVisit);
router.post("/:id/delete", removeVisit);

module.exports = router;