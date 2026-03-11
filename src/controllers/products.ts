/** @format */

import { Request, Response } from 'express';
import { Product } from '../models/product';

export const getAllProductsStatic = async (req: Request, res: Response) => {
  const products = await Product.find({ featured: true });
  res.status(200).json({ products, nbHits: products.length });
  throw new Error('Testing async error');
};

export const getAllProducts = async (req: Request, res: Response) => {
  const { featured, company, name, sort, select, page, limit, numericFilters } = req.query;
  const queryObject: { featured?: boolean; name?: any; company?: string[] } = {};

  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;

  const skip = (pageNumber - 1) * limitNumber;

  if (featured !== undefined) {
    queryObject.featured = featured === 'true';
  }

  if (company) {
    queryObject.company = company as string[];
  }

  if (name) {
    const nameStr = name as string;
    queryObject.name = { $regex: nameStr, $options: 'i' };
  }

  // Build query
  let query = Product.find(queryObject);

  // Sort
  if (sort) {
    const sortStr = (sort as string).split(',').join(' ');
    query = query.sort(sortStr);
  } else {
    query = query.sort('createdAt');
  }

  // Select select
  if (select) {
    const selectStr = (select as string).split(',').join(' ');
    query = query.select(selectStr);
  }

  // Pagination
  query = query.skip(skip).limit(limitNumber);

  // Numeric filters
  if (numericFilters) {
    const operatorMap: { [key: string]: string } = {
      '>': '$gt',
      '>=': '$gte',
      '=': '$eq',
      '<': '$lt',
      '<=': '$lte',
    };
    const regEx = /\b(>|>=|=|<|<=)\b/g;
    const filters = (numericFilters as string).replace(regEx, (match) => `-${operatorMap[match]}-`);
    const options = ['price', 'rating'];
    filters.split(',').forEach((item) => {
      const [field, operator, value] = item.split('-');
      if (options.includes(field)) {
        query = query.find({ [field]: { [operator]: Number(value) } });
      }
    });
  }

  // Execute query
  const products = await query;
  res.status(200).json({
    sucess: true,
    nbHits: products.length,
    page: page,
    limit: limit,
    totalProducts: 23,
    products,
  });
};
