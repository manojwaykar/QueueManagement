import Inventory from "../models/Inventory.js";
import Counter from "../models/Counter.js";

// Create or update inventory
export const upsertInventory = async (req, res) => {
  try {
    const { counterId, itemName, quantity, lowStockThreshold } = req.body;

    const counter = await Counter.findById(counterId);
    if (!counter) {
      return res.status(404).json({ message: "Counter not found" });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { counterId },
      {
        itemName,
        quantity,
        lowStockThreshold,
      },
      { upsert: true, new: true }
    );

    res.json({
      message: "Inventory updated",
      inventory,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get inventory for a counter
export const getInventory = async (req, res) => {
  try {
    const { counterId } = req.params;

    const inventory = await Inventory.findOne({ counterId });

    if (!inventory) {
      return res.status(404).json({ message: "Inventory not found" });
    }

    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
