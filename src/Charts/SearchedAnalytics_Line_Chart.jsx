import * as React from 'react';
import { LineChart as Sales_Statistics } from '@mui/x-charts/LineChart';
import axios from 'axios';
import { useState, useEffect } from 'react';
import API_URL from '../api';

const margin = { right: 24 };

export default function SearchedAnalytics_Line_Chart({ from, to }) {

    const [SaleDates, Set_SaleDates] = useState([]);
    const [ChartSeries, Set_ChartSeries] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {

        axios.get(`${API_URL}/sold_products_statistics/${from}/${to}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {

                const all_products = res.data;

                // 1. Get all unique dates
                const dates = [
                    ...new Set(all_products.map(p => p.sale_date))
                ].sort((a, b) => {
                    const [dayA, monthA, yearA] = a.split('-').map(Number);
                    const [dayB, monthB, yearB] = b.split('-').map(Number);

                    return new Date(yearA, monthA - 1, dayA) -
                        new Date(yearB, monthB - 1, dayB);
                });

                // 2. Get all unique categories
                const categories = [
                    ...new Set(all_products.map(p => p.Category))
                ];

                // 3. Generate a series for each category
                // 3. Generate a series for each category
                const categorySeries = categories.map(category => {

                    const categoryName = all_products.find(
                        p => p.Category === category
                    ).Cat_name;

                    const data = dates.map(date => {

                        return all_products
                            .filter(p =>
                                p.sale_date === date &&
                                p.Category === category
                            )
                            .reduce((total, p) => total + Number(p.Quantity), 0);

                    });

                    return {
                        data,
                        label: categoryName
                    };
                });

                // 4. Generate total quantities for all categories
                const totalSeries = dates.map(date => {

                    return all_products
                        .filter(p => p.sale_date === date)
                        .reduce((total, p) => total + Number(p.Quantity), 0);

                });

                categorySeries.push({
                    data: totalSeries,
                    label: 'All Products'
                });

                Set_SaleDates(dates);
                console.log("dates", dates);

                Set_ChartSeries(categorySeries);

            })
            .catch(err => {
                console.error("Error fetching sales statistics!", err);
            });

    }, [from, to, token]);

    return (
        <Sales_Statistics
            height={250}
            series={ChartSeries}
            xAxis={[{
                scaleType: 'point',
                data: SaleDates
            }]}
            yAxis={[{ width: 50 }]}
            margin={margin}
            sx={{
                "& .MuiChartsLegend-label": {
                    fill: "white !important",
                },
                "& .MuiChartsLegend-series": {
                    background: "transparent !important",
                },
                "& .MuiChartsAxis-tickLabel": {
                    fill: "white !important",
                },
                "& .MuiChartsAxis-line, & .MuiChartsAxis-tick": {
                    stroke: "white !important",
                }
            }}
            slotProps={{
                tooltip: { trigger: 'axis' },
                legend: {
                    labelStyle: {
                        fill: 'white',
                        fontSize: 12,
                    },
                },
            }}
        />
    );
}
