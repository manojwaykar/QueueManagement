import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    type: {
      type: String,
      enum: ["bank", "hospital", "hotel", "government"],
      required: true,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], 
        required: true,
      },
    },

    address: {
      type: String,
      required: true,
    },

    images: {
      type: [String],
      validate: [(arr) => arr.length <= 2, "Max 2 images allowed"],
      default: [],
    },

    description: String,

    isActive: {
      type: Boolean,
      default: true,
    },

    prefix: {
      type: String,
      uppercase: true,
      maxlength: 1,
    },
  },
  { timestamps: true }
);

serviceSchema.index({ location: "2dsphere" });

export default mongoose.model("Service", serviceSchema);
