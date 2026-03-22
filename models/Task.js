const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters']
  },
  description: {
    type: String,
    trim: true
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Prevent marking already completed task as complete again (handled in routes)
taskSchema.methods.toggleComplete = function() {
  if (this.completed) {
    throw new Error('Task is already completed');
  }
  this.completed = true;
};

module.exports = mongoose.model('Task', taskSchema);
