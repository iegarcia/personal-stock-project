import ProductsDaoFactory from "../dao/daoFactory.js";

class ProductService {
  constructor() {
    this.productsDao = ProductsDaoFactory.getDao();
  }

  async getProduct(barcode) {
    try {
      const product = await this.productsDao.getProductByBarcode(barcode);
      return product;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async search(name) {
    try {
      const product = await this.productsDao.getProductByName(name);
      return product;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async searchByCategory(category) {
    try {
      const product = await this.productsDao.getProductByCategory(category);
      return product;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async searchByBarcode(barcode) {
    try {
      const product = await this.productsDao.getProductByBarcode(barcode);
      return product;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async addProduct(product) {
    try {
      const newProduct = await this.productsDao.add(product);
      return newProduct;
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async updateProduct(product) {
    try {
      const productUpdated = await this.productsDao.useProduct(product);
      return productUpdated;
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async increaseProduct(product) {
    try {
      const productUpdated = await this.productsDao.increase(product);
      return productUpdated;
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }

  async deleteProduct(product) {
    try {
      await this.productsDao.delete(product);
    } catch (error) {
      console.error(error);
      throw new Error(error.message);
    }
  }
}

export default ProductService;
