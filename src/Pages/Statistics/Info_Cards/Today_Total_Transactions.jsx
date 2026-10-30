import React from 'react'
import { TbReceiptFilled } from "react-icons/tb";
import { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../../api';
import toast from 'react-hot-toast';
function Today_Total_Transactions() {
    const [TodayData, setTodayData] = useState([]);

    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = String(date.getDate()).padStart(2, '0'); const today = `${year}-${month}-${day}`;
    console.log("today is :", today)
    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/today-sales-data/${today}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            },
        ).then(res => {
            console.log("Today_sales_data", res.data)
            const today_sales_data = res.data.today_data;
            setTodayData(today_sales_data)
        })
            .catch(err => {
                console.error('Error fetching today sales data transaction !', err);
                toast.error("Error fetching today sales data !");
            })
    }, [])
    return (
        <div className="card bg-base-100 w-max md:w-96 shadow-sm border border-white " >
            <div className="card-body ">
                <div className='flex'>
                    <h1 className="card-title text-2xl hidden md:block">Transactions Today </h1>
                    <TbReceiptFilled className='text-3xl mx-4 text-orange-500' />
                </div>
                <h2 className='text-3xl text-orange-500'>{TodayData.Transactions} Transactions</h2>

            </div>
        </div>)
}

export default Today_Total_Transactions