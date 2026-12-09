import { useState } from "react";
import { Button, Form, Table } from "react-bootstrap";
import { constants, options } from "../assets/data";
import {
  getProductByBarcode,
  getProductByCategory,
  searchProduct,
} from "../services/api";
import { formatDate } from "../assets/functions";
import { Link } from "react-router-dom";

const Search = () => {
  const [searchMode, setSearchMode] = useState(""); // "name", "category" o "barcode"
  const [results, setResults] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const searchFunctions = {
    name: searchProduct,
    category: getProductByCategory,
    barcode: getProductByBarcode,
  };

  const handlerSubmit = async (e) => {
    e.preventDefault();

    const getSearchFunction = searchFunctions[searchMode];
    const value = await getSearchFunction(searchValue);
    setResults(value);
  };

  const handleChange = (e) => {
    const { value } = e.target;

    setSearchValue(value);
  };

  return (
    <>
      <div className="w-100" style={{ float: "left" }}>
        <Link to="/" className="text-decoration-none">
          <h3>{"<"} Atrás</h3>
        </Link>
      </div>
      <div className="text-center mt-3">
        <h2>Buscar producto</h2>
        <h4>Busca el producto, ya sea por nombre o categoría</h4>
      </div>
      <hr />
      <Form onSubmit={handlerSubmit}>
        <Form.Group>
          <Form.Check
            type="switch"
            label="Buscar por nombre"
            className="custom-switch mb-3"
            checked={searchMode === "name"}
            onChange={() => setSearchMode("name")}
          />
          <Form.Check
            type="switch"
            label="Buscar por código de barras"
            className="custom-switch mb-3"
            checked={searchMode === "barcode"}
            onChange={() => setSearchMode("barcode")}
          />
          <Form.Check
            type="switch"
            label="Buscar por categoría"
            className="custom-switch"
            checked={searchMode === "category"}
            onChange={() => setSearchMode("category")}
          />
        </Form.Group>
        <br />
        {searchMode === "category" && (
          <Form.Group className="w-50">
            <Form.Label>Categoría</Form.Label>
            <Form.Select
              name="category"
              className="w-50"
              required
              onChange={handleChange}
            >
              <option selected value="" disabled>
                Selecciona una categoría
              </option>
              {constants.categories.map((c, i) => (
                <option key={i} value={c}>
                  {c}
                </option>
              ))}
            </Form.Select>
            <br />
            <Button type="submit">Buscar</Button>
          </Form.Group>
        )}
        {searchMode === "name" && (
          <Form.Group className="w-50">
            <Form.Label>Ingrese el nombre del producto a buscar</Form.Label>
            <Form.Control
              type="search"
              name="name"
              className="w-50 mb-2"
              placeholder="Arroz"
              required
              onChange={handleChange}
            />
            <Button type="submit">Buscar</Button>
          </Form.Group>
        )}
        {searchMode === "barcode" && (
          <Form.Group className="w-50">
            <Form.Label>Ingrese el código del producto a buscar</Form.Label>
            <Form.Control
              type="search"
              name="name"
              className="w-50 mb-2"
              placeholder="901234123457"
              required
              onChange={handleChange}
            />
            <Button type="submit">Buscar</Button>
          </Form.Group>
        )}

        <hr />
        <div>
          {!results ? (
            <h5 className="text-center">
              Aca se van a mostrar los resultados de la búsqueda
            </h5>
          ) : results.length > 0 ? (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Producto</th>
                  <th>Tipo</th>
                  <th>Categoría</th>
                  <th>Cantidad</th>
                  <th>Ubicación</th>
                  <th>Cargado</th>
                  <th>Ultima modificación</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => {
                  return (
                    <tr key={r.id}>
                      <td>{r.id}</td>
                      <td>{r.name}</td>
                      <td>{r.productType}</td>
                      <td>{r.category}</td>
                      <td>{r.amount}</td>
                      <td>{r.location}</td>
                      <td>{formatDate(options, r.createdAt)}</td>
                      <td>{formatDate(options, r.updatedAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          ) : (
            <h3 className="alert alert-info text-center">Sin resultados</h3>
          )}
        </div>
      </Form>
    </>
  );
};

export default Search;
