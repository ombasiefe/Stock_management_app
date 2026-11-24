import React from 'react'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaSackDollar } from "react-icons/fa6";
import { BiRightDownArrowCircle } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import API_URL from '../../../api';

function Sold_Products_Number_Card() {
    const nav = useNavigate();
    const [sold_product_Number, Set_SoldProduct_number] = useState(null);
    useEffect(() => {
        axios.get(`${API_URL}/sold_products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                const sold_product_num = res.data.length;
                Set_SoldProduct_number(sold_product_num)
            })
            .catch(err => {
                console.error('Error fetching products:', err)
                alert("Error fetching products !");
            });
    }, []);
    return (
        <div className="card bg-base-100 w-max md:w-96 shadow-sm border dark:border-white border-gray-600">
            <div className="card-body ">
                <div className='flex'>
                    <h1 className="card-title text-2xl hidden md:block">Sold Products </h1>
                    <FaSackDollar className='text-4xl mx-4' />
                </div>
                <h2 className='text-4xl'>{sold_product_Number}</h2>
                <div className="card-actions justify-end">
                    <button onClick={() => { nav('/my-dashboard/sold_products') }}><BiRightDownArrowCircle className='text-4xl' /></button>
                </div>
            </div>
        </div>
    )
}

export default Sold_Products_Number_Card