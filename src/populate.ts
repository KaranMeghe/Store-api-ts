/** @format */

import dotenv from 'dotenv';
import connectDB from './db/connect';
import { Product } from './models/product';
import jsonData from './products.json';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI as string;

const start = async (): Promise<void> => {
  try {
    await connectDB(MONGO_URI);
    await Product.deleteMany(); //optional
    await Product.create(jsonData);
    console.log('Success');
    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

start();
