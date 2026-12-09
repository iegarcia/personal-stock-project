import { Button, Form } from "react-bootstrap";
import { constants } from "../assets/data";
import { useEffect, useState } from "react";
import { getProduct, increaseProduct, saveProduct } from "../services/api";
import { Link } from "react-router-dom";
import { throwMessage } from "../assets/functions";

const AddProduct = () => {
  const [productData, setProductData] = useState(null);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    async function run() {
      if (JSON.parse(localStorage.getItem("newProduct")) === false) {
        const existingProduct = JSON.parse(localStorage.getItem("details"));
        delete existingProduct.date;
        delete existingProduct.location;
        setProductData(existingProduct);
        setDisabled(true);
        localStorage.removeItem("newProduct");
      }
    }
    run();
  }, []);

  const validateProduct = async (barcode) => {
    try {
      const product = await getProduct(barcode);
      if (product != null) {
        setDisabled(true);
        delete product.createdAt;
        delete product.updatedAt;
        if (product.length > 1) {
          delete product[0].createdAt;
          delete product[0].updatedAt;
          setProductData(product[0]);
        } else {
          setProductData({ ...productData, ["barcode"]: barcode });
        }
      }
    } catch (error) {
      console.error(error.message);
      throwMessage(error.message, "error");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData({ ...productData, [name]: value });
  };

  const handleBarcode = async (e) => {
    if (e.target.value != "" && e.code == "Enter") {
      validateProduct(e.target.value);
    }
  };

  const handleAmount = (e) => {
    const amountValue = e.target.value.replace(/[^0-9]/g, "");
    setProductData({ ...productData, ["amount"]: amountValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (disabled) {
        await increaseProduct(productData);
        throwMessage("Producto actualizado correctamente", "success");
        e.target.reset();
        setProductData(null);
      } else {
        await saveProduct(productData);
        throwMessage("Producto cargado correctamente", "success");
        e.target.reset();
        setProductData(null);
      }
      setDisabled(false);
    } catch (error) {
      throwMessage(error.message, "error");
    }
  };

  return (
    <div>
      <div className="text-center mt-3">
        <h2>Agregar producto</h2>
        <h4>A continuación ingrese el código de barras del producto</h4>
      </div>
      <hr />
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Código de barras</Form.Label>
        <Form.Control
          type="text"
          name="barcode"
          placeholder="Escanea el código de barras"
          value={productData ? productData.barcode : ""}
          disabled={disabled ? true : false}
          onKeyDown={handleBarcode}
          onChange={handleChange}
        />
      </Form.Group>

      <Form onSubmit={handleSubmit}>
        <div className="row">
          <Form.Group
            className="col-md-6"
            controlId="exampleForm.ControlTextarea1"
          >
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={productData ? productData.name : ""}
              placeholder="Harina Leudante"
              required
              disabled={disabled ? true : false}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="col-md-3" controlId="formType">
            <Form.Label>Tipo</Form.Label>
            <Form.Control
              type="text"
              name="productType"
              value={productData ? productData.productType : ""}
              placeholder="Ej: Polvo, Líquido, Caja"
              required
              disabled={disabled ? true : false}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="col-md-3" controlId="formAmount">
            <Form.Label>Cantidad</Form.Label>
            <Form.Control
              type="text"
              name="amount"
              placeholder="5"
              value={productData ? productData.amount : ""}
              onChange={handleAmount}
              required
            />
          </Form.Group>
        </div>
        <div className="row">
          <Form.Group className="col-md-6" controlId="formCategory">
            <Form.Label>Categoría</Form.Label>
            <Form.Select
              name="category"
              required
              disabled={disabled ? true : false}
              value={productData ? productData.category : ""}
              onChange={handleChange}
            >
              <option defaultValue hidden>
                Selecciona una categoría
              </option>

              {constants.categories.map((c, i) => {
                return (
                  <option key={i} value={c}>
                    {c}
                  </option>
                );
              })}
            </Form.Select>
          </Form.Group>
          <Form.Group className="col-md-6" controlId="formLocation">
            <Form.Label>Ubicación</Form.Label>
            <Form.Select
              required
              name="location"
              value={productData ? productData.location : ""}
              onChange={handleChange}
            >
              <option defaultValue hidden>
                Selecciona una ubicación
              </option>
              {constants.locations.map((l, i) => {
                return (
                  <option key={i} value={l}>
                    {l}
                  </option>
                );
              })}
            </Form.Select>
          </Form.Group>
        </div>
        <br />
        <Button variant="primary" type="submit">
          Enviar
        </Button>
      </Form>
      <br />
      <Link to="/" className="btn btn-info text-decoration-none text-light">
        Volver atrás
      </Link>
    </div>
  );
};

export default AddProduct;
