import React from 'react'
import Most_Salesstats from './Home_Page_Cards/Statistics_Cards/Most_Sales_stats';
import '../Css/Home.css';
import Last7days_Sales from './Home_Page_Cards/Statistics_Cards/Last7days_Sales';
import Products_That_Expires from './Home_Page_Cards/Stock_Infos_Cards/Products_That_Expires';
function Home() {
    return (
        <div className='flex flex-col gap-8 w-full max-w-7xl mx-auto p-4'>
            <div id='Statistics_Card_container'>
                <Most_Salesstats />
                <Last7days_Sales />

            </div>
            <div id='Stock_Infos_Card_container'>
                <Products_That_Expires />
                <Products_That_Expires />
                <Products_That_Expires />
            </div>


        </div>
    )
}

export default Home
