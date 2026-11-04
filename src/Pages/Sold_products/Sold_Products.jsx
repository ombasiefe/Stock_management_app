import React, { useEffect, useState } from 'react'
import axios from 'axios';
import API_URL from '../../api';

function Sold_Products() {
    const [Sold_Products, SetSold_Products] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const max_date = new Date().toISOString().split('T')[0];
    const getSold_products_Date_based = () => {
        if (!fromDate || !toDate) {
            alert("Please select both dates!");
            return;
        }

        if (fromDate > toDate) {
            alert("The starting date cannot be after the ending date!");
            return;
        }


        axios.get(`${API_URL}/sold_products_date_based/${fromDate}/${toDate}`,
            { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                SetSold_Products(res.data);
                console.log(res.data);
            })
            .catch(err => console.error('Error fetching Sold_products_date_based', err));

    }

    useEffect(() => {
        axios.get(`${API_URL}/sold_products`,
            { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                SetSold_Products(res.data);
                console.log(res.data);
            })
            .catch(err => console.error('Error fetching sold_products:', err));
    }, []);

    return (
        <div className='text-white p-2 rounded-md w-full items-center' >
            <h1 className='text-center text-2xl'>Sold Products</h1><br />
            <div className=' p-1 bg-white text-black rounded gap-2 flex flex-wrap justify-center items-center shadow-md '>
                <div className='w-fit items-center justify-center '>

                    <label className='my-3'>From </label>
                    <input type="date" onChange={(e) => setFromDate(e.target.value)} className='input bg-gray-500 text-black' />
                    <label className='my-3'> To </label>
                    <input type="date" onChange={(e) => setToDate(e.target.value)} max={max_date} className='input bg-gray-500 text-black' />
                    <button type="submit" className='ml-2 text-orange-400 bg-[#2C3B59] p-2 rounded-md self-center' onClick={getSold_products_Date_based}>Search</button>

                </div>

            </div>
            <br />
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className='table '>
                    <thead>
                        <tr>
                            <th>Sale Date</th>
                            <th>Product Code</th>
                            <th>Product Name</th>
                            <th>Quantity</th>
                            <th>Category</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Sold_Products.map((sold_pr) => (
                            <tr key={sold_pr.Prod_code}>
                                <td>{sold_pr.sale_date || sold_pr.Sal_date}</td>
                                <td>{sold_pr.Prod_code}</td>
                                <td>{sold_pr.Prod_name}</td>
                                <td>{sold_pr.Quantity}</td>
                                <td>{sold_pr.Cat_name}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Sold_Products