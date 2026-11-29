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

export async function getUSersForWeeklyEmail() {
    const [users] = await pool.query(
        'SELECT User_id,Username, email, Business_name FROM users WHERE email IS NOT NULL'
    )
    return users;
}

export async function getAll_Products(days_number, user_id) {
    const [products] = await pool.query(`
        SELECT
    *,
    ROUND(Total_Sold_Quantity / ?, 2) AS Consumption_Rate,

    CASE
        WHEN Total_Sold_Quantity = 0 THEN quantity
        ELSE ROUND(
            quantity / (Total_Sold_Quantity / ?),
            2
        )
    END AS Days_Remaining

FROM (
    SELECT
        apv.*,

        COALESCE((
            SELECT SUM(sp.Quantity)
            FROM sold_products sp
            JOIN sales s ON sp.Sal_id = s.Sal_id
            WHERE sp.Prod_code = apv.prod_code
              AND s.User_id = apv.user_id
              AND s.Sal_date >= CURRENT_DATE() - INTERVAL ? DAY
              AND s.Sal_date < CURRENT_DATE() + INTERVAL 1 DAY
        ), 0) AS Total_Sold_Quantity

    FROM All_products_view apv
    WHERE apv.user_id = ?

) AS product_data`, [days_number, days_number, days_number - 1, user_id]);
    return products;
}
//Sales 
export async function getAll_Sold_products(user_id) {
    const [sold_products] = await pool.query('SELECT * FROM sold_products_view WHERE User_id=?', [user_id]);
    return sold_products;
}
export async function get_Sold_products_Date_based(from_date, to_date, user_id) {
    const [sold_products_date_based] = await pool.query('SELECT * FROM sold_products_view WHERE Sal_date BETWEEN  ? AND  ? AND User_id=?', [from_date, to_date, user_id]);
    return sold_products_date_based;
}

export async function get_Sold_products_Date_Category_based(from_date, to_date, category, user_id) {
    const [sold_products_date_category_based] = await pool.query('SELECT * FROM sold_products_view WHERE Sal_date BETWEEN  ? AND  ? AND Cat_name=? AND User_id=?', [from_date, to_date, category, user_id]);
    return sold_products_date_category_based;
}
//Supplies
export async function getSupplied_products(user_id) {
    const [supplied_products] = await pool.query('SELECT * FROM supplied_products_view  WHERE User_id=?', [user_id]);
    return supplied_products;
}

export async function get_Supplied_products_Date_based(from_date, to_date, user_id) {
    const [supplied_products_date_based] = await pool.query('SELECT * FROM supplied_products_view WHERE Sup_date BETWEEN  ? AND  ? AND User_id=?', [from_date, to_date, user_id]);
    return supplied_products_date_based;
}
//Profile Queries/ Settings PAGE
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
export async function get_Profile_data(user_id) {
    const [profile] = await pool.query(
        `SELECT * FROM users WHERE user_id=?`, [user_id]
    )
    return profile
}

export async function update_Profile_data(user_name, email, user) {
    const [profile_data] = await pool.query(
        'UPDATE users SET Username=?, email=?  WHERE  user_id=?', [user_name, email, user]
    )
    return true;
}

export async function update_BusinessName(business_name, user) {
    const [businessName] = await pool.query(
        'UPDATE users SET Business_name=?  WHERE  user_id=?', [business_name, user]
    )
    return true;
}
export async function update_userMetricsDay_numbers(metrics_day, user) {
    const [user_metrics_day] = await pool.query(
        `UPDATE users SET Metrics_day_number=? WHERE user_id=?`, [metrics_day, user]
    )
    return true;
}
export async function update_lowStockLimit(limit, user) {
    const [low_stock_limit] = await pool.query(
        `UPDATE users SET Low_stock_prod_limit=? WHERE user_id=?`, [limit, user]
    )
    return true;
}

