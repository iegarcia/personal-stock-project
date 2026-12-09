import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import { authenticateConnection } from "./db/database.js";
import homeRouter from "./routes/homeRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
app.use("/product", productRoutes);
app.use("/", homeRouter);

app.listen(PORT, () => {
  console.log(`Servidor activo en ${PORT}`);
});
authenticateConnection();
