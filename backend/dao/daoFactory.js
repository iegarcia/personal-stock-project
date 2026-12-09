import ProductsDaoDb from "./daoProductsDb.js";

class ProductsDaoFactory {
  static getDao() {
    return new ProductsDaoDb();
  }
}

export default ProductsDaoFactory;
