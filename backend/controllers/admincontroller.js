import Admin from "../model/admin.js";   // Capital A (Model)

// ---------------- REGISTER ADMIN ----------------
export const registerAdmin = async (req, res) => {
    try {
        const newAdmin = await Admin.create(req.body);
        res.status(201).json({
            message: "Admin registered successfully",
            data: newAdmin
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
};


// ---------------- LOGIN ADMIN ----------------
export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if admin exists
        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }

        // Check password
        if (admin.password !== password) {
            return res.status(401).json({ error: "Invalid password" });
        }

        res.status(200).json({
            message: "Login successful",
            data: admin
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
};