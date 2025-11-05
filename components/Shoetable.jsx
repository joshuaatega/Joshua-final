import React from 'react'
import PropTypes from 'prop-types'

const Shoetable = () => {
  return (
    <div>
                <Table responsive="sm">
                    <thread>
                        <tr>
                            <th>#</th>
                            <th>Shoetable_name</th>
                            <th>description</th>
                        </tr>
                    </thread>
                    <tbody></tbody>
                    </Table>
            </div>
        );
    };

Shoetable.propTypes = {}

export default Shoetable