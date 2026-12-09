import { Button, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";

const ValidationModal = ({ show, data, onHide }) => {
  return (
    <Modal
      show={show}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      {data.length === 0 ? (
        <>
          <Modal.Body>
            <h4>Producto no encontrado.</h4>
            <p>
              El producto no existe o no ha sido agregado. ¿Desea agregarlo?
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Link
              to="/add"
              className="btn btn-info text-decoration-none text-light"
            >
              Agregar producto
            </Link>
            <Button onClick={onHide}>Cerrar</Button>
          </Modal.Footer>
        </>
      ) : (
        <>
          <Modal.Header>
            <Modal.Title id="contained-modal-title-vcenter">
              Producto: {data[0].name}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <h4>Codigo: {data[0].barcode}</h4>
            <h4>Cantidad Actual: {data[0].amount}</h4>
          </Modal.Body>
          <Modal.Footer>
            <Link
              to={`/product/${data[0].barcode}`}
              className="btn btn-info text-decoration-none text-light"
            >
              Ver detalle
            </Link>
            <Button variant="dark" onClick={onHide}>
              Cerrar
            </Button>
          </Modal.Footer>
        </>
      )}
    </Modal>
  );
};

export default ValidationModal;
