import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Supplied_Products() {
    const [Supplied_Products, Set_Supplied_Products] = useState([]);

    const Supplied_products_date_based = () => {
        const from_date = document.getElementById('Supplied_date_from').value;
        const to_date = document.getElementById('Supplied_date_to').value;
        axios.get(`http://localhost:8080/supplied_products_date_based/${from_date}/${to_date}`, { withCredentials: true })
            .then(res => {
                Set_Supplied_Products(res.data);
            })
            .catch(err => console.error('Error fetching Supplied_products_date_based:', err));
    }
    useEffect(() => {
        axios.get('http://localhost:8080/supplied_products', { withCredentials: true })
            .then(res => {
                Set_Supplied_Products(res.data);
            })
            .catch(err => console.error('Error fetching supplied_products:', err))
    }, [])
    return (
        <div className='text-white backdrop-blur-sm p-1 rounded-md' style={{ border: '1px solid white' }}>
            <h2>Supplied Products</h2>
            <div className='w-auto p-1 bg-white text-black rounded mx-16 justify-items-center space-x-4  '>
                <label htmlFor="">From </label>
                <input type="date" id='Supplied_date_from' />
                <label htmlFor=""> To </label>
                <input type="date" id='Supplied_date_to' />
                <button type="submit" className='ml-2' onClick={Supplied_products_date_based} >Search</button>
            </div>
            <br />
            <table >
                <thead className='overflow-scroll'>
                    <tr>
                        <th>Supply Date</th>
                        <th>Product Code</th>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Category</th>
                    </tr>
                </thead>
                <tbody>
                    {Supplied_Products.map((supl_pr) => (
                        <tr key={supl_pr.Prod_code}>
                            <td>{supl_pr.Supl_date}</td>
                            <td>{supl_pr.Prod_code}</td>
                            <td>{supl_pr.Prod_name}</td>
                            <td>{supl_pr.Quantity}</td>
                            <td>{supl_pr.Cat_name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Supplied_Products