import React, { useEffect, useState } from 'react'
import axios from 'axios';
import API_URL from '../../api';

function Sold_Products() {
    const [Sold_Products, SetSold_Products] = useState([]);

    const getSold_products_Date_based = () => {
        const from_date = document.getElementById('Sold_date_from').value;
        const to_date = document.getElementById('Sold_date_to').value;
        console.log(from_date, to_date)
        axios.get(`${API_URL}/sold_products_date_based/${from_date}/${to_date}`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                SetSold_Products(res.data);
                console.log(res.data);
            })
            .catch(err => console.error('Error fetching Sold_products_date_based', err));
    }

    useEffect(() => {
        axios.get(`${API_URL}/sold_products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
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
                    <input type="date" id='Sold_date_from' className='input bg-gray-500 text-black' />
                    <label className='my-3'> To </label>
                    <input type="date" id='Sold_date_to' className='input bg-gray-500 text-black' />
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
                                <td>{sold_pr.sale_date}</td>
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