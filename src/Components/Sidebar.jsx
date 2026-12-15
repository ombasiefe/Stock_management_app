import React from 'react'
import { replace, useNavigate } from 'react-router-dom';
import { AiOutlineProduct } from "react-icons/ai"
import { BsGraphUpArrow } from "react-icons/bs";
import { FaRegEdit, FaBrain, FaShoppingBasket, FaTruck } from "react-icons/fa";
import { TbLogout2 } from "react-icons/tb";
import { IoIosWarning } from "react-icons/io";
import { MdOutlineAddBusiness, MdAddCard } from "react-icons/md";
import { IoMdSettings } from "react-icons/io";


import Logo from "../images/Smartventory_Logo._Horizontalpng-removebg-preview(1).png"
import Profile from './Profile';
import Notification from './Notification';
import toast from 'react-hot-toast';

function Sidebar({ children }) {
    const navigate = useNavigate();
    const Log_out = () => {
        if (window.confirm("Are you sure to Log-out?")) {
            localStorage.clear();
            window.location.replace('/');
            toast("See you Soon !", { icon: '👋' });
        }
    }
    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content  ">
                {/* Navbar */}
                <nav className="navbar sm:w-max md:w-full bg-base-300 flex ">
                    <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost">
                        {/* Sidebar toggle icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-6"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
                    </label>
                    {/*Navigation Container*/}
                    <div className='flex justify-between w-full  ' >
                        <img src={Logo} className='h-16 px-4 bg-white rounded-md' />
                        <div className=' flex bg-base-300 '>
                            <Notification />
                            <Profile />
                        </div>

                    </div>
                </nav>
                {/* Page content here */}
                <div className="p-4">{children}</div>
            </div>

            <div className="drawer-side is-drawer-close:overflow-visible">
                <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
                    {/* Sidebar content here */}
                    <ul className="menu w-full grow ">
                        {/* List item */}
                        <li>
                            <button className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage"
                                onClick={() => navigate("/my-dashboard")}>
                                {/* Home icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                                <span className="is-drawer-close:hidden">Homepage</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/analytics")}>
                                <BsGraphUpArrow />
                                <span>Analytics</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/products")}>
                                <AiOutlineProduct />
                                <span>View Products</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/sold_products")} >
                                <FaShoppingBasket />
                                <span>Sold Products</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/add_purchase")} >
                                <MdAddCard />
                                <span>Add Purchase</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/supplied_products")}>
                                <FaTruck />
                                <span>Supplied Products</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/low_stock_products")}>
                                <IoIosWarning />
                                <span>Low Stock Products</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate("/my-dashboard/add_products")}>
                                <MdOutlineAddBusiness />
                                <span>Add Products</span>
                            </button>
                        </li>
                        <li>
                            <button onClick={() => navigate('/my-dashboard/ai_supply_list')}>
                                <FaBrain />
                                <span>AI Supply list</span>
                            </button>
                        </li>

                    </ul>
                    <div className='flex flex-col'>
                        <button className='flex' onClick={() => navigate('/my-dashboard/settings')}>
                            <IoMdSettings className='mt-1 mx-5 my-4' />
                            <span>Settings</span>
                        </button>
                        <button className='flex' onClick={Log_out}>
                            <TbLogout2 className='mt-1 mx-5 my-4' />
                            <span>Log-Out</span>
                        </button>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Sidebar