import React, { useState, useEffect } from 'react'
import axios from 'axios'
import API_URL from '../../api';
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';


function All_Products() {
    const navigate = useNavigate();
    const [products, Setproducts] = useState([]);
    useEffect(() => {

        axios.get(`${API_URL}/products`,
            {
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
    const handleProductDelete = async (e) => {
        e.preventDefault();

        if (window.confirm("Are you sure to delete this Product ?") == false) {
            return;
        }
        const form = e.target;
        const prod_code = form.prod_code.value;
        const token = localStorage.getItem("token");
        if (!token || token === "undefined" || token === "null") {
            console.error("No valid token found. Please log in again.");
            return;
        }
        try {
            await axios.delete(
                `${API_URL}/dashboard/product/delete-product/${prod_code}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success("Product Deleted Successfully !")
            window.location.reload()
        } catch (er) {
            console.error('Frontend Error, product could not be deleted !', er);
            toast.error("Product could not be deleted !",
                { duration: 2000, });
        }
    }
    return (
        <div className="overflow-x-auto rounded-box  bg-base-100" >
            <h1 className='text-center text-2xl text-white'>Products</h1><br />
            <div className='border border-base-content/5 bg-base-100'>
                <table className='table text-white'>
                    <thead>
                        <tr>
                            <th>Product Code</th>
                            <th>Product name</th>
                            <th>Custom name</th>
                            <th>Quantity</th>
                            <th>Category</th>
                            <th>Total Sold Units</th>
                            <th>Consumption Rate</th>
                            <th>Remaining Stock</th>
                        </tr>
                    </thead>
                    <tbody >
                        {products.map((product) => (
                            <tr key={product.prod_code}>
                                <td >{product.prod_code}</td>
                                <td >{product.prod_name}</td>
                                <td>{product.custom_name}</td>
                                <td >{product.quantity}</td>
                                <td >{product.category}</td>
                                <td>{product.Total_Sold_Quantity}</td>
                                <td>{Number(product.Consumption_Rate).toFixed(2)} Units/day</td>
                                <td>{Math.round(product.Days_Remaining)} days</td>
                                <td>
                                    <div className='flex'>
                                        <div>
                                            <FaRegEdit className='text-xl cursor-pointer ' onClick={() => navigate(`/my-dashboard/edit_product/${product.prod_code}`)} />
                                        </div>
                                        <div>
                                            <form action="" method="post" onSubmit={handleProductDelete}>
                                                <input type="hidden" value={product.prod_code} name='prod_code' />
                                                <button type='submit'>
                                                    <MdOutlineDeleteOutline className='text-xl text-red-600 cursor-pointer' />
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default All_Products