import { Schema, model } from "mongoose";

const healthGoalSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    targetValue: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true },
    dueDate: { type: Date }
  },
  { timestamps: true }
);

export default model("HealthGoal", healthGoalSchema);
