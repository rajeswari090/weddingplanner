<?php
// Database connection parameters
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "catering_system";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

echo "<h2>Adding Missing Order Date Column</h2>";

// Check if order_date column exists
$result = $conn->query("DESCRIBE catering_orders");
$columns = [];
while($row = $result->fetch_assoc()) {
    $columns[] = $row["Field"];
}

// Add the order_date column if it doesn't exist
if (!in_array('order_date', $columns)) {
    echo "Adding missing column 'order_date'<br>";
    $sql = "ALTER TABLE catering_orders ADD COLUMN order_date DATETIME";
    if ($conn->query($sql) === TRUE) {
        echo "Column 'order_date' added successfully<br>";
    } else {
        echo "Error adding column: " . $conn->error . "<br>";
    }
} else {
    echo "Column 'order_date' already exists<br>";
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