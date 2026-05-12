const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {
  getAffirmations,
  createAffirmation,
  updateAffirmation,
  deleteAffirmation
} = require(
  "../controllers/affirmationController"
);

router.get(
  "/",
  authMiddleware,
  getAffirmations
);

router.post(
  "/",
  authMiddleware,
  createAffirmation
);

router.put(
  "/:id",
  authMiddleware,
  updateAffirmation
);

router.delete(
  "/:id",
  authMiddleware,
  deleteAffirmation
);

module.exports = router;