import axios from "axios";

/* 
Agregar mas cantidad
Agregar carga de mismo producto en diferentes ubicaciones
Evaluar identificador para productos sueltos (sin codigo de barras)

Frascos que se rellenan... ¿Como hacer?
Dar de baja producto con contenido viejo y volver a cargar con nuevo.

*/

const URL = "http://localhost:3000/";
const instance = axios.create({
  baseURL: URL,
  timeout: 30000,
});

export const getData = async () => {
  try {
    const response = await instance.get("/");
    return response.data;
  } catch (error) {
    console.error(error.message);
    throw new Error(error.message);
  }
};

export const saveProduct = async (product) => {
  try {
    const response = await instance.post("/product/add", product);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getProduct = async (barcode) => {
  try {
    const response = await instance.get(`/product/${barcode}`);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const increaseProduct = async (product) => {
  try {
    const response = await instance.post("/product/increase", product);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const consumeProduct = async (product) => {
  try {
    const response = await instance.post("/product/modify", product);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const searchProduct = async (value) => {
  try {
    const response = await instance.get(`/product/search?name=${value}`);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getProductByCategory = async (category) => {
  try {
    const response = await instance.get(
      `/product/searchCategory?category=${category}`,
    );
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getProductByBarcode = async (barcode) => {
  try {
    const response = await instance.get(
      `/product/searchBarcode?barcode=${barcode}`,
    );
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
};
