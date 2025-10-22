const mongoose = require('mongoose');

const FileSchema = new mongoose.Schema({
  path: { type: String, required: true },
  content: { type: String, default: '' }
});

const ProjectSchema = new mongoose.Schema({
  title: { type: String, default: 'Untitled Project' },
  files: [FileSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

ProjectSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Project', ProjectSchema);
