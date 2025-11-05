import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import CategoryTable from "../components/Category";
import CategoryModal from "../components/CategoryModal";
import axios from "axios";

const Category = () => {
  const [show, setShow] = useState(false);
  // state for the Category
  const [ListofCategory, setListOfUser] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // API Call to the back en (Get) request
  useEffect(() => {
    axios.get("http://localhost:3005/api/category").then((reponse) => {
      console.log(reponse.data);
      setListOfUser(reponse);
    });
  });
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Category</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-4">
        <h1>List of Category</h1>
      </div>
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              Add Category
            </Button>
          </div>
        </Col>
      </Row>
      <CustomerTable data={ListofCategory} />
      <CustomerModal show={show} handleClose={handleClose} />
    </div>
  );
};

export default Category;