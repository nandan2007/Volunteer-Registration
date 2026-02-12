import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    skills: String,
    status: { type: String, default: "Active" },
    hours: { type: Number, default: 0 },
    task: { type: String, default: "" }
});

const Volunteer = mongoose.model("Volunteer", volunteerSchema);

export default Volunteer;