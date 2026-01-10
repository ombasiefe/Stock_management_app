import React, { useEffect, useState } from 'react'
import axios from 'axios';
function Sold_Products() {
    const [Sold_Products, SetSold_Products] = useState([]);

    const getSold_products_Date_based = () => {
        const from_date = document.getElementById('Sold_date_from').value;
        const to_date = document.getElementById('Sold_date_to').value;
        console.log(from_date, to_date)
        axios.get(`http://localhost:8080/sold_products_date_based/${from_date}/${to_date}`, { withCredentials: true })
            .then(res => {
                SetSold_Products(res.data);
                console.log(res.data);
            })
            .catch(err => console.error('Error fetching Sold_products_date_based', err));
    }
    useEffect(() => {
        axios.get('http://localhost:8080/sold_products', { withCredentials: true })
            .then(res => {
                SetSold_Products(res.data);
                console.log(res.data);
            })
            .catch(err => console.error('Error fetching sold_products:', err));
    }, []);

    return (
        <div className='text-white backdrop-blur-sm p-1 rounded-md ' style={{ border: '1px solid white' }}>
            <h2>Sold Products</h2>
            <div className='w-auto p-1 bg-white text-black rounded mx-16 justify-items-center space-x-4  '>
                <label htmlFor="">From </label>
                <input type="date" id='Sold_date_from' />
                <label htmlFor=""> To </label>
                <input type="date" id='Sold_date_to' />
                <button type="submit" className='ml-2' onClick={getSold_products_Date_based}>Search</button>
            </div>
            <br />
            <table>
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
    )
}

export default Sold_Products