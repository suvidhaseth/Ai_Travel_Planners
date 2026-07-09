// import express from "express";
// import { createTrip } from "../controllers/tripController.js";
// import authMiddleware from "../middlewares/authMiddleware.js";

// const router = express.Router();

// router.post("/", authMiddleware, createTrip);

// export default router;
import express from "express";
import {
  createTrip,
  getMyTrips,
  getSingleTrip,
  updateTrip,
  deleteTrip,
} from "../controllers/tripController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createTrip);
router.get("/", authMiddleware, getMyTrips);
router.get("/:id", authMiddleware, getSingleTrip);
router.put("/:id", authMiddleware, updateTrip);
router.delete("/:id", authMiddleware, deleteTrip);

export default router;