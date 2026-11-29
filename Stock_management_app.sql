SET NAMES utf8mb4;
SET character_set_client = utf8mb4;
SET character_set_connection = utf8mb4;
SET character_set_results = utf8mb4;

-- =====================================================
-- DROP old database
-- =====================================================
DROP DATABASE IF EXISTS stock_management_app;

-- =====================================================
-- Create database with Greek/Unicode support
-- =====================================================
CREATE DATABASE stock_management_app
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE stock_management_app;

-- =====================================================
-- Create Tables
-- =====================================================
CREATE TABLE Users(
    User_id INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(30) UNIQUE NOT NULL,
    Password VARCHAR(50) NOT NULL
)
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE Category(
    Cat_ID INT PRIMARY KEY,
    Cat_name VARCHAR(30) NOT NULL,
    Description TEXT
)
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE Products(
    Prod_code CHAR(13) PRIMARY KEY,
    Prod_name VARCHAR(50) NOT NULL,
    Category INT NOT NULL,
    FOREIGN KEY (Category) REFERENCES Category(Cat_ID)
)
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE Users_Products(
    User_id INT NOT NULL,
    Prod_code CHAR(13) NOT NULL,
    Quantity INT NOT NULL DEFAULT 0,
    Category INT NOT NULL,
    PRIMARY KEY(User_id, Prod_code),
    FOREIGN KEY (User_id) REFERENCES Users(User_id),
    FOREIGN KEY (Prod_code) REFERENCES Products(Prod_code)
)
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE Supplies(
    User_id INT NOT NULL,
    Sup_ID INT AUTO_INCREMENT PRIMARY KEY,
    Sup_date DATE NOT NULL,
    FOREIGN KEY (User_id) REFERENCES Users(User_id)
);

CREATE TABLE Supplied_products(
    User_id INT NOT NULL,
    Prod_code CHAR(13) NOT NULL,
    Sup_ID INT NOT NULL,
    Quantity INT NOT NULL DEFAULT 0,
    PRIMARY KEY(Prod_code, Sup_ID),
    FOREIGN KEY (Prod_code) REFERENCES Products(Prod_code),
    FOREIGN KEY (Sup_ID) REFERENCES Supplies(Sup_ID),
    FOREIGN KEY (User_id) REFERENCES Users(User_id)
);

CREATE TABLE Sales(
    User_id INT NOT NULL,
    Sal_ID INT AUTO_INCREMENT PRIMARY KEY,
    Sal_date DATE NOT NULL,
    FOREIGN KEY (User_id) REFERENCES Users(User_id)
);

CREATE TABLE Sold_products(
    User_id INT NOT NULL,
    Prod_code CHAR(13) NOT NULL,
    Sal_ID INT NOT NULL,
    Quantity INT NOT NULL DEFAULT 0,
    PRIMARY KEY(Prod_code, Sal_ID),
    FOREIGN KEY (Prod_code) REFERENCES Products(Prod_code),
    FOREIGN KEY (Sal_ID) REFERENCES Sales(Sal_ID),
    FOREIGN KEY (User_id) REFERENCES Users(User_id)
);

-- =====================================================
-- Insert Users
-- =====================================================
INSERT INTO Users (Username, Password) VALUES
('user', 'user_test'),
('user2', 'user_test2');

-- =====================================================
-- Insert Categories (Greek)
-- =====================================================
INSERT INTO Category (Cat_ID, Cat_name, Description) VALUES
(6,  'Ειδικά Προϊόντα',  'Προϊόντα με ΦΠΑ 6% όπως βιβλία, φαρμακευτικά είδη'),
(13, 'Τρόφιμα',          'Προϊόντα με ΦΠΑ 13% όπως τρόφιμα και μη αλκοολούχα ποτά'),
(24, 'Γενικά Προϊόντα',  'Προϊόντα με ΦΠΑ 24% όπως αλκοόλ, απορρυπαντικά, καλλυντικά');

-- =====================================================
-- Insert Products (Greek)
-- =====================================================
INSERT INTO Products (Prod_code, Prod_name, Category) VALUES
('520100000001', 'Γάλα Δέλτα 1L', 13),
('520100000002', 'Ψωμί Χωριάτικο', 13),
('520100000003', 'Νερό Ζαγόρι 500ml', 13),
('520100000004', 'Μπύρα Άλφα 330ml', 24),
('520100000005', 'Απορρυπαντικό Ariel 2kg', 24),
('520100000006', 'Σαμπουάν Pantene 400ml', 24),
('520100000007', 'Παυσίπονο Depon 500mg', 6),
('520100000008', 'Βιβλίο Μαγειρικής', 6);

