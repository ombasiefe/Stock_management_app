import axios from 'axios'
import React, { useEffect, useState } from 'react'
import API_URL from '../../../api'
import toast from 'react-hot-toast';

function TopProducts() {
    const token = localStorage.getItem("token");
    const [topProducts, setTopProducts] = useState([]);
    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/top10-products`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                setTopProducts(res.data);
                console.log("TopProducts:", res.data);
            })
            .catch(err => {
                toast.error("Top 10 Products could not be load !");
                console.error("Top products fetching:", err);
            })
    }, [])
    return (
        <div className="overflow-x-auto rounded-box  bg-base-100" >
            <h1 className='text-center text-2xl text-white'>Top 10 Products</h1><br />
            <div className='border border-base-content/5 bg-base-100'>
                <table className='table text-white'>
                    <thead>
                        <tr>
                            <th>Product Code</th>
                            <th>Product name</th>
                            <th>Sold Units</th>
                            <th>Quantity</th>
                            <th>Category</th>
                            <th>Total Sold Units</th>
                            <th>Consumption Rate</th>
                            <th>Remaining Stock</th>
                        </tr>
                    </thead>
                    <tbody >
                        {topProducts.map((product) => (
                            <tr key={product.prod_code}>
                                <td >{product.prod_code}</td>
                                <td >{product.prod_name}</td>
                                <td>{product.custom_name}</td>
                                <td >{product.quantity}</td>
                                <td >{product.category}</td>
                                <td>{product.Total_Sold_Quantity}</td>
                                <td>{Number(product.Consumption_Rate).toFixed(2)} Units/day</td>
                                <td>{Math.round(product.Days_Remaining)} days</td>
                                <td>
                                    <div className='flex'>
                                        <div>
                                            <FaRegEdit className='text-xl cursor-pointer ' onClick={() => navigate(`/my-dashboard/edit_product/${product.prod_code}`)} />
                                        </div>
                                        <div>
                                            <form action="" method="post" onSubmit={handleProductDelete}>
                                                <input type="hidden" value={product.prod_code} name='prod_code' />
                                                <button type='submit'>
                                                    <MdOutlineDeleteOutline className='text-xl text-red-600 cursor-pointer' />
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default TopProducts