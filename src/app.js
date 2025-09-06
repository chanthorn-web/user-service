import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import { errorHandler, notFound } from './middleware/error.js';
import healthRouter from './health.route.js';
import userRouter from './modules/users/user.routes.js';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/health', healthRouter);
app.use('/api/users', userRouter);

app.use(notFound);
app.use(errorHandler);
export default app;
