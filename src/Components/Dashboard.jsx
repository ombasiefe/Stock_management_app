import React from 'react'
import Sidebar from './Sidebar'
import '../Css/Dashboard.css'
//import PieChartTest from '../PieCharts/PieChartTest';
import Home from '../Pages/Home';
import Header from './Header';
import { Outlet } from 'react-router-dom';
function Dashboard() {
    return (
        <div>
            <Header />
            <Sidebar />
            <main style={{ display: 'flex', flexWrap: 'wrap', margin: '1%', overflowY: 'auto', width: '100%', justifyContent: 'center' }}>
                <Outlet />
            </main>
        </div>
    );
}

export default Dashboard