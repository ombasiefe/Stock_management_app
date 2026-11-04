import React from 'react'
import { FaCalendarCheck } from "react-icons/fa6";
import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../api';
import toast from 'react-hot-toast';
function Today_Sales_Number() {
    const [TodayData, setTodayData] = useState([]);
    const [sold_units, setSold_Units] = useState(0);

    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = String(date.getDate()).padStart(2, '0'); const today = `${year}-${month}-${day}`;
    console.log("today is :", today)
    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/today-sales-data/${today}`,
            {
                headers:
                    { Authorization: `Bearer ${token}` }
            }
        ).then(res => {
            console.log("Today_sales_data", res.data)
            const today_sales_data = res.data.today_data;
            setTodayData(today_sales_data)
            setSold_Units(today_sales_data.Total_Sales)
            console.log("Sold Units:", sold_units)
        })
            .catch(err => {
                console.error('Error fetching today sales data !', err);
                toast.error("Error fetching today sales data !");
            })
    }, [])
    return (
        <div className="card bg-base-100 w-max md:w-96 shadow-sm border border-white">
            <div className="card-body ">
                <div className='flex'>
                    <h1 className="card-title text-2xl hidden md:block">Sales Today </h1>
                    <FaCalendarCheck className='text-4xl mx-4 text-blue-500' />
                </div>
                <h2 className='text-3xl text-blue-500'>
                    {sold_units > 0 ? sold_units : 0} Units
                </h2>

            </div>
        </div>
    )
}

export default Today_Sales_Number