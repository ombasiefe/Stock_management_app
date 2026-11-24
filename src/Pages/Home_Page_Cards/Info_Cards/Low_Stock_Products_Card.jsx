import React from 'react'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BiRightDownArrowCircle } from "react-icons/bi";
import { IoIosWarning } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import API_URL from '../../../api';

function Low_Stock_Products_Card() {
    const nav = useNavigate();
    const [Low_Stock_Num, Set_Low_Stock_Num] = useState(null)
    useEffect(() => {
        axios.get(`${API_URL}/low_stock_products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                const low_stock_product_num = res.data.length;
                Set_Low_Stock_Num(low_stock_product_num)
            })
            .catch(err => {
                console.error('Error fetching low stock_products :', err)
                alert("Error fetching low stock products !");
            });
    }, []);
    return (
        <div className="card bg-base-100 w-max md:w-96 shadow-sm border dark:border-white border-gray-600">
            <div className="card-body ">
                <div className='flex'>
                    <h1 className="card-title text-2xl hidden md:block">Low Stock Products </h1>
                    <IoIosWarning className='text-4xl mx-4' />
                </div>
                <h2 className='text-4xl'>{Low_Stock_Num}</h2>
                <div className="card-actions justify-end">
                    <button><BiRightDownArrowCircle className='text-4xl' onClick={() => { nav('/my-dashboard/low_stock_products') }} /></button>
                </div>
            </div>
        </div>
    )
}

export default Low_Stock_Products_Card