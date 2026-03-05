/** @format */
import 'express-async-errors';
import express, { Express } from 'express';
import errorHandlerMiddleware from './middleware/error-handler';
import notFound from './middleware/not-found';
import connectDB from './db/connect';
import dotenv from 'dotenv';
import { getAllProductsStatic } from './controllers/products';
import productsRouter from './routes/products';

dotenv.config();

const app: Express = express();
const MONGO_URI = process.env.MONGO_URI as string;
const port = process.env.PORT || 1111;

//routes
app.get('/', (req, res) => {
  res.send('<h1>Store Api</h1> <a href="/api/v1/products">Products routes</a>');
});

// Router middleware
app.use('/api/v1/products', productsRouter);

//Error Middleware
app.use(notFound);
app.use(errorHandlerMiddleware);

const start = async () => {
  try {
    await connectDB(MONGO_URI);
    app.listen(port, () => {
      console.log(`Server is listning on port: ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};
start();
