/** @format */
import express from 'express';
import { getAllProducts, getAllProductsStatic } from '../controllers/products';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/static', getAllProductsStatic);

export default router;
