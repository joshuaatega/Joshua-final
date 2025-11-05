import React from 'react'
import PropTypes from 'prop-types'
import Table from "react-boostrap/Table";

const Orderitemtable = () => {
  return (
    <div>
                <Table responsive="sm">
                    <thread>
                        <tr>
                            <th>#</th>
                            <th>Orderitemtable_name</th>
                            <th>description</th>
                        </tr>
                    </thread>
                    <tbody></tbody>
                    </Table>
            </div>
        );
    };
Orderitemtable.propTypes = {}

export default Orderitemtable