//Home page Queries
export async function get_Low_Stock_Products(limit, user_id) {
    const [Low_Stock_products] = await pool.query(
        "SELECT products.Prod_code, products.Prod_name, users_products.Quantity, category.Cat_name AS Category FROM products, users_products,category WHERE User_id=? AND products.Prod_code=users_products.Prod_code AND Quantity<=? AND category.Cat_id=users_products.Category", [user_id, limit]
    );
    console.log(Low_Stock_products)
    return Low_Stock_products;
}
//Home page Charts APIs 
export async function get_Sold_Products_Statistics_last7_days(user_id) {
    const [Sold_Products_Statistics] = await pool.query(
        "SELECT DATE_FORMAT(sales.Sal_date, '%d-%m-%Y') AS Sal_date,SUM(sold_products.Quantity) AS Total_quantity,products.Category, sales.User_id FROM sold_products JOIN products ON sold_products.Prod_code = products.Prod_code JOIN sales ON sold_products.Sal_ID = sales.Sal_ID JOIN users ON sales.User_id = users.User_id WHERE sales.User_id = ? AND sales.Sal_date >= CURRENT_DATE() - INTERVAL 6 DAY AND sales.Sal_date < CURRENT_DATE() + INTERVAL 1 DAY GROUP BY DATE_FORMAT(sales.Sal_date, '%d-%m-%Y'),products.Category,sales.User_id ORDER BY MIN(sales.Sal_date)", [user_id]);
    console.log(Sold_Products_Statistics);
    return Sold_Products_Statistics;
}
//Sales statistics in analytics page and sold products page
export async function get_Sold_Products_Statistics(user_id) {
    const [Sold_Products_Statistics] = await pool.query(

        `SELECT 
        DATE_FORMAT(sales.Sal_date, '%d-%m-%Y') AS Sal_date,
        SUM(sold_products.Quantity) AS Total_quantity,
        products.Category,
        sales.User_id,
        category.Cat_name
    FROM sold_products
    JOIN products 
        ON sold_products.Prod_code = products.Prod_code
    JOIN sales 
        ON sold_products.Sal_ID = sales.Sal_ID
    JOIN category
        ON products.Category = category.Cat_ID 
    WHERE sales.User_id = ?
    GROUP BY 
        DATE_FORMAT(sales.Sal_date, '%d-%m-%Y'),
        products.Category,
        sales.User_id
    ORDER BY MIN(sales.Sal_date) ASC`,
        [user_id]
    );
    return Sold_Products_Statistics;
}
export async function get_Sold_Products_Statistics_Date_based(user_id, from, to) {
    const [Sold_Products_Statistics] = await pool.query(
        `
        SELECT 
            sp.Sal_ID,
            DATE_FORMAT(DATE(s.Sal_date), '%d-%m-%Y') AS sale_date,
            sp.Prod_code,
            p.Prod_name,
            SUM(sp.Quantity) AS Quantity,
            p.Category,
            c.Cat_name,
            s.User_id

        FROM sold_products sp

        JOIN sales s
            ON sp.Sal_ID = s.Sal_ID

        JOIN products p
            ON sp.Prod_code = p.Prod_code

        JOIN category c
            ON p.Category = c.Cat_ID

        WHERE s.User_id = ?
          AND s.Sal_date >= DATE(?)
          AND s.Sal_date < DATE(?) + INTERVAL 1 DAY

        GROUP BY
            DATE_FORMAT(DATE(s.Sal_date), '%d-%m-%Y'),
            sp.Prod_code,
            p.Prod_name,
            p.Category,
            c.Cat_name,
            s.User_id,
            sp.Sal_ID

        ORDER BY
            MIN(s.Sal_date) ASC
        `,
        [user_id, String(from), String(to)]
    );
    return Sold_Products_Statistics;
}

