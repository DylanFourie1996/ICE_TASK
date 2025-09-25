const mongoose = require("mongoose");

function Register(UserModel) {
    return async (req, res) => {
        const { Email, Password } = req.body;

        if (!Email || !Password) {
            return res.status(400).json({ error: "Email and Password are required" });
        }
        try {
            const existingUser = await UserModel.find({ Email }).exec();
            if (existingUser.length > 0) {
                return res.status(400).json({ error: "Email already in use" });
            }

            const saltrounds = 10;
            const hasedPassword = await bcrypt.hash(Password, saltrounds);
            const newUser = new UserModel({
                Email,
                Password : hasedPassword,
                UserID: new mongoose.Types.ObjectId().toHexString(),
                role: "2", 
            });
            await newUser.save();
            res.status(201).json({ message: "User registered successfully" });
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: "Server error" });
        }
    };
}