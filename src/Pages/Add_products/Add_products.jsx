import React, { useState } from 'react'
import axios from 'axios';
import API_URL from "../../api"
function Add_products() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("")
    const handleOCR = (event) => {
        const selected_file = event.target.files[0];

        if (selected_file) {
            setImage(selected_file)
        }
        const url = URL.createObjectURL(selected_file)
        setPreview(url);
    }
    function apiCall() {
        try {
            const formData = new FormData();
            formData.append("image", image)

            const token = localStorage.getItem("token")

            const res = axios.post(`${API_URL}/api/google-ocr`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );
            console.log(res.data)
        } catch (e) {
            console.error("An error occured while sending the image to OCR api:", e)
        }
    }
    return (
        <div>
            <h1>Add products </h1>

            <input type="file" className="file-input bg-[#C46838]"
                id="selected_file" onChange={handleOCR} />
            <button onClick={apiCall}>Send</button>
            <img src={preview} />


        </div>
    )
}

export default Add_products