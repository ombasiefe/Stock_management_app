import React, { useEffect } from 'react'
import '../Css/Header.css';
import { IoIosSearch } from "react-icons/io";
import { IoMdNotifications } from "react-icons/io";
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Efe from '../images/Efe_avatar.jpeg'

function Header() {
    return (
        <div id='main-header-container' >
            <div id='Logo'
            >
                <div >Logo</div>
            </div>
            <div id='Search-bar'

            >
                <div><input type="text" placeholder='Search...'
                /></div>
                <div style={{ marginTop: '4px', color: 'white' }}><IoIosSearch /></div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }} id='User_menu'

            >
                <Badge badgeContent={4} color="primary" style={{ marginTop: '3px' }}>
                    <div style={{ marginTop: '4px', color: 'white' }}><IoMdNotifications /></div>
                </Badge >
                <div id='User-avatar'>
                    <Avatar src={Efe} />
                </div>
            </div>



        </div>
    )
}

export default Header