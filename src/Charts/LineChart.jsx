import * as React from 'react';
import { LineChart as Sales_Statistics } from '@mui/x-charts/LineChart';
import axios from 'axios';
import { useState, useEffect } from 'react';
import API_URL from '../api';

const margin = { right: 24 };
// const FoodsData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
// const DrinksData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
// const SpecialData = [7900, 4500, 6500, 5500, 8500, 2500, 1400];


export default function SimpleLineChart() {
    //const [Products, SetProducts] = useState([])
    const [FoodProducts, Set_FoodProducts] = useState([]);
    const [DrinksProducts, Set_DrinksProducts] = useState([]);
    const [SpecialProducts, Set_SpecialProducts] = useState([]);
    const [SaleDates, Set_SaleDates] = useState([])
    useEffect(() => {
        axios.get(`${API_URL}/sold_products_statistics`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => {
                const all_products = res.data;
                const categories = all_products
                    .map(p => p.Category);

                const sale_dates = [... new Set(all_products.map(p => p.Sal_date))];


                const food_products = Filter_Products(all_products, 24);
                const drink_products = Filter_Products(all_products, 13);
                const special_products = Filter_Products(all_products, 6);
                Set_FoodProducts(food_products);
                Set_DrinksProducts(drink_products);
                Set_SpecialProducts(special_products);
                Set_SaleDates(sale_dates);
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
                { data: SpecialProducts, label: 'Special Products' }
            ]}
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