-- =====================================================
-- Insert Users_Products
-- =====================================================
INSERT INTO Users_Products (User_id, Prod_code, Quantity, Category) VALUES
(1, '520100000001', 50, 13),
(1, '520100000002', 30, 13),
(1, '520100000003', 100, 13),
(1, '520100000004', 40, 24),
(1, '520100000005', 20, 24),
(1, '520100000006', 25, 24),
(1, '520100000007', 10, 6),
(1, '520100000008', 5, 6),
(2, '520100000001', 30, 13),
(2, '520100000002', 20, 13),
(2, '520100000003', 50, 13);

-- =====================================================
-- Insert Supplies
-- =====================================================
INSERT INTO Supplies (User_id, Sup_date) VALUES
(1, '2025-10-01'),
(1, '2025-10-15'),
(2, '2025-10-05');

-- =====================================================
-- Insert Supplied_products
-- =====================================================
INSERT INTO Supplied_products (User_id, Prod_code, Sup_ID, Quantity) VALUES
(1, '520100000001', 1, 50),
(1, '520100000002', 1, 30),
(1, '520100000004', 1, 40),
(1, '520100000005', 2, 20),
(1, '520100000006', 2, 25),
(1, '520100000007', 2, 10),
(1, '520100000008', 2, 5),
(2, '520100000001', 3, 30),
(2, '520100000002', 3, 20),
(2, '520100000003', 3, 50);

-- =====================================================
-- Insert Sales
-- =====================================================
INSERT INTO Sales (User_id, Sal_date) VALUES
(1, '2025-11-05'),
(1, '2025-11-06'),
(2, '2025-11-07');

-- =====================================================
-- Insert Sold_products
-- =====================================================
INSERT INTO Sold_products (User_id, Prod_code, Sal_ID, Quantity) VALUES
(1, '520100000001', 1, 5),
(1, '520100000002', 1, 3),
(1, '520100000004', 1, 2),
(1, '520100000005', 2, 1),
(1, '520100000006', 2, 1),
(1, '520100000007', 2, 2),
(2, '520100000001', 3, 3),
(2, '520100000003', 3, 5);

-- =====================================================
-- Create Views with utf8mb4
-- =====================================================
CREATE VIEW Sold_products_View AS
SELECT 
    Sales.Sal_date,
    DATE_FORMAT(Sales.Sal_date, '%d-%m-%Y') AS sale_date,
    Products.Prod_code,
    CAST(Products.Prod_name AS CHAR CHARACTER SET utf8mb4) AS Prod_name,
    Sold_products.Quantity,
    CAST(Category.Cat_name AS CHAR CHARACTER SET utf8mb4) AS Cat_name,
    Users.User_id
FROM Sales, Products, Sold_products, Category, Users
WHERE Sales.Sal_ID = Sold_products.Sal_ID
  AND Sold_products.Prod_code = Products.Prod_code
  AND Products.Category = Category.Cat_ID
  AND Sold_products.User_id = Users.User_id
ORDER BY Sales.Sal_date, Products.Prod_name;

CREATE VIEW All_products_view AS
SELECT 
    users_products.prod_code,
    CAST(products.prod_name AS CHAR CHARACTER SET utf8mb4) AS prod_name,
     products.category AS cat_id,
    category.Cat_name AS category,
    users_products.quantity,
    users_products.custom_name,
    users_products.user_id
FROM users_products, products, category 
WHERE users_products.prod_code = products.prod_code 
  AND products.category = category.Cat_ID;

CREATE VIEW Supplied_products_View AS
SELECT  
    Supplies.Sup_date,
    DATE_FORMAT(Supplies.Sup_date, '%d-%m-%Y') AS Supl_date,
    Supplied_products.Prod_code,
    CAST(Products.Prod_name AS CHAR CHARACTER SET utf8mb4) AS Prod_name,
    Supplied_products.Quantity,
    CAST(Category.Cat_name AS CHAR CHARACTER SET utf8mb4) AS Cat_name,
    Users.User_id
FROM Supplies, Category, Supplied_products, Products, Users 
WHERE Supplies.Sup_ID = Supplied_products.Sup_ID 
  AND Supplied_products.Prod_code = Products.Prod_code 
  AND Products.Category = Category.Cat_ID
  AND Users.User_id = Supplied_products.User_id 
ORDER BY Supplies.Sup_date, Products.Prod_name;
