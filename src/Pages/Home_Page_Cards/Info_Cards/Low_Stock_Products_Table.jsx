import React, { useEffect, useState } from 'react'
import axios from 'axios';
import API_URL from '../../../api';
function Low_Stock_Products_Table() {
    const [LowStock_Products, Set_LowStock_Products] = useState([]);
    useEffect(() => {
        axios.get(`${API_URL}/low_stock_products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                console.log(res.data);
                Set_LowStock_Products(res.data);
            })
            .catch(err => {
                alert("Error Fetching Low Stock Products!");
                console.error(err)
            })
    }, [])
    return (
        <div className="overflow-x-auto border dark:border-white border-gray-600 rounded-md min-w-[400px]">
            <h1 className='text-center text-2xl'>Low Stock Products</h1>
            <table className="table">
                {/* head */}
                <thead>
                    <tr>
                        <th></th>
                        <th>Product_Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Barcode</th>
                    </tr>
                </thead>
                <tbody>
                    {LowStock_Products.map((low_prod, index) => (
                        <tr key={index}>
                            <td>{index}</td>
                            <td>{low_prod.Prod_name}</td>
                            <td>{low_prod.Category}</td>
                            <td>{low_prod.Quantity}</td>
                            <td>{low_prod.Prod_code}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Low_Stock_Products_Table