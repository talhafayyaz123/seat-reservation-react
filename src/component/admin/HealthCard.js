import React from "react";
import { Card } from "react-bootstrap";

const HealthCard = ({ title, data }) => {
  return (
    <Card>
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <ul className="mb-0">
          {Object.entries(data).map(([key, value], idx) => (
            <li key={idx}>
              <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{" "}
              {value}
            </li>
          ))}
        </ul>
      </Card.Body>
    </Card>
  );
};

export default HealthCard;
