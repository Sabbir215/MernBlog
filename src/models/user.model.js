const mongoose = require('mongoose');
const{ Schema } = mongoose;

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    min: [5, 'Username must be at least 5 characters long'],
    max: [20, 'Username must be at most 20 characters long']
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  pfp: {
    type: String,
    trim: true
  },

  username: {
    type: String,
    required: true,
    min: [8, 'Username must be at least 5 characters long'],
    max: [60, 'Username must be at most 60 characters long']
  },

  lastLogin: {
    type: Date,
    default: Date.now
  },

  phoneNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    min: [11, 'Username must be at least 11 characters long']
  },

  shippingAddress: {
    type: String,
    required: true
  },

  billingAddress: {
    type: String,
    required: true
  }
}, {
    timestamps: true
})


module.exports = mongoose.model('user', userSchema);

