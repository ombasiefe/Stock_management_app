import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: process.env.DB_CHARSET,
    waitForConnections: true,
    connectionLimit: 10
}).promise();

// await pool.query("SET NAMES utf8mb4;");
(async () => {
    try {
        const conn = await pool.getConnection();
        console.log("✅ MySQL connected successfully");
        conn.release();
    } catch (err) {
        console.error("❌ MySQL connection failed!", err.message);
    }
})();

export async function Login(Username, Password) {
    const [user] = await pool.query('SELECT User_id ,Username, Password FROM Users WHERE Username= ? AND Password= ?', [Username, Password]);
    return user.length > 0 ? user[0] : null;
}

export async function getAll_Products(user_id) {
    const [products] = await pool.query('SELECT * FROM All_products_view WHERE User_id=?', [user_id]);
    return products;
}
export async function getAll_Sold_products(user_id) {
    const [sold_products] = await pool.query('SELECT * FROM Sold_products_View WHERE User_id=?', [user_id]);
    return sold_products;
}
export async function get_Sold_products_Date_based(from_date, to_date, user_id) {
    const [sold_products_date_based] = await pool.query('SELECT * FROM Sold_products_View WHERE Sal_date BETWEEN  ? AND  ? AND User_id=?', [from_date, to_date, user_id]);
    return sold_products_date_based;
}

export async function get_Sold_products_Date_Category_based(from_date, to_date, category) {
    const [sold_products_date_category_based] = await pool.query('SELECT * FROM Sold_products_View WHERE Sal_date BETWEEN  ? AND  ? AND Cat_name=?', [from_date, to_date, category]);
    return sold_products_date_category_based;
}
export async function getMost_Sold_Categories() {
    const [most_sold_categories] = await pool.query('SELECT Cat_name, COUNT(Cat_name) AS Count FROM Sold_products_View GROUP BY Cat_name');
    return most_sold_categories;
}

export async function getSupplied_products(user_id) {
    const [supplied_products] = await pool.query('SELECT * FROM Supplied_products_View  WHERE User_id=?', [user_id]);
    return supplied_products;
}

export async function get_Supplied_products_Date_based(from_date, to_date) {
    const [supplied_products_date_based] = await pool.query('SELECT * FROM Supplied_products_View WHERE Sup_date BETWEEN  ? AND  ?', [from_date, to_date]);
    return supplied_products_date_based;
}
