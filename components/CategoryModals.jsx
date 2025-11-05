import React from 'react'
import Button from "react-boostrap/Button";
import Modal from "react-boostrap/Modal";

const CategoryModals = ({ show, handleClose}) => {
    return (
        <Modal show={show} onHide={handleClose} backdrop="static" keyword={false}>
            <Modal.Header closeButton>
                <Modal.Title>Modal title</Modal.Title>
                </Modal.Header>
                <Modal.Body>Woooooh, you are reading this text in a modal</Modal.Body>
                <Modal.footer>
                    <Button varriant="secondary" onclick={handleClose}>

                    </Button>
                    <Button varriant="primary" onclick={handleClose}>
                        Save Changes
                    </Button>
                    </Modal.footer>
                    </Modal>
                  
   )
}

export default CategoryModals