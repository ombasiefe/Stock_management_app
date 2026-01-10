import React, { useState } from 'react'
import { PieChart as Most_Sold_Categories_Chart } from '@mui/x-charts'
import axios from 'axios'
import { color } from '@mui/system';
export default function Most_Sold_Categories() {
    const [Most_Sold_Categories, Set_Most_Sold_Categories] = useState([]);
    axios.get('http://localhost:8080/most_sold_categories')
        .then(res => {
            Set_Most_Sold_Categories(res.data);
        })
        .catch(err => console.console.error('Error fetching Most Sold Categories:', err));
    return (
        <Most_Sold_Categories_Chart series={[
            {
                data: Most_Sold_Categories.map((cat, index) => ({
                    id: index,
                    value: cat.Count,
                    label: cat.Cat_name,
                })),
            },
        ]} width={200} height={200} />
    )
}
