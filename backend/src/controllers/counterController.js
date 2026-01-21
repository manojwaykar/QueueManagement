import Token from "../models/Token.js";
import Counter from "../models/Counter.js";
import Inventory from "../models/Inventory.js";

export const nextCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const counter = await Counter.findById(id);
    if (!counter) {
      return res.status(404).json({ message: "Counter not found" });
    }

    // Find first requested token
    const token = await Token.findOne({
      counterId: id,
      status: "accepted",
    }).sort({ createdAt: 1 });

    if (!token) {
      return res.json({ message: "No users in queue" });
    }

    token.status = "completed";
    await token.save();

    counter.queueLength -= 1;
    await counter.save();

    const inventory = await Inventory.findOne({ counterId: id });
    if (inventory) {
      inventory.quantity -= 1;
      await inventory.save();
    }

    const io = req.app.get("io");
    io.emit("tokenUpdated", token);

    res.json({
      message: "Next customer served",
      token,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
