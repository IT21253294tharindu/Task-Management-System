import task from "../models/task.js";
import user from "../models/user.js";

// Create a new task
export const createTask = async (req, res) => {
  const { title, description, Priority, status, DueDate, assignedTo } =
    req.body;

  console.log("REQ BODY:", req.body);
  console.log("assignedTo:", assignedTo);
  console.log("logged user:", req.user?._id);
  try {
    const AssignedUser = await user.findById(assignedTo);
    if (!AssignedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const newTask = new task({
      title,
      description,
      assignedTo: AssignedUser._id,
      createdBy: req.user._id,
      Priority,
      status,
      DueDate,
    });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error creating task:", error);
  }
};

// Get all tasks
export const getAllTasks = async (req, res) => {
  try {
    const userId = req.user._id;
    const userData = await user.findById(userId);
    let tasks;
    if (userData.role === "admin") {
      tasks = await task.find().populate("assignedTo", "username email");
    } else {
      tasks = await task
        .find({
          $or: [{ assignedTo: userId }, { createdBy: userId }],
        })
        .populate("assignedTo", "username email");
    }
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get task by ID
export const getTaskById = async (req, res) => {
  try {
    const taskId = req.params.id;
    const taskData = await task
      .findById(taskId)
      .populate("assignedTo", "username email")
      .populate("createdBy", "username email");
    if (!taskData) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(taskData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update task
export const updateTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const updatedData = req.body;
    const updatedTask = await task.findByIdAndUpdate(taskId, updatedData, {
      new: true,
    });
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete task
export const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const deletedTask = await task.findByIdAndDelete(taskId);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
