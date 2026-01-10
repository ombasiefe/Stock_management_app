import React from 'react'
import '../Stock_Infos_Cards/Products_That_Expires.css';
function Products_That_Expires() {
    return (
        <div style={{ color: 'white' }} id='Card_View'>
            <h2>Products That Expires</h2>
            <table>
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Expiration Date</th>
                        <th>Product Code</th>
                        <th>Total Stock</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Esperia Lemonada</td>
                        <td>29/09/2025</td>
                        <td>01280000152</td>
                        <td>30</td>
                    </tr>
                    <tr>
                        <td>Champions Croissant</td>
                        <td>04/10/2025</td>
                        <td>012800254100</td>
                        <td>40</td>
                    </tr>
                </tbody>
            </table>

        </div >
    )
}

export default Products_That_Expires