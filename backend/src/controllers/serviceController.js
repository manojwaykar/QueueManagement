import Service from "../models/Service.js";
import Counter from "../models/Counter.js";


const PREFIX_MAP = {
  bank: "B",
  hospital: "H",
  hotel: "T",
  government: "G",
};

// SUPER ADMIN
export const addService = async (req, res) => {
  try {
    let { name, type, location, images, description } = req.body;

    type = type.toLowerCase();

    const normalizedType = type.toLowerCase();
    const prefix = PREFIX_MAP[normalizedType];

    if (!prefix) {
      return res.status(400).json({
        message: "Invalid service type",
      });
    }

    //Create service
    const service = await Service.create({
      name,
      type,
      location,
      prefix,
      images: images || [],
      description,
    });

    //AUTO CREATE COUNTERS
    const counters = await Counter.insertMany([
      {
        name: "Counter 1",
        serviceId: service._id,
        queueLength: 0,
      },
      {
        name: "Counter 2",
        serviceId: service._id,
        queueLength: 0,
      },
    ]);

    res.status(201).json({
      message: "Service & counters created successfully",
      service,
      counters,
    });
  } catch (error) {
    console.error("ADD SERVICE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

// USER
export const getServices = async (req, res) => {
  try {
    const services = await Service.find({
      $or: [{ isActive: true }, { isActive: { $exists: false } }],
    });

    res.json(services);
  } catch (error) {
    console.error("GET SERVICES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
