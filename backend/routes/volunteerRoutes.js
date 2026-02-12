import express from "express";
import {
    registerVolunteer,
    getVolunteers,
    deleteVolunteer,
    updateVolunteerTracking
} from "../controllers/volunteerController.js";

const router = express.Router();

router.post("/", registerVolunteer);
router.get("/", getVolunteers);
router.delete("/:id", deleteVolunteer);
router.put("/:id", updateVolunteerTracking);   // tracking update

export default router;