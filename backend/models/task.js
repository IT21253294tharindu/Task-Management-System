import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const TaskSchema = new Schema({
  title: {
    type: String,
    required: true,
    },
    description: {
    type: String,
    },
    Priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low',
    },
    status: {
    type: String,
    enum: ['Open', 'In Progress','Testing','Blocked', 'Done'],
    default: 'Open',
    },  
    DueDate: {
    type: Date,
    },
    assignedTo: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    },
    createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    },
  }, { timestamps: true });

const Task = mongoose.model('Task', TaskSchema);
module.exports = Task;


