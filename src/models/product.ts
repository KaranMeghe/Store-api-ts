/** @format */

import mongoose from 'mongoose';
const { Schema } = mongoose;

const productSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Product name must be provided'],
  },
  price: {
    type: Number,
    required: [true, 'Product price must be provided'],
  },
  featured: {
    type: Boolean,
    default: false,
  },
  rating: {
    type: Number,
    default: 3.5,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  company: {
    type: String,
    enum: ['ikea', 'liddy', 'caressa', 'marcos'],
    message: '{VALUE} is not supported',
    // enum: ['ikea', 'liddy', 'caressa', 'marcos'],
  },
});

export const Product = mongoose.model('Product', productSchema);
