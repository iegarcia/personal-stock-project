import { Router } from "express";
import { categories, locations } from "../assets/constants.js";
import ProductService from "../service/productService.js";

const productRouter = Router();
const productService = new ProductService();

productRouter.post("/add", async (req, res) => {
  try {
    const product = {
      name: req.body.name,
      amount: req.body.amount,
      productType: req.body.type,
      category: req.body.category,
      barcode: req.body.barcode,
      location: req.body.location,
    };

    if (!categories.includes(req.body.category)) {
      return res.status(400).json("Categoría inválida");
    }
    if (!locations.includes(req.body.location)) {
      return res.status(400).json("Ubicación inválida");
    }
    const productAdded = await productService.addProduct(product);
    res.status(201).json(productAdded);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.post("/modify", async (req, res) => {
  try {
    const product = {
      barcode: req.body.barcode,
      location: req.body.location,
    };
    const updateProduct = await productService.updateProduct(product);
    !updateProduct
      ? res.status(404).json("Producto no encontrado")
      : res.status(200).json(updateProduct);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.post("/increase", async (req, res) => {
  try {
    const product = {
      barcode: req.body.barcode,
      amount: req.body.amount,
      location: req.body.location,
    };
    const updateProduct = await productService.increaseProduct(product);
    !updateProduct
      ? res
          .status(404)
          .json("No se puedo incrementar la cantidad: Producto no encontrado")
      : res.status(200).json(updateProduct);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.get("/search", async (req, res) => {
  try {
    const product = await productService.search(req.query.name);
    res.status(200).json(product);
    return product;
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.get("/searchBarcode", async (req, res) => {
  try {
    const products = await productService.searchByBarcode(req.query.barcode);
    res.status(200).json(products);
    return products;
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.get("/searchCategory", async (req, res) => {
  try {
    const products = await productService.searchByCategory(req.query.category);
    res.status(200).json(products);
    return products;
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.get("/:codigo", async (req, res) => {
  try {
    const product = await productService.getProduct(req.params.codigo);

    product != null
      ? res.status(200).json(product)
      : res.status(404).json("Producto no encontrado");
  } catch (error) {
    res.status(500).json(error.message);
  }
});

productRouter.delete("/delete/:barcode", async (req, res) => {
  try {
    const deletedProduct = await productService.deleteProduct(
      req.params.barcode,
    );
    res.status(200).send(deletedProduct);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

export default productRouter;
