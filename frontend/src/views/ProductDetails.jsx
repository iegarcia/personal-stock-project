import { Link } from "react-router-dom";
import { options } from "../assets/data";
import { formatDate, throwMessage } from "../assets/functions";
import { Button, Card, Collapse, Form } from "react-bootstrap";
import { useState } from "react";
import { consumeProduct } from "../services/api";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const [open, setOpen] = useState(false);
  const data = JSON.parse(localStorage.getItem("product"));

  let totalAmount = 0;
  const locations = [];
  const dates = [];
  data.forEach((e) => {
    totalAmount += e.amount;
    locations.push(e.location);
    dates.push(`${formatDate(options, e.createdAt)} (${e.location})`);
  });

  const productDetails = {
    name: data[0].name,
    amount: totalAmount,
    productType: data[0].productType,
    category: data[0].category,
    barcode: data[0].barcode,
    location: locations,
    date: dates,
  };

  const showMessage = () => {
    let timerInterval;
    Swal.fire({
      title: "Producto actualizado",
      html: "Volviendo al inicio en <b></b> segundos",
      timer: 5000,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
        const timer = Swal.getPopup().querySelector("b");
        timerInterval = setInterval(() => {
          timer.textContent = `${Math.ceil(Swal.getTimerLeft() / 1000)}`;
        }, 100);
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
    }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
        window.location.replace("/");
      }
    });
  };

  const handlerSubmit = async (e) => {
    e.preventDefault();
    const product = {
      barcode: productDetails.barcode,
      location: e.target[1][0].value,
    };

    try {
      await consumeProduct(product);
      showMessage();
    } catch (error) {
      console.error(error.message);
      throwMessage(error.message, "error");
    }
  };

  return (
    <>
      <h2 className="text-center">Detalles del producto</h2>
      <hr />
      <div>
        <h3 className="text-center">{productDetails.name}</h3>

        <ul>
          <li>
            Cantidad actual: <strong>{productDetails.amount}</strong>
          </li>
          <li>
            Tipo de producto: <strong>{productDetails.productType}</strong>
          </li>
          <li>
            Categoría: <strong>{productDetails.category}</strong>
          </li>
          <li>
            Ubicación/es
            <strong>
              {productDetails.location.map((l, i) => {
                return (
                  <ul key={i}>
                    <li>{l}</li>
                  </ul>
                );
              })}
            </strong>
          </li>
          <li>
            Fecha de carga:
            <strong>
              {productDetails.date.map((d, i) => {
                return (
                  <ul key={i}>
                    <li>{d}</li>
                  </ul>
                );
              })}
            </strong>
          </li>
        </ul>
        <hr />
        <h4>Acciones</h4>
        <div>
          <Button
            variant="danger"
            onClick={() => setOpen(!open)}
            aria-controls="example-collapse-text"
            aria-expanded={open}
          >
            Consumir
          </Button>

          <Collapse in={open} className="w-50">
            <div id="example-collapse-text">
              <Card body>
                <Form onSubmit={handlerSubmit}>
                  <Form.Group className="w-50">
                    <Form.Label>Cantidad</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="5"
                      disabled
                      value="1"
                    />
                  </Form.Group>
                  <Form.Group className="w-50">
                    <Form.Label>Ubicación</Form.Label>
                    <Form.Select>
                      {locations.map((l, i) => {
                        return (
                          <option key={i} value={l}>
                            {l}
                          </option>
                        );
                      })}
                    </Form.Select>
                  </Form.Group>
                  <br />
                  <Button type="submit" variant="success">
                    Confirmar
                  </Button>
                </Form>
              </Card>
            </div>
          </Collapse>

          <br />
          <div className="text-decoration-none text-light">
            <Link
              to="/add"
              className="btn btn-info mb-3 mt-3"
              onClick={() => {
                localStorage.setItem("details", JSON.stringify(productDetails));
                localStorage.setItem("newProduct", false);
              }}
            >
              Agregar en otra ubicación
            </Link>
            <br />
            <Link to="/" className="btn btn-dark">
              Volver atrás
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
