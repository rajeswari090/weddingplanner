<?php
// Database connection parameters for XAMPP
$servername = "localhost";
$username = "root";   // Default XAMPP username
$password = "";       // Default XAMPP password is empty

// Create connection to MySQL without selecting a database
$conn = new mysqli($servername, $username, $password);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Create the database if it doesn't exist
$sql = "CREATE DATABASE IF NOT EXISTS catering_db";
if ($conn->query($sql) === TRUE) {
    echo "Database created successfully or already exists<br>";
} else {
    echo "Error creating database: " . $conn->error . "<br>";
}

// Select the database
$conn->select_db("catering_db");

// Create the catering_orders table if it doesn't exist
$sql = "CREATE TABLE IF NOT EXISTS catering_orders (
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
)";

if ($conn->query($sql) === TRUE) {
    echo "Table catering_orders created successfully or already exists<br>";
} else {
    echo "Error creating table: " . $conn->error . "<br>";
}

// Create indexes for better performance
$conn->query("CREATE INDEX IF NOT EXISTS idx_order_date ON catering_orders(order_date)");
$conn->query("CREATE INDEX IF NOT EXISTS idx_event_date ON catering_orders(event_date)");
$conn->query("CREATE INDEX IF NOT EXISTS idx_customer_email ON catering_orders(customer_email)");

echo "Setup completed successfully!<br>";
echo "<a href='catering_cost.html'>Go to Catering Cost Estimator</a>";

$conn->close();
?>