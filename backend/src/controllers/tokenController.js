import Token from "../models/Token.js";
import Counter from "../models/Counter.js";
import mongoose from "mongoose";
import Service from "../models/Service.js";

export const requestToken = async (req, res) => {
  try {
    const { serviceId, purpose, notes } = req.body;
    const userId = req.user._id;

    if (!purpose) {
      return res.status(400).json({ message: "Purpose is required" });
    }

    const serviceObjectId = new mongoose.Types.ObjectId(serviceId);

    //duplicate active tokens
    const existingToken = await Token.findOne({
      userId,
      serviceId: serviceObjectId,
      status: { $in: ["requested", "accepted"] },
    });

    if (existingToken) {
      return res.status(400).json({
        message: "Already have an active token for this service",
      });
    }

    const counter = await Counter.findOne({
      serviceId: serviceObjectId,
    }).sort({ queueLength: 1 });

    if (!counter) {
      return res
        .status(404)
        .json({ message: "No counters available" });
    }

    const activeCount = await Token.countDocuments({
      serviceId: serviceObjectId,
      status: { $in: ["requested", "accepted"] },
    });

    counter.queueLength += 1;
    await counter.save();

    const AVERAGE_TIME = 5;
    const expectedTime = activeCount * AVERAGE_TIME;

    const service = await Service.findById(serviceObjectId);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    if (!service.prefix) {
      return res.status(400).json({ message: "Service prefix not configured" });
    }

    const tokenNo = `${service.prefix}${String(counter.queueLength).padStart(2, "0")}`;

    const token = await Token.create({
      userId,
      serviceId: serviceObjectId,
      counterId: counter._id,
      tokenNumber: tokenNo,
      expectedTime,
      purpose,
      notes,
    });

    const io = req.app.get("io");
    io.emit("tokenUpdated", { serviceId });

    res.status(201).json({ message: "Token requested", token });
  } catch (error) {
    console.error("TOKEN ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

const recalculateETA = async (serviceId) => {
  const tokens = await Token.find({
    serviceId,
    status: { $in: ["requested", "accepted"] },
  }).sort({ createdAt: 1 });

  const AVERAGE_TIME = 5;

  for (let i = 0; i < tokens.length; i++) {
    tokens[i].expectedTime = i * AVERAGE_TIME;
    await tokens[i].save();
  }
};


// USER
export const getMyTokens = async (req, res) => {
  try {
    const tokens = await Token.find({ userId: req.user._id })
      .populate("serviceId", "name type location")
      .sort({ createdAt: -1 });

    res.json(tokens);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// SERVICE ADMIN
export const getServiceTokens = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const tokens = await Token.find({ serviceId })
      .populate("userId", "name phone")
      .populate("serviceId", "name type location")
      .sort({ createdAt: 1 });

    res.json(tokens);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// SERVICE ADMIN: Accept token
export const acceptToken = async (req, res) => {
  try {
    const token = await Token.findById(req.params.id);

    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }

    token.status = "accepted";
    await token.save();

    await recalculateETA(token.serviceId);

    const io = req.app.get("io");
    io.emit("tokenUpdated", token);

    res.json({ message: "Token accepted", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// SERVICE ADMIN
export const completeToken = async (req, res) => {
  try {
    const token = await Token.findById(req.params.id);

    if (!token) {
      return res.status(404).json({ message: "Token not found" });
    }

    token.status = "completed";
    await token.save();

    const counter = await Counter.findById(token.counterId);
    if (counter && counter.queueLength > 0) {
      counter.queueLength -= 1;
      await counter.save();
    }

await recalculateETA(token.serviceId);

    const io = req.app.get("io");
    io.emit("tokenUpdated", token);

    res.json({ message: "Token completed", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllTokens = async (req, res) => {
  try {
    const tokens = await Token.find()
      .populate("userId", "name phone")
      .populate("serviceId", "name location type")
      .sort({ createdAt: -1 });

    res.json(tokens);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
