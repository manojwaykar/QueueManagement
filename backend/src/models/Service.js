import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["bank", "hospital", "hotel", "government"],
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    images: {
      type: [String],
      validate: [arr => arr.length <= 2, "Max 2 images allowed"],
      default: [],
    },
    description: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    prefix: {
      type: String,
      required: true,
      uppercase: true,
      maxlength: 1,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
