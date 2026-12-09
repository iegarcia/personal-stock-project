import { DataTypes } from "sequelize";
import { db } from "../db/database.js";
import { categories, locations } from "../assets/constants.js";

const Product = db.define("Product", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.SMALLINT,
    allowNull: false,
  },
  productType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.ENUM(categories),
    allowNull: false,
  },
  barcode: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.ENUM(locations),
    allowNull: false,
  },
});

Product.sync({ force: false }).then(() => {
  console.log("Tabla sincronizada con la base de datos");
});

export default Product;
