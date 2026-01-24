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
    let {
      name,
      type,
      address,
      latitude,
      longitude,
      images,
      description,
    } = req.body;

    const prefix = PREFIX_MAP[type.toLowerCase()];

    if (!prefix) {
      return res.status(400).json({ message: "Invalid service type" });
    }

    const service = await Service.create({
      name,
      type,
      address,
      prefix,
      images: images || [],
      description,
      location: {
        type: "Point",
        coordinates: [longitude, latitude],
      },
    });

    await Counter.insertMany([
      { name: "Counter 1", serviceId: service._id, queueLength: 0 },
      { name: "Counter 2", serviceId: service._id, queueLength: 0 },
    ]);

    res.status(201).json({
      message: "Service & counters created successfully",
      service,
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


//Nearby services
export const getNearbyServices = async (req, res) => {
  try {
    const { lat, lng, type, sort } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        message: "Latitude & Longitude required",
      });
    }

    const query = {
      isActive: true,
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number(lng), Number(lat)],
          },
          $maxDistance: 20000, // 20 km
        },
      },
    };

    if (type) {
      query.type = type;
    }

    let services = await Service.find(query);

    if (sort === "farthest") {
      services = services.reverse();
    }

    res.json(services);
  } catch (error) {
    console.error("NEARBY SERVICES ERROR:", error);
    res.status(500).json({
      message: "Failed to fetch nearby services",
    });
  }
};
