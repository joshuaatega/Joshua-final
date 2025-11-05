import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import CustomerTable from "../components/CustomerTable";
import CustomerModal from "../components/CustomerModal";
import axios from "axios";

const Customer = () => {
  const [show, setShow] = useState(false);
  // state for the Customer
  const [ListofCustomer, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/customer").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Customer</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Customer</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Customer
            </Button>
          </div>
        </Col>
      </Row>
      <CustomerTable data={ListofCustomer} />
      <CustomerModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Customer;