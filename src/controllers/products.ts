/** @format */

import { Request, Response } from 'express';
import { Product } from '../models/product';

export const getAllProductsStatic = async (req: Request, res: Response) => {
  const products = await Product.find({ featured: true });
  res.status(200).json({ products, nbHits: products.length });
  throw new Error('Testing async error');
};

export const getAllProducts = async (req: Request, res: Response) => {
  const { featured, company, name } = req.query;
  const queryObject: { featured?: boolean; name?: any; company?: string[] } = {};

  if (featured) {
    queryObject.featured = featured === 'true' ? true : false;
  }

  // for company we expect an array of strings
  if (company) {
    queryObject.company = company as string[];
  }

  // add name filter with case-insensitive regex if provided
  if (name) {
    const nameStr = name as string;
    queryObject.name = { $regex: nameStr, $options: 'i' };
  }

  // perform database query and return results
  const products = await Product.find(queryObject);
  res.status(200).json({ products, nbHits: products.length });
  if (products.length === 0) throw new Error('No Products found');
};
