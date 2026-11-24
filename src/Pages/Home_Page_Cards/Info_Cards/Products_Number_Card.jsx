import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { AiFillProduct } from "react-icons/ai";
import { BiRightDownArrowCircle } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import API_URL from '../../../api';

function Products_Number_Card() {
    const [product_Number, SetProduct_number] = useState(null);
    const nav = useNavigate();
    useEffect(() => {
        axios.get(`${API_URL}/products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                const product_num = res.data.length;
                SetProduct_number(product_num)
            })
            .catch(err => {
                console.error('Error fetching products:', err)
                alert("Error fetching products !");
            });
    }, []);
    return (
        <div className="card bg-base-100 w-max md:w-96 shadow-sm border dark:border-white border-gray-600" >
            <div className="card-body ">
                <div className='flex'>
                    <h1 className="card-title text-2xl hidden md:block"> Products </h1>
                    <AiFillProduct className='text-4xl mx-4' />
                </div>
                <h2 className='text-4xl'>{product_Number}</h2>
                <div className="card-actions justify-end">
                    <button onClick={() => { nav('/my-dashboard/products') }}><BiRightDownArrowCircle className='text-4xl' /></button>
                </div>
            </div>
        </div>
    )
}

export default Products_Number_Card