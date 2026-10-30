import * as React from 'react';
import { LineChart as Sales_Statistics } from '@mui/x-charts/LineChart';
import axios from 'axios';
import { useState, useEffect } from 'react';
import API_URL from '../api';

const margin = { right: 24 };


export default function SalesAnalytics_Line_Chart() {
    const [Products, SetProducts] = useState([])
    const [FoodProducts, Set_FoodProducts] = useState([]);
    const [DrinksProducts, Set_DrinksProducts] = useState([]);
    const [SpecialProducts, Set_SpecialProducts] = useState([]);
    const [SaleDates, Set_SaleDates] = useState([])

    const token = localStorage.getItem("token");
    useEffect(() => {
        axios.get(`${API_URL}/sold_products_statistics/all_sales`,
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        )
            .then(res => {
                const all_products = res.data;
                console.log("All_products:", all_products)
                const categories = all_products
                    .map(p => p.Category);

                const sale_dates = [... new Set(all_products.map(p => p.Sal_date))];

                const all_quantities = all_products.map(p => Number(p.Total_quantity))

                const food_products = Filter_Products(all_products, 24);
                const drink_products = Filter_Products(all_products, 13);
                const special_products = Filter_Products(all_products, 6);
                Set_FoodProducts(food_products);
                Set_DrinksProducts(drink_products);
                Set_SpecialProducts(special_products);
                Set_SaleDates(sale_dates);
                SetProducts(all_quantities);
            })
            .catch(err => {
                console.error("error fetching sold products Statistics for the Line Chart ! ", err);
            })

    }, [])



    function Filter_Products(products, idToFilter) {
        return products.filter(products => products.Category === idToFilter)
            .map(products => products.Quantity);
    }

    return (
        <Sales_Statistics
            height={250}
            series={[
                { data: FoodProducts, label: 'General Products' },
                { data: DrinksProducts, label: 'Foods' },
                { data: SpecialProducts, label: 'Special Products' },
                { data: Products, label: 'All_products' },

            ]
            }
            xAxis={[{ scaleType: 'point', data: SaleDates }]}
            yAxis={[{ width: 50 }]}
            margin={margin}
            sx={{
                // 1. Legend Text (The names of the categories)
                "& .MuiChartsLegend-label": {
                    fill: "white !important", // Changes the text color to white
                },
                // 2. Legend Items (Ensures no weird backgrounds are applied)
                "& .MuiChartsLegend-series": {
                    background: "transparent !important",
                },
                // Axis Text (Days and Numbers)
                "& .MuiChartsAxis-tickLabel": {
                    fill: "white !important",
                },
                // Axis Lines
                "& .MuiChartsAxis-line, & .MuiChartsAxis-tick": {
                    stroke: "white !important",
                }
            }}

            // This ensures the tooltip line is enabled
            slotProps={{
                tooltip: { trigger: 'axis' }, legend: {
                    labelStyle: {
                        fill: 'white',
                        fontSize: 12,
                    },
                },
            }}

        />
    );
}