import { Router } from "express";
import HomeService from "../service/homeService.js";
import { locations } from "../assets/constants.js";

const homeRouter = Router();
const homeService = new HomeService();

homeRouter.get("/", async (req, res) => {
  try {
    const productsAmount = await homeService.getTotalProducts();
    const products = await homeService.getAllProducts();

    const amountByLocation = await Promise.all(
      locations.map(async (l) => {
        const amount = await homeService.getProductsAmountByLocation(l);
        return { location: l, amount };
      })
    );

    res.status(200).send({ amountByLocation, productsAmount, products });

    return { amountByLocation, productsAmount, products };
  } catch (error) {
    res.status(500).json(error.message);
  }
});

export default homeRouter;
