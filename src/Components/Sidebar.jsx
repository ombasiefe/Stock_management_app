import React, { useEffect, useState } from 'react'
import { BsGraphUpArrow } from "react-icons/bs";
import { AiOutlineProduct } from "react-icons/ai";
import { FaRegEdit, FaBrain, FaShoppingBasket, FaTruck } from "react-icons/fa";
import { TbLogout2 } from "react-icons/tb";
import { GoHome, GoSidebarExpand, GoSidebarCollapse } from "react-icons/go";


import '../Css/Sidebar.css';
import { useNavigate } from 'react-router-dom';

function Sidebar() {
    const navigate = useNavigate();

    const [showText, setShowText] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const showSidebar = () => {
        const screen = window.innerWidth;
        const sidebar = document.getElementById('sidebar-div');
        const sidebar_items = document.getElementsByClassName('sidebar_items');

        if (sidebar) {
            sidebar.querySelector('span').style.display = showText ? 'inline' : 'none';
            sidebar.querySelector('h2').style.display = showText ? 'inline' : 'none';
            sidebar.style.width = showText ? '250px' : '50px';

            for (let item of sidebar_items) {
                const span = item.querySelector('span');
                if (span) {
                    span.style.display = showText ? 'inline' : 'none';
                }
            }
        }
        if (screen < 768) {
            setShowText(prev => !prev);
            setMobileOpen(prev => !prev);
            console.log(mobileOpen);
        } else {
            setShowText(prev => !prev);
        }
        console.log(showText)
    }
    const showMobileView = () => {
        setMobileOpen(prev => !prev);
        setShowText(prev => !prev);
        console.log('Show_mobile_view ' + showText, mobileOpen);

    }
    useEffect(() => {
        const screenwidth = window.innerWidth;
        if (screenwidth >= 768) {
            setShowText(prev => !prev);
            setMobileOpen(prev => !prev);
            console.log('Big screen' + showText, mobileOpen)
        } else {
            setShowText(false);
            setMobileOpen(true);
            console.log('Small Screen' + showText, mobileOpen);
        }
    }, []);

    const Log_out = () => {
        if (window.confirm("Are you sure to Log-Out")) {
            navigate('/');
            sessionStorage.removeItem("user_id");

        } else {
            return
        }
    }

    return (
        <div ><GoSidebarCollapse id='sidebarOpen_mobile_btn' style={{ visibility: mobileOpen ? 'visible' : 'hidden' }} onClick={showMobileView} />
            <div className='sidebar' id='sidebar-div' style={{ visibility: mobileOpen ? 'hidden' : 'visible' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><h2 >Dashboard</h2> <div> {mobileOpen ? (<GoSidebarCollapse className='Sidebar-expand-minimze-btn' onClick={showSidebar} />) : (showText ? <GoSidebarCollapse className='Sidebar-expand-minimze-btn' onClick={showSidebar} /> : <GoSidebarExpand className='Sidebar-expand-minimze-btn' onClick={showSidebar} />)}</div></div>
                <div className='sidebar_items' onClick={() => navigate('/my-dashboard')}><GoHome style={{ marginBottom: '-2px' }} /><span >Home</span> </div>
                <div className='sidebar_items' onClick={() => navigate('/my-dashboard/statistics')}><BsGraphUpArrow /> <span >Statistics</span> </div>
                <div className='sidebar_items' onClick={() => navigate('/my-dashboard/products')}><AiOutlineProduct style={{ marginBottom: '-2px' }} /> <span >View Products</span> </div>
                <div className='sidebar_items' onClick={() => navigate('/my-dashboard/sold_products')}> <FaShoppingBasket style={{ marginBottom: '-2px' }} /> <span >Sold Products</span> </div>
                <div className='sidebar_items' onClick={() => navigate('/my-dashboard/supplied_products')}> <FaTruck style={{ marginBottom: '-2px' }} /> <span >Supplied Products</span> </div>
                <div className='sidebar_items' ><FaRegEdit /> <span >Edit products</span></div>
                <div className='sidebar_items' ><FaBrain style={{ marginBottom: '-2px' }} /> <span >AI product_list</span> </div>

                <div className='sidebar_items' onClick={Log_out} style={{ bottom: '0', position: 'relative', marginBottom: '10px' }} ><TbLogout2 style={{ fontSize: '20px', marginBottom: '-2px' }} /> <span >Log-Out</span> </div>
            </div >
        </div>
    )
}

export default Sidebar