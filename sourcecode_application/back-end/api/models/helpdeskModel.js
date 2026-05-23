const mongoose = require('mongoose');

const helpdeskSchema = new mongoose.Schema({
  issueCode: {
    type: String,
    required: true,
    unique: true
  },
  responseText: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    default: 'Low'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Helpdesk', helpdeskSchema);