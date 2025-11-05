import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import ShoeTable from "../components/ShoeTable";
import ShoeModal from "../components/ShoeModal";
import axios from "axios";

const Shoe = () => {
  const [show, setShow] = useState(false);
  // state for the Shoe
  const [ListofShoe, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/Shoe").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Shoe</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Shoe</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Shoe
            </Button>
          </div>
        </Col>
      </Row>
      <ShoeTable data={ListofShoe} />
      <ShoeModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Shoe;