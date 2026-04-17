import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'
function Dashboard() {
    return (
        <div >
            <Sidebar className="fixed">
                <Outlet />
            </Sidebar>
        </div>
    )
}

export default Dashboard