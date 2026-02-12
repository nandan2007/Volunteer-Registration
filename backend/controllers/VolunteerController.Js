import Volunteer from "../model/volunteer.js";

// Register Volunteer
export const registerVolunteer = async (req, res) => {
    try {
        const volunteer = new Volunteer(req.body);
        await volunteer.save();
        res.status(201).json({ message: "Volunteer registered successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Volunteers
export const getVolunteers = async (req, res) => {
    try {
        const volunteers = await Volunteer.find();
        res.json(volunteers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete Volunteer
export const deleteVolunteer = async (req, res) => {
    try {
        await Volunteer.findByIdAndDelete(req.params.id);
        res.json({ message: "Volunteer deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update Tracking
export const updateVolunteerTracking = async (req, res) => {
    try {
        const volunteer = await Volunteer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(volunteer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};