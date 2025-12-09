import dotenv from 'dotenv';
import express from 'express';
import flagRouter from './flag/flagRouters.js';
import path from 'path';
import { fileURLToPath } from 'url';
import sdkRouter from "./sdk/sdkRouters.js";
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

app.use(cors());

app.use('/api/flag', express.json(), flagRouter);
app.use('/sdk', sdkRouter);

// SERVE FRONT-END DO VITE
app.use(express.static(path.join(__dirname, 'client/dist')));

app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist', 'index.html'));
});

export default app;
