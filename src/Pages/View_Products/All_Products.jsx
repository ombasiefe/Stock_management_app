import React, { useState, useEffect } from 'react'
import axios from 'axios'
function All_Products() {
    const [products, Setproducts] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:8080/products', { withCredentials: true })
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
        <div className="text-white backdrop-blur-md p-1 rounded-md text-center w-fit justify-center items-center mx-2 sm:items-center" style={{ border: '1px solid white' }}>
            <h2>Products</h2>
            <table className='table-auto md:table-auto sm:table-auto '>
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
    )
}

export default All_Products