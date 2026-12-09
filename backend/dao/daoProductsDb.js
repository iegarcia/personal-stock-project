import { Op, Sequelize } from "sequelize";
import { db } from "../db/database.js";
import ProductsDao from "./daoProducts.js";
import Product from "../models/Product.js";

class ProductsDaoDb extends ProductsDao {
  constructor() {
    super();
    this.products = [];
  }

  async getTotalProducts() {
    try {
      const data = await db.query("SELECT SUM(amount) as total FROM products", {
        type: Sequelize.QueryTypes.SELECT,
      });
      return Number(data[0].total);
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async getTotalProductsByLocation(location) {
    try {
      const data = await db.query(
        `SELECT SUM(amount) as total FROM products p WHERE p.location = '${location}'`,
        {
          type: Sequelize.QueryTypes.SELECT,
        }
      );
      return Number(data[0].total);
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async getProducts() {
    try {
      const data = await db.query(
        "SELECT * FROM products p ORDER BY p.updatedAt DESC",
        {
          type: Sequelize.QueryTypes.SELECT,
        }
      );
      return data;
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async getProductByBarcode(barcode) {
    return Product.findAll({
      where: {
        barcode: barcode,
      },
    });
  }

  async getProductByCategory(category) {
    return Product.findAll({
      where: {
        category: category,
      },
    });
  }

  async getProductByName(productName) {
    return Product.findAll({
      where: {
        name: {
          [Op.like]: `%${productName}%`,
        },
      },
    });
  }

  async add(product) {
    try {
      const productCreated = await Product.create(product);
      return productCreated;
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async increase(product) {
    try {
      const existingProduct = await this.getProductByBarcode(product.barcode);
      if (existingProduct.length > 1) {
        const productFound = existingProduct.find(
          (p) => p.location === product.location
        );
        productFound.increment("amount", { by: product.amount });
        return "Cantidad aumentada";
      }
    } catch (error) {
      console.error(error);
      throw new Error(`No se pudo incrementar la cantidad: ${error.message}`);
    }
  }

  async useProduct(product) {
    try {
      const existingProduct = await this.getProductByBarcode(product.barcode);
      if (existingProduct.length >= 1) {
        const productFound = existingProduct.find(
          (p) => p.location === product.location
        );
        await productFound.decrement("amount");
      } else {
        throw new Error("No hay existencias de este producto");
      }
      return existingProduct;
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async delete(barcode) {
    try {
      await Product.destroy({
        where: {
          barcode: barcode,
        },
      });
      return "Producto eliminado correctamente";
    } catch (error) {
      console.error(error.message);
      throw new Error(error.message);
    }
  }
}

export default ProductsDaoDb;