export async function getMost_Sold_Categories(user_id) {
    const [most_sold_categories] = await pool.query(
        "SELECT Cat_name, SUM(Quantity) AS Tot_Count FROM sold_products_view WHERE User_id=? GROUP BY Cat_name", [user_id]);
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
            "INSERT INTO users_products (User_id,Prod_code, Quantity, Category) VALUES (?,?,?,?)",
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

export async function add_existing_product(prod_code, quantity, category, user_id) {
    const [new_existing_product] = await pool.query(
        'INSERT INTO users_products (User_id, Prod_code, Quantity, Category) VALUES (?,?,?,?)',
        [user_id, prod_code, quantity, category]
    )
    return true;
}

export async function getSpecificProductFrom_my_table(prod_code, user) {
    const [product] = await pool.query(
        'SELECT * FROM All_products_view WHERE Prod_code=? AND user_id=?', [prod_code, user]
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
        'UPDATE users_products SET Quantity=? WHERE prod_code=? AND user_id=?', [quantity, prod_code, user]
    )
    return true;
}
export async function updateProductDetails(custom_name, quantity, prod_code) {
    const [updatedProduct] = await pool.query(
        `UPDATE users_products SET  Custom_name=?, quantity=? WHERE Prod_code=?`, [custom_name, quantity, prod_code]
    )
    return true;
}
//Supplies & Supplied products
export async function addSupply(user, sup_date) {
    await pool.query(
        `INSERT INTO supplies (User_id, Sup_date) VALUES (?,?)`, [user, sup_date]
    )
    return true;
}
export async function addSuppliedProduct(user, prod_code, Sup_id, quantity) {
    await pool.query(
        `INSERT INTO supplied_products VALUES (?,?,?,?)`, [user, prod_code, Sup_id, quantity]
    )
    return true;

}
export async function getLastSup_id() {
    const [last_sup_id] = await pool.query(
        `SELECT MAX(Sup_id) AS sup_id FROM supplies`
    )
    return last_sup_id[0].sup_id;
}
//Delete product
export async function deleteSpecificProduct(user, prod_code) {
    await pool.query(
        `DELETE FROM users_products WHERE user_id=? AND prod_code=?`, [user, prod_code]
    )
    return true;
}
//Sale & Sold products
export async function addPurchase(user, sal_date) {
    await pool.query(
        `INSERT INTO sales (User_id, Sal_date) VALUES (?,?)`, [user, sal_date]
    )
    return true;
}
export async function addSoldProduct(user, prod_code, Sal_id, quantity) {
    await pool.query(
        `INSERT INTO sold_products VALUES (?,?,?,?)`, [user, prod_code, Sal_id, quantity]
    )
    return true;

}
export async function getLastSal_id() {
    const [last_sal_id] = await pool.query(
        `SELECT MAX(Sal_id) AS sal_id FROM sales`
    )
    return last_sal_id[0].sal_id;
}
//Analytics Page- Info Cards
export async function getTodaySalesData(user, today_date) {
    const [today_sales_data] = await pool.query(
        `SELECT COUNT(sales.Sal_id)AS Transactions, SUM(sold_products.Quantity)AS Total_Sales 
        FROM sales,sold_products WHERE sales.Sal_id=sold_products.Sal_id AND sold_products.User_id=?
         AND sales.Sal_date=DATE(?)`, [user, today_date]
    )
    return today_sales_data[0];
}
// analytics page- Consumption Activity
export async function getTotalProducts_number(user) {
    const [total_products] = await pool.query(
        `SELECT COUNT(All_products_view.Prod_code)AS Total_products_number 
  
        FROM All_products_view WHERE All_products_view.user_id=?
`, [user]
    )
    return total_products[0];
}
//get the products that have at least one sale during this period
export async function getSoldProducts_in_specificPeriod(user, days) {
    const [Sold_products_number] = await pool.query(
        `
SELECT
    sp.Prod_code
FROM sold_products sp
JOIN sales s ON s.Sal_ID = sp.Sal_ID
WHERE s.User_id = ?
  AND s.Sal_date >= CURRENT_DATE() - INTERVAL ? DAY
  AND s.Sal_date < CURRENT_DATE() + INTERVAL 1 DAY
  AND sp.Quantity > 0
GROUP BY sp.Prod_code



`, [user, days - 1]
    )
    return Sold_products_number;
}
// ANALYTICS sales Growth metric calculation 
// get the sold products total number before the period
export async function getPreviusSoldUnits(period, user_id) {
    const [prevSold_units] = await pool.query(
        `SELECT SUM(sold_products.Quantity) AS Prev_Sold_units 
        FROM sold_products,sales 
        WHERE sold_products.Sal_id= sales.Sal_id
         AND (sales.Sal_date < CURRENT_DATE()- INTERVAL ? DAY)
          AND sold_products.Quantity>0 
          AND sold_products.USer_id = ?
`, [period, user_id]
    )
    return prevSold_units[0]
}
//get the sold producst total number in this period
export async function getCurrentSoldUnits(period, user_id) {
    const [currentSold_units] = await pool.query(
        `SELECT SUM(sold_products.Quantity) AS Current_Sold_units 
        FROM sold_products,sales 
        WHERE sold_products.Sal_id= sales.Sal_id
         AND (sales.Sal_date>=CURRENT_DATE()-INTERVAL ? DAY 
         AND sales.Sal_date < CURRENT_DATE()+ INTERVAL 1 DAY)
          AND sold_products.Quantity>0
           AND sold_products.USer_id = ?    

`, [period - 1, user_id]
    )
    return currentSold_units[0]
}

//get most sold products in this period top10
export async function getTop10Products(period, user) {
    const [top10Products] = await pool.query(
        `SELECT
    sold_products.Prod_code,
    products.Prod_name,
    SUM(sold_products.Quantity) AS sold_units, 
    ROUND(SUM(sold_products.Quantity) / ?, 2) AS Consumption_Rate
  
FROM sold_products
INNER JOIN sales
    ON sold_products.Sal_id = sales.Sal_id
INNER JOIN products
    ON sold_products.Prod_code = products.Prod_code
WHERE
    sales.Sal_date >= CURRENT_DATE() - INTERVAL ? DAY
    AND sales.Sal_date < CURRENT_DATE() + INTERVAL 1 DAY
    AND sold_products.Quantity > 0
    AND sold_products.User_id = ?
GROUP BY
    sold_products.Prod_code,
    products.Prod_name
ORDER BY
    sold_units DESC
LIMIT 10
`, [period, period - 1, user]
    )
    return top10Products
}
//get most supplied 10 products within this period
export async function getTop10SuppliedProducts(period, user) {
    const [top10SuppliedProducts] = await pool.query(
        `       SELECT
    supplied_products.Prod_code,
    products.Prod_name,
    SUM(supplied_products.Quantity) AS supplied_units, 
         
    ROUND(SUM(supplied_products.Quantity) / ?, 2) AS Supplyment_Rate
  
FROM supplied_products
INNER JOIN supplies
    ON supplied_products.Sup_id = supplies.Sup_id
INNER JOIN products
    ON supplied_products.Prod_code = products.Prod_code
WHERE
    supplies.Sup_date >= CURRENT_DATE() - INTERVAL ? DAY
    AND supplies.Sup_date < CURRENT_DATE() + INTERVAL 1 DAY
         
    AND supplied_products.Quantity > 0
    AND supplied_products.User_id = ?
GROUP BY
    supplied_products.Prod_code,
    products.Prod_name
ORDER BY
    supplied_units DESC
LIMIT 10

`, [period, period - 1, user]
    )
    return top10SuppliedProducts
}
//get supplied_units vs sold_units
export async function getSuppliesVSsales(user) {
    const [suppliesVSsales] = await pool.query(
        `      SELECT
    s.year,
    s.month,
    s.month_name,
    s.supplied_units,

    (
        SELECT COALESCE(SUM(sp2.Quantity), 0)
        FROM sales sa
        JOIN sold_products sp2
            ON sa.Sal_id = sp2.Sal_id
        WHERE YEAR(sa.Sal_date) = s.year
          AND MONTH(sa.Sal_date) = s.month
          AND sa.User_id = ?
    ) AS consumed_units

FROM (
    SELECT
        YEAR(sup.Sup_date) AS year,
        MONTH(sup.Sup_date) AS month,
        MONTHNAME(sup.Sup_date) AS month_name,
        SUM(sp.Quantity) AS supplied_units
    FROM supplies sup
    JOIN supplied_products sp
        ON sup.Sup_id = sp.Sup_id
    WHERE sup.User_id = ?
    GROUP BY
        YEAR(sup.Sup_date),
        MONTH(sup.Sup_date),
        MONTHNAME(sup.Sup_date)
) s

ORDER BY s.year, s.month


`, [user, user]
    )
    return suppliesVSsales
}

