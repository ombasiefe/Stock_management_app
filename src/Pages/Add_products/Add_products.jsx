import React, { useEffect, useState } from 'react'
import axios from 'axios';
import API_URL from "../../api"
import { AiOutlineBarcode } from "react-icons/ai";
import { AiOutlineProduct } from "react-icons/ai";
import { MdNumbers } from "react-icons/md";


function Add_products() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("")
    const [categories, setCategpries] = useState([])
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
    useEffect(() => {
        axios.get(`${API_URL}/categories`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => {
                setCategpries(res.data)
                console.log(res)
            })
            .catch(err => {
                console.error("Erro fetching categories:", err)

            })

    }, [])

    return (
        <div className='flex flex-col gap-4'>
            <h1 className='text-2xl'>Add products </h1>
            <div className='flex gap-4 '>
                <input type="file" className="file-input bg-[#C46838]"
                    id="selected_file" onChange={handleOCR} />
                <button
                    className='bg-white p-2 text-lg text-black rounded-md'
                    onClick={apiCall}>Send</button>
                <img src={preview} />
            </div>
            <div className='flex-col justify-center gap-2 flex-wrap'>
                <h2 className='text-lg'>Add Product MAnually</h2>
                <div className='border p-1  '>
                    <form action="/dashboard/new_prod" method='post'>
                        <div className='flex flex-col gap-2 flex-wrap '>
                            <label className="input flex items-center gap-2" >
                                <span><AiOutlineBarcode className='text-xl ' /></span>
                                <input type="text" required placeholder="Product ID" />
                            </label>

                            <label className="input flex items-center gap-2" >
                                <span><AiOutlineProduct className='text-xl ' /></span>
                                <input type="text" required placeholder="Product Name" />
                            </label>
                            <label className="input flex items-center gap-2" >
                                <span><MdNumbers className='text-xl ' /></span>
                                <input type="number" required placeholder="Quantity" />
                            </label>
                            <label className="select">
                                <span className="label">Category:</span>
                                <select >
                                    {categories.map((cat) => (
                                        <option value={cat.Cat_ID}>{cat.Cat_name}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <button type="submit">Add Product</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Add_products