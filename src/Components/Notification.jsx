import React from 'react'
import Badge from '@mui/material/Badge';
import { IoMdNotifications } from "react-icons/io";

export default function Notification() {
    return (
        <Badge badgeContent={4} sx={{
            '& .MuiBadge-badge': {
                backgroundColor: '#CA693D', // Orange color
                color: 'white', // Ensure text is visible on orange background
            },
        }} className='mx-2 mt-4' >
            <IoMdNotifications className='text-3xl' />
        </Badge>
    )
}