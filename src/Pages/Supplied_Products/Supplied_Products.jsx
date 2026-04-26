import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API_URL from '../../api';

function Supplied_Products() {
    const [Supplied_Products, Set_Supplied_Products] = useState([]);

    const Supplied_products_date_based = () => {
        const from_date = document.getElementById('Supplied_date_from').value;
        const to_date = document.getElementById('Supplied_date_to').value;
        axios.get(`${API_URL}/supplied_products_date_based/${from_date}/${to_date}`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                Set_Supplied_Products(res.data);
            })
            .catch(err => console.error('Error fetching Supplied_products_date_based:', err));
    }
    useEffect(() => {
        axios.get(`${API_URL}/supplied_products`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                Set_Supplied_Products(res.data);
            })
            .catch(err => console.error('Error fetching supplied_products:', err))
    }, [])
    return (
        <div className='text-white p-2 rounded-md w-full items-center' >
            <h1 className='text-center text-2xl'>Supplied Products</h1><br />
            <div className=' p-1 bg-white text-black rounded gap-2 flex flex-wrap justify-center items-center shadow-md '>
                <div className='w-fit items-center justify-center '>
                    <label className='my-3'>From </label>
                    <input type="date" id='Supplied_date_from' className='input bg-gray-500' />
                    <label className='my-3'> To </label>
                    <input type="date" id='Supplied_date_to' className='input bg-gray-500' />
                    <button type="submit" className='ml-2 text-orange-400 bg-[#2C3B59] p-2 rounded-md self-center' onClick={Supplied_products_date_based}>Search</button>
                </div>
            </div>
            <br />
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className='table '>
                    <thead>
                        <tr>
                            <th>Supply Date</th>
                            <th>Product Code</th>
                            <th>Product Name</th>
                            <th>Quantity</th>
                            <th>Category</th>
                        </tr>
                    </thead>
                    <tbody >
                        {Supplied_Products.map((suppl_pr) => (
                            <tr key={suppl_pr.Prod_code}>
                                <td>{suppl_pr.Supl_date}</td>
                                <td>{suppl_pr.Prod_code}</td>
                                <td>{suppl_pr.Prod_name}</td>
                                <td>{suppl_pr.Quantity}</td>
                                <td>{suppl_pr.Cat_name}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

    )
}

export default Supplied_Products