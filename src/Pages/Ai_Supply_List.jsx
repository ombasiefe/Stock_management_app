import React from 'react'
import axios from 'axios'
import API_URL from "../api"

function Ai_Supply_List() {
    const getSupplyList = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const supply_period = Number(formData.get('supply_period'));

        const token = localStorage.getItem("token");
        try {
            const response = await axios.post(`${API_URL}/ai/supply-list-generator/${supply_period}`, {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
            console.log("Supply list", response.data)
        }
        catch (err) {
            console.error(err)
        }
    }
    return (
        <div>
            <h1>
                Ai_Supply_List
            </h1>
            <form onSubmit={getSupplyList}>
                <label htmlFor="">Select the period that you want yo get the supplyment list</label>
                <input type="number" name='supply_period' placeholder='7 (for next 7 days)' />
                <button>List</button>
            </form>
        </div>
    )
}

export default Ai_Supply_List