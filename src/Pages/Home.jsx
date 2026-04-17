import React from 'react'
import Products_Number_Card from "./Home_Page_Cards/Info_Cards/Products_Number_Card"
import Sold_Products_Number_Card from './Home_Page_Cards/Info_Cards/Sold_Products_Number_Card'
import Low_Stock_Products_Card from './Home_Page_Cards/Info_Cards/Low_Stock_Products_Card'
import Last7days_Sales from './Home_Page_Cards/Statistics_Cards/Last7days_Sales'
import Most_Sales_stats from './Home_Page_Cards/Statistics_Cards/Most_Sales_stats'
import Low_Stock_Products_Table from './Home_Page_Cards/Info_Cards/Low_Stock_Products_Table'
function Home() {
    return (
        <div className='flex flex-col justify-between gap-4'>
            <div className='flex md:flex-wrap md:justify-between  '>
                <Products_Number_Card />
                <Sold_Products_Number_Card />
                <Low_Stock_Products_Card />
            </div>
            <div className='w-full flex justify-between gap-2 flex-wrap md:flex-nowrap  '>
                <Last7days_Sales />
                <Most_Sales_stats />
            </div>
            <Low_Stock_Products_Table />


        </div >
    )
}

export default Home
