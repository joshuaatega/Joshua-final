import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import OrderitemTable from "../components/OrderitemTable";
import OrderitemModal from "../components/OrderitemModal";
import axios from "axios";

const Orderitem = () => {
  const [show, setShow] = useState(false);
  // state for the Order
  const [ListofOrderitem, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/Orderitem").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Order</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Orderitem</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Orderitem
            </Button>
          </div>
        </Col>
      </Row>
      <OrderitemTable data={ListofOrderitem} />
      <Orderitem show={show} handleClose={handleClose} />
    </div>
  );
};

export default Orderitem;