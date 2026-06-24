import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    completed: {
      type: Boolean,
      default: false,
    },

    dueDate: Date,
  },
  {
    timestamps: true,
  }
);

taskSchema.index({ user: 1, completed: 1, dueDate: 1 });

const Task = mongoose.model("Task", taskSchema);

export default Task;
