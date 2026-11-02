import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api';

import { AiOutlineBarcode } from "react-icons/ai";
import { AiOutlineProduct } from "react-icons/ai";
import { MdNumbers, MdOutlineCategory } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import toast from 'react-hot-toast';
function Edit_This_Product() {
    const [product, Setproduct] = useState({});
    const [categories, setCategories] = useState([]);
    const [product_category, setProduct_category] = useState([]);
    const { prod_code } = useParams()

    const navigate = useNavigate();
    useEffect(() => {
        const fetchData = async () => {
            try {
                const prod = await axios.get(`${API_URL}/dashboard/product/${prod_code}`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
                })
                Setproduct(prod.data)
                console.log(prod.data);

                const categories = await axios.get(`${API_URL}/categories`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
                })
                console.log(categories.data);
                setCategories(categories.data);
                // if (prod.data.category) {
                //     try {
                //         const prod_category = await axios.get(`${API_URL}/dashboard/category/${prod.data.category}`, {
                //             headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                //         })
                //         setProduct_category(prod_category.data.Cat_name)
                //         console.log("Prod_Category", prod_category.data)
                //     } catch (e) {
                //         console.error("Product's category name fetching error", e)
                //         alert("Product's Category name could not be found !")
                //     }
                // }
                setProduct_category(prod.data.category)
                console.log(prod.data.category)

            } catch (err) {
                console.error('Error fetching product:', err)
                alert("Error fetching product !");
                console.error('Error fetching categories:', err)
                alert("Error fetching categories !");

            }
        }
        fetchData();

    }, [prod_code])
    const handleSubmit = async (e) => {
        e.preventDefault();
        const quantity = Number(e.target.quantity.value);
        const custom_name = e.target.custom_name.value;
        const token = localStorage.getItem("token");

        if (!token || token === "undefined" || token === "null") {
            console.error("No valid token found. Please log in again.");
            return;
        }

        try {
            // Product already exists
            await axios.put(
                `${API_URL}/dashboard/product/edit-product/${prod_code}`,
                {
                    custom_name: custom_name,
                    quantity: quantity
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Product details updated successfully!");
            navigate('/my-dashboard/products');
        } catch (er) {
            console.error("Error occured while editing the product details", er)

        }
    }
    return (
        <div>
            <h1 className='text-lg'>Edit this product</h1>
            <form method='PUT' onSubmit={handleSubmit}>
                <div className='border p-1  '>
                    <div className='flex flex-col gap-2 flex-wrap '>
                        <div className='flex gap-4 items-center'>
                            <label className="input flex items-center gap-2" >
                                <span><AiOutlineBarcode className='text-xl ' /></span>
                                <p id='barcode' >{product.prod_code}</p>
                            </label>

                        </div>
                        <label className="input flex items-center gap-2" >
                            <span><AiOutlineProduct className='text-xl ' /></span>
                            <div className='flex justify-between gap-10' >
                                <p >{product.prod_name} </p>
                                <input type='text' placeholder='Custom Name' name='custom_name' defaultValue={product.custom_name} />
                            </div>
                        </label>
                        <div className='flex items-center mx-4'>
                            <span><MdOutlineCategory className='text-xl' /></span>
                            <p className="label">Category:</p>
                            {product && (
                                <p >{product_category}</p>
                            )}
                        </div>


                    </div>


                    <label className='flex input items-center gap-2 '> Quantity
                        <span><MdNumbers className='text-xl' />
                        </span>
                        <input type="number" name="quantity" defaultValue={product.quantity} min='0' step='1' required />
                    </label>

                    <button type="submit" >Save</button>


                </div>
            </form>
        </div>
    )
}

export default Edit_This_Product