<?php
// Database connection parameters
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "catering_system";

// Create connection
$conn = new mysqli($servername, $username, $password);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

echo "<h2>Database Structure Fixer</h2>";

// Check if database exists, if not create it
$result = $conn->query("SHOW DATABASES LIKE 'catering_system'");
if ($result->num_rows == 0) {
    $sql = "CREATE DATABASE catering_system";
    if ($conn->query($sql) === TRUE) {
        echo "Database created successfully<br>";
    } else {
        echo "Error creating database: " . $conn->error . "<br>";
    }
}

// Select the database
$conn->select_db("catering_system");

// Check if table exists
$result = $conn->query("SHOW TABLES LIKE 'catering_orders'");
if ($result->num_rows > 0) {
    echo "Table catering_orders exists. Checking for required columns...<br>";
    
    // Check if the required columns exist
    $result = $conn->query("DESCRIBE catering_orders");
    $columns = [];
    while($row = $result->fetch_assoc()) {
        $columns[] = $row["Field"];
    }
    
    // Add missing columns if needed
    if (!in_array('selected_items', $columns)) {
        echo "Adding missing column 'selected_items'<br>";
        $sql = "ALTER TABLE catering_orders ADD COLUMN selected_items TEXT AFTER event_date";
        if ($conn->query($sql) === TRUE) {
            echo "Column 'selected_items' added successfully<br>";
        } else {
            echo "Error adding column: " . $conn->error . "<br>";
        }
    } else {
        echo "Column 'selected_items' already exists<br>";
    }
    
    // Check for other required columns and add if missing
    $required_columns = [
        'bulk_quantity' => 'INT(11)',
        'bulk_item' => 'VARCHAR(100)',
        'bulk_cost' => 'DECIMAL(10,2)',
        'discount_percentage' => 'DECIMAL(5,2)',
        'discount_amount' => 'DECIMAL(10,2)',
        'discounted_bulk_cost' => 'DECIMAL(10,2)',
        'selected_ingredients' => 'TEXT'
    ];
    
    foreach ($required_columns as $column => $type) {
        if (!in_array($column, $columns)) {
            echo "Adding missing column '$column'<br>";
            $sql = "ALTER TABLE catering_orders ADD COLUMN $column $type";
            if ($conn->query($sql) === TRUE) {
                echo "Column '$column' added successfully<br>";
            } else {
                echo "Error adding column: " . $conn->error . "<br>";
            }
        } else {
            echo "Column '$column' already exists<br>";
        }
    }
} else {
    echo "Table catering_orders does not exist. Creating new table...<br>";
    
    // Create the table with all required columns
    $sql = "CREATE TABLE catering_orders (
        id INT(11) AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(100) NOT NULL,
        customer_email VARCHAR(100) NOT NULL,
        customer_phone VARCHAR(20) NOT NULL,
        event_date DATE NOT NULL,
        selected_items TEXT,
        bulk_quantity INT(11),
        bulk_item VARCHAR(100),
        bulk_cost DECIMAL(10,2),
        discount_percentage DECIMAL(5,2),
        discount_amount DECIMAL(10,2),
        discounted_bulk_cost DECIMAL(10,2),
        selected_ingredients TEXT,
        total_cost DECIMAL(10,2) NOT NULL,
        order_date DATETIME NOT NULL,
        status VARCHAR(20) DEFAULT 'pending'
    )";

    if ($conn->query($sql) === TRUE) {
        echo "Table catering_orders created successfully with all required columns<br>";
    } else {
        echo "Error creating table: " . $conn->error . "<br>";
    }
}

// Display table structure for verification
echo "<h3>Updated Table Structure:</h3>";
$result = $conn->query("DESCRIBE catering_orders");
if ($result->num_rows > 0) {
    echo "<table border='1'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Extra</th></tr>";
    while($row = $result->fetch_assoc()) {
        echo "<tr>";
        echo "<td>".$row["Field"]."</td>";
        echo "<td>".$row["Type"]."</td>";
        echo "<td>".$row["Null"]."</td>";
        echo "<td>".$row["Key"]."</td>";
        echo "<td>".$row["Default"]."</td>";
        echo "<td>".$row["Extra"]."</td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "No columns found";
}

$conn->close();

echo "<p>Setup completed. <a href='catering_cost.html'>Go to Catering Cost Estimator</a></p>";
?>