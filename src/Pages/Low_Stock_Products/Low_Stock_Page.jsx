import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import API_URL from '../../api';

function Low_Stock_Page() {
    const [low_stock_prods, Set_low_stock_prods] = useState([])
    useEffect(() => {
        axios.get(`${API_URL}/low_stock_products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                console.log(res.data);
                Set_low_stock_prods(res.data);
            })
            .catch(err => {
                console.error('error fetching low_stock_products', err);
                toast.error('Error fetching low_stock_products !');
            })
    })
    return (
        <div className='text-white p-2 rounded-md w-full items-center'>
            <h1 className='text-center text-2xl'>Low Stock Products</h1><br />
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className='table '>
                    <thead>
                        <tr>
                            <th></th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Barcode</th>
                        </tr>
                    </thead>
                    <tbody >
                        {low_stock_prods.map((low_st_prods, index) => (
                            <tr key={index}>
                                <td>{index}</td>
                                <td>{low_st_prods.Prod_name}</td>
                                <td>{low_st_prods.Category}</td>
                                <td>{low_st_prods.Quantity}</td>
                                <td>{low_st_prods.Prod_code}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Low_Stock_Page