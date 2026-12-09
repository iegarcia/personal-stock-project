import ProductsDaoFactory from "../dao/daoFactory.js";

class HomeService {
  constructor() {
    this.productsDao = ProductsDaoFactory.getDao();
  }

  async getTotalProducts() {
    try {
      const amount = await this.productsDao.getTotalProducts();
      return amount;
    } catch (error) {
      console.error(error);
    }
  }

  async getProductsAmountByLocation(location) {
    try {
      const amountByLocation =
        await this.productsDao.getTotalProductsByLocation(location);
      return amountByLocation;
    } catch (error) {
      console.error(error);
    }
  }

  async getAllProducts() {
    try {
      const products = await this.productsDao.getProducts();
      return products;
    } catch (error) {
      console.error(error);
    }
  }
}

export default HomeService;
