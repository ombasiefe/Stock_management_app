import React from 'react'
import axios from 'axios'
import API_URL from "../api"

function Ai_Supply_List() {
    const getSupplyList = async () => {
        const formData = new FormData()
        const supply_period = formData.get('supply_period');


        await axios.get(`${API_URL}/ai/supply-list-generator/${supply_period}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then(res => {
                console.log("Supply list", res.data)
            })
            .catch(err => {
                console.error(err)
            })
    }
    return (
        <div>
            <h1>
                Ai_Supply_List
            </h1>
            <form method='post' onSubmit={getSupplyList}>
                <label htmlFor="">Select the period that you want yo get the supplyment list</label>
                <input type="number" name='supply_period' placeholder='7 (for next 7 days)' />
                <button>List</button>
            </form>
        </div>
    )
}

export default Ai_Supply_List