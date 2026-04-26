import React, { useEffect, useState } from 'react'
import { PieChart as Most_Sold_Categories_Chart } from '@mui/x-charts'
import axios from 'axios'
import { color } from '@mui/system';
import API_URL from '../api';
export default function Most_Sold_Categories() {
    const [mostSoldData, Set_mostSoldData] = useState([]);
    useEffect(() => {
        axios.get(`${API_URL}/most_sold_categories`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                console.log(res.data)
                Set_mostSoldData(res.data);
            })
            .catch(err => console.error('Error fetching Most Sold Categories:', err));
    }, [])
    return (
        <Most_Sold_Categories_Chart series={[
            {
                data: mostSoldData.map((cat, index) => ({
                    id: index,
                    value: Number(cat.Tot_Count),
                    label: cat.Cat_name,
                })),
            },
        ]} width={200} height={200}
        />
    )
}
