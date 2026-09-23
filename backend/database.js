import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    charset: process.env.MYSQL_CHARSET,
    waitForConnections: true,
    connectionLimit: 10
});
export default pool;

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

//GET METHODS 
export async function Login(Username, Password) {
    const [user] = await pool.query('SELECT User_id ,Username, Password FROM users WHERE Username= ? AND Password= ?', [Username, Password]);
    return user.length > 0 ? user[0] : null;
}

export async function getAll_Products(user_id) {
    const [products] = await pool.query('SELECT * FROM all_products_view WHERE User_id=?', [user_id]);
    return products;
}
export async function getAll_Sold_products(user_id) {
    const [sold_products] = await pool.query('SELECT * FROM sold_products_View WHERE User_id=?', [user_id]);
    return sold_products;
}
export async function get_Sold_products_Date_based(from_date, to_date, user_id) {
    const [sold_products_date_based] = await pool.query('SELECT * FROM sold_products_View WHERE Sal_date BETWEEN  ? AND  ? AND User_id=?', [from_date, to_date, user_id]);
    return sold_products_date_based;
}

export async function get_Sold_products_Date_Category_based(from_date, to_date, category, user_id) {
    const [sold_products_date_category_based] = await pool.query('SELECT * FROM sold_products_View WHERE Sal_date BETWEEN  ? AND  ? AND Cat_name=? AND User_id=?', [from_date, to_date, category, user_id]);
    return sold_products_date_category_based;
}

export async function getSupplied_products(user_id) {
    const [supplied_products] = await pool.query('SELECT * FROM supplied_products_View  WHERE User_id=?', [user_id]);
    return supplied_products;
}

export async function get_Supplied_products_Date_based(from_date, to_date, user_id) {
    const [supplied_products_date_based] = await pool.query('SELECT * FROM supplied_products_View WHERE Sup_date BETWEEN  ? AND  ? AND User_id=?', [from_date, to_date, user_id]);
    return supplied_products_date_based;
}
//Home page get APIs
export async function get_Name(user_id) {
    const [rows] = await pool.query(
        "SELECT LEFT(UPPER(Username),1) AS Username FROM users WHERE User_id = ?",
        [user_id]
    );

    if (rows.length === 0) {
        return null;
    }
    return rows[0].Username;
}
export async function get_Low_Stock_Products(user_id) {
    const [Low_Stock_products] = await pool.query(
        "SELECT Products.Prod_code, Products.Prod_name, Users_Products.Quantity, Users_Products.Category FROM products, Users_Products WHERE User_id=? AND Products.Prod_code=Users_Products.Prod_code AND Quantity<=10", [user_id]
    );
    console.log(Low_Stock_products)
    return Low_Stock_products;
}
//Home page Charts APIs 
export async function get_Sold_Products_Statistics(user_id) {
    const [Sold_Products_Statistics] = await pool.query(
        "SELECT DATE_FORMAT(Sales.Sal_date, '%d-%m-%Y') AS Sal_date,Quantity,Category, Sales.User_id FROM sold_products, Products,Sales,Users WHERE Sold_products.Sal_ID=Sales.Sal_ID AND Sold_products.Prod_code=Products.Prod_code AND Sales.User_id=Users.User_id AND Sales.User_id=?", [user_id]
    );
    console.log(Sold_Products_Statistics);
    return Sold_Products_Statistics;
}

export async function getMost_Sold_Categories(user_id) {
    const [most_sold_categories] = await pool.query(
        "SELECT Cat_name, SUM(Quantity) AS Tot_Count FROM sold_products_View WHERE User_id=? GROUP BY Cat_name", [user_id]);
    console.log("Most sold_categories", most_sold_categories)
    return most_sold_categories;
}
// Add Product page 
export async function getAllCategories() {
    const [categories] = await pool.query(
        "SELECT * FROM category"
    )
    console.log("All Categories are here !", categories)
    return categories;
}

export async function addProductManually(prod_code, prod_name, cat_id, quantity, user) {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        await connection.query(
            "INSERT INTO products (Prod_code, Prod_name, Category) VALUES (?, ?, ?)",
            [prod_code, prod_name, cat_id]
        );
        await connection.query(
            "INSERT INTO users_Products (User_id,Prod_code, Quantity, Category) VALUES (?,?,?,?)",
            [user, prod_code, quantity, cat_id]);
        console.log("New product added  !")

        await connection.commit();
        return true;
    } catch (err) {
        await connection.rollback();
        throw err;
    } finally {
        connection.release();
    }
}

export async function getSpecificProductFrom_my_table(prod_code) {
    const [product] = await pool.query(
        'SELECT * FROM all_products_view WHERE Prod_code=?', [prod_code]
    )
    console.log("Product is:", product)
    return product[0];
}

export async function getSpecificProduct(prod_code) {
    const [product] = await pool.query(
        'SELECT * FROM products WHERE Prod_code=?', [prod_code]
    )
    console.log("Product is:", product)
    return product[0];
}

export async function getSpecificCategory(cat_id) {
    const [category] = await pool.query(
        'SELECT * FROM category WHERE cat_id=?', [cat_id]
    )
    return category[0];
}

export async function updateStock(quantity, prod_code, user) {
    const [updatedProduct] = await pool.query(
        'UPDATE users_Products SET Quantity=? WHERE prod_code=? AND user_id=?', [quantity, prod_code, user]
    )
    return true;
}
export async function updateProductDetails(custom_name, quantity, prod_code) {
    const [updatedProduct] = await pool.query(
        `UPDATE users_Products SET  Custom_name=?, quantity=? WHERE Prod_code=?`, [custom_name, quantity, prod_code]
    )
    return true;
}