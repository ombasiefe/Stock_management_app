import React, { useEffect, useState } from 'react'
import { LineChart as Sales_statistics_Chart } from '@mui/x-charts'
import axios from 'axios';
import API_URL from '../api';
export default function Sales_Charts({ fromDate, toDate }) {
    const [Chart_data, Set_Chart_data] = useState([]);
    useEffect(() => {

        axios.get(`${API_URL}/sold_products_date_based/${fromDate}/${toDate}`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
            .then(res => {
                Set_Chart_data(res.data);
            })
            .catch(err => console.error('Error fetching sold chart data', err));
    }, [fromDate, toDate]);
    const margin = { right: 24 };
    // chartData = [{ date: '2025-11-05', category: 'Food', total: 8 }, ...]

    const dates = [...new Set(Chart_data.map(item => item.date))];      // X-axis
    const categories = [...new Set(Chart_data.map(item => item.category))]; // each line

    const series = categories.map(cat => ({
        label: cat,
        data: dates.map(date => {
            const entry = Chart_data.find(item => item.date === date && item.category === cat);
            return entry ? entry.total : 0;
        })
    }));

    return (
        <Sales_statistics_Chart
            xAxis={[{ data: dates }]}
            series={series}
            width={800}
            height={400} />
    )
}
