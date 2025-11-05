import React from "react";
import Table from "react-boostrap/Table";


const CategoryTable = () => {
    return(
        <div>
            <Table responsive="sm">
                <thread>
                    <tr>
                        <th>#</th>
                        <th>category_name</th>
                        <th>description</th>
                    </tr>
                </thread>
                <tbody></tbody>
                </Table>
        </div>
    );
};


export default CategoryTable