import express from "express";
import protect from "../middlewares/auth.js";
import {
  submitPublicEnquiry,
  getPublicEnquiries,
  getPrivateEnquiries,
  claimLead,
} from "../controllers/enquiryController.js";

const router = express.Router();

// Public endpoint (no auth)
router.post("/public", submitPublicEnquiry);

// Protected endpoints
router.get("/public", protect, getPublicEnquiries);
router.get("/private", protect, getPrivateEnquiries);
router.patch("/:id/claim", protect, claimLead);

export default router;
