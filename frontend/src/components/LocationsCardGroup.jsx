import { Card } from "react-bootstrap";

const LocationsCardGroup = ({ values }) => {
  return (
    <div className="d-flex justify-content-between flex-wrap">
      {values.map((l, i) => {
        return (
          <Card key={i} bg="secondary" style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>{l.location}</Card.Title>
              <Card.Text>
                Cantidad de productos: <span className="h4">{l.amount}</span>
              </Card.Text>
            </Card.Body>
          </Card>
        );
      })}
    </div>
  );
};

export default LocationsCardGroup;
