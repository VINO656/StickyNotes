const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Note title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    content: {
      type: String,
      required: [true, 'Note content is required'],
    },
    category: {
      type: String,
      required: true,
      default: 'Homework',
    },
    colorTheme: {
      type: String,
      required: true,
      default: 'Banana Yellow',
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    position: {
      x: {
        type: Number,
        default: 100,
      },
      y: {
        type: Number,
        default: 100,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for fast searching and filtering
noteSchema.index({ category: 1, isPinned: -1 });
noteSchema.index({ title: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('Note', noteSchema);
