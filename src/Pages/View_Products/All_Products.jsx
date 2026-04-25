import React, { useState, useEffect } from 'react'
import axios from 'axios'
import API_URL from '../../api';
function All_Products() {
    const [products, Setproducts] = useState([]);
    useEffect(() => {
        axios.get(`${API_URL}/products`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => {
                Setproducts(res.data)
                console.log(res.data);
            })
            .catch(err => {
                console.error('Error fetching products:', err)
                alert("Error fetching products !");
            });
    }, []);

    return (
        <div className="overflow-x-auto rounded-box  bg-base-100" >
            <h1 className='text-center text-2xl text-white'>Products</h1><br />
            <div className='border border-base-content/5 bg-base-100'>
                <table className='table text-white'>
                    <thead>
                        <tr>
                            <th>Product Code</th>
                            <th>Product name</th>
                            <th>Quantity</th>
                            <th>Category</th>
                        </tr>
                    </thead>
                    <tbody >
                        {products.map((product) => (
                            <tr key={product.prod_code}>
                                <td >{product.prod_code}</td>
                                <td >{product.prod_name}</td>
                                <td >{product.quantity}</td>
                                <td >{product.category}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default All_Products