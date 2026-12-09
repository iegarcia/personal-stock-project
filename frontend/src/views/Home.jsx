import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { getData, getProduct } from "../services/api";
import LocationsCardGroup from "../components/LocationsCardGroup";
import { Link } from "react-router-dom";
import Scanner from "../components/Scanner";
import ValidationModal from "../components/ValidationModal";
import { formatDate } from "../assets/functions";
import { options } from "../assets/data";
import CatMovingBoxex from "../assets/moving-cute-boxes-cat-tired.gif";
import CrazyCat from "../assets/craziness-grey-cat.gif";

const Home = () => {
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [show, setShow] = useState(false);
  const [product, setProduct] = useState("");

  useEffect(() => {
    async function run() {
      try {
        const dashboard = await getData();
        setData(dashboard);
      } catch (error) {
        console.error(error.message);
        setErrorMsg("Ocurrio un error");
      }
    }
    run();
  }, []);

  const handleScan = async (code) => {
    // Aquí llamas a tu API con el código escaneado
    console.log("Llamando API con código:", code);
    try {
      const product = await getProduct(code);

      setProduct(product);

      localStorage.setItem("product", JSON.stringify(product));
      setShow(true);
    } catch (error) {
      setShow(true);
    }
  };

  if (errorMsg) {
    console.log(errorMsg);

    return (
      <>
        <div className="text-center">
          <img src={CrazyCat} alt="loading" width="30%" className="mb-3" />
          <h4 className="alert alert-danger">{errorMsg}</h4>
        </div>
      </>
    );
  }

  return (
    <div>
      <Scanner onScan={handleScan} />
      <h2 className="text-center mt-3 mb-3 text-decoration-underline">
        Inventario: Lista de productos
      </h2>
      <div className="d-flex justify-content-around flex-wrap">
        <Link
          to="/add"
          className="btn btn-danger text-decoration-none text-light"
        >
          Agregar producto
        </Link>
        <Link
          to="/search"
          className="btn btn-info text-decoration-none text-light"
        >
          Buscar producto
        </Link>
      </div>
      <br />

      {data ? (
        <>
          <LocationsCardGroup values={data.amountByLocation} />
          <hr className="border-2 border-dark" />
          <h4 className="mb-3">Ingresos recientes</h4>
          <Table striped variant="dark">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Cantidad</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Ubicación</th>
                <th>Cargado</th>
              </tr>
            </thead>
            <tbody>
              {data.products.map((d) => {
                return (
                  <tr key={d.id}>
                    <td>{d.id} </td>
                    <td>{d.name} </td>
                    <td>{d.amount} </td>
                    <td>{d.productType} </td>
                    <td>{d.category} </td>
                    <td>{d.location} </td>
                    <td>{formatDate(options, d.createdAt)} </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </>
      ) : (
        <>
          <div className="text-center">
            <img
              src={CatMovingBoxex}
              alt="loading"
              width="30%"
              className="mb-3"
            />
            <h4 className="alert alert-warning">Cargando...</h4>
          </div>
        </>
      )}
      <ValidationModal
        show={show}
        data={product}
        onHide={() => setShow(false)}
      />
    </div>
  );
};

export default Home;
