-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS catering_db;

-- Use the database
USE catering_db;

-- Create the catering_orders table
CREATE TABLE IF NOT EXISTS catering_orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    event_date DATE NOT NULL,
    order_date DATE NOT NULL,
    menu_items JSON,
    bulk_items JSON,
    ingredients JSON,
    bulk_total DECIMAL(10, 2),
    discount_rate INT,
    discount_amount DECIMAL(10, 2),
    total_cost DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optionally, create indexes for faster queries
CREATE INDEX idx_order_date ON catering_orders(order_date);
CREATE INDEX idx_event_date ON catering_orders(event_date);
CREATE INDEX idx_customer_email ON catering_orders(customer_email);