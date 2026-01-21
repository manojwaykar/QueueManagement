import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    counterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Counter",
    },
    tokenNumber: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
    },
    status: {
      type: String,
      enum: ["requested", "accepted", "completed"],
      default: "requested",
    },
    expectedTime: {
      type: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Token", tokenSchema);
