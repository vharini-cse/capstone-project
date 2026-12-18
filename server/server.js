const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// User schema: MongoDB collection is "users"
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});

// Waste report schema: MongoDB collection is "wastereports"
const wasteReportSchema = new mongoose.Schema({
  area: {
    type: String,
    required: true,
    trim: true,
  },
  landmark: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    minlength: 10,
  },
  wasteType: {
    type: String,
    required: true,
    enum: ["Household", "Plastic", "Construction", "Other"],
  },
  status: {
    type: String,
    enum: ["Reported", "In Progress", "Collected"],
    default: "Reported",
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", userSchema);
const WasteReport = mongoose.model("WasteReport", wasteReportSchema);

// Check that the server is running
app.get("/", (req, res) => {
  res.send("Smart Waste Management API is running");
});

// Create a user record (no login or password)
app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// View user records
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a report and connect it to a user by email.
// If that email is new, create a user record first.
app.post("/api/reports", async (req, res) => {
  try {
    const {
      name,
      email,
      area,
      landmark,
      description,
      wasteType,
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Reporter name and email are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    let user = await User.findOne({ email: normalizedEmail });

    if (user) {
      user.name = name.trim();
      await user.save();
    } else {
      user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
      });
    }

    const report = await WasteReport.create({
      area,
      landmark,
      description,
      wasteType,
      reportedBy: user._id,
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// View all reports
app.get("/api/reports", async (req, res) => {
  try {
    const reports = await WasteReport.find()
      .populate("reportedBy", "name email")
      .sort({ date: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View reports for an email address
app.get("/api/reports/user/:email", async (req, res) => {
  try {
    const email = req.params.email.trim().toLowerCase();
    const user = await User.findOne({ email });

    if (!user) {
      return res.json([]);
    }

    const reports = await WasteReport.find({ reportedBy: user._id })
      .populate("reportedBy", "name email")
      .sort({ date: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View one report by its ID
app.get("/api/reports/:id", async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id)
      .populate("reportedBy", "name email");

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Edit a report while its status is Reported
app.put("/api/reports/:id", async (req, res) => {
  try {
    const report = await WasteReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    if (report.status !== "Reported") {
      return res.status(400).json({
        message: "Only Reported items can be edited",
      });
    }

    const { area, landmark, description, wasteType } = req.body;

    if (area !== undefined) report.area = area;
    if (landmark !== undefined) report.landmark = landmark;
    if (description !== undefined) report.description = description;
    if (wasteType !== undefined) report.wasteType = wasteType;

    await report.save();
    res.json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a report's status
app.patch("/api/reports/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Reported", "In Progress", "Collected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid report status" });
    }

    const report = await WasteReport.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a report
app.delete("/api/reports/:id", async (req, res) => {
  try {
    const report = await WasteReport.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    res.json({ message: "Report deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Connect to the local MongoDB database, then start the server
mongoose
  .connect("mongodb://127.0.0.1:27017/smart_waste_management")
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });