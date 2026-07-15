<?php
// Database connection parameters for XAMPP
$servername = "localhost";
$username = "root";       // Default XAMPP username
$password = "";           // Default XAMPP password is empty
$dbname = "catering_db";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get form data and sanitize inputs
$customer_name = isset($_POST['customer_name']) ? mysqli_real_escape_string($conn, $_POST['customer_name']) : '';
$customer_email = isset($_POST['customer_email']) ? mysqli_real_escape_string($conn, $_POST['customer_email']) : '';
$customer_phone = isset($_POST['customer_phone']) ? mysqli_real_escape_string($conn, $_POST['customer_phone']) : '';
$event_date = isset($_POST['event_date']) ? mysqli_real_escape_string($conn, $_POST['event_date']) : '';
$total_cost = isset($_POST['total_cost']) ? mysqli_real_escape_string($conn, $_POST['total_cost']) : '0';
$order_date = date("Y-m-d"); // Current date for order_date

// Initialize arrays to store selected items
$menu_items = array();
$bulk_items = array();
$ingredients = array();

// Process menu items
$menu_item_ids = [
    'paneer', 'dal', 'palak_paneer', 'veg_kofta', 'chicken', 'mutton', 
    'fish', 'jeera_rice', 'naan', 'gulab_jamun', 'rasgulla'
];

foreach ($menu_item_ids as $item) {
    // Check if checkbox is checked (HTML form sends 'on' for checked boxes)
    if (isset($_POST[$item])) {
        $qty = isset($_POST[$item . '_qty']) ? intval($_POST[$item . '_qty']) : 0;
        if ($qty > 0) {
            $menu_items[$item] = $qty;
        }
    }
}

// Process bulk items
$bulk_item_ids = [
    'bulk_chicken_biryani', 'bulk_mutton_biryani', 'bulk_veg_biryani',
    'bulk_hyderabadi_biryani', 'bulk_chicken_dum_biryani'
];

foreach ($bulk_item_ids as $item) {
    if (isset($_POST[$item])) {
        $qty = isset($_POST[$item . '_qty']) ? intval($_POST[$item . '_qty']) : 0;
        if ($qty > 0) {
            $bulk_items[$item] = $qty;
        }
    }
}

// Process ingredients
$ingredient_ids = ['rice', 'oil', 'flour', 'sugar', 'paneer_raw'];

foreach ($ingredient_ids as $item) {
    if (isset($_POST[$item])) {
        $qty = isset($_POST[$item . '_qty']) ? intval($_POST[$item . '_qty']) : 0;
        if ($qty > 0) {
            $ingredients[$item] = $qty;
        }
    }
}

// Calculate bulk order discount if applicable
$bulk_quantity = isset($_POST['bulk_quantity']) ? intval($_POST['bulk_quantity']) : 0;
$bulk_total = 0;
$discount_rate = 0;
$discount_amount = 0;

foreach ($bulk_items as $item => $qty) {
    $price = 0;
    switch ($item) {
        case 'bulk_chicken_biryani': $price = 200; break;
        case 'bulk_mutton_biryani': $price = 250; break;
        case 'bulk_veg_biryani': $price = 180; break;
        case 'bulk_hyderabadi_biryani': $price = 220; break;
        case 'bulk_chicken_dum_biryani': $price = 240; break;
    }
    $bulk_total += $price * $qty;
}

// Apply discount based on bulk total
if ($bulk_total >= 5000) {
    $discount_rate = 10;
} elseif ($bulk_total >= 2000) {
    $discount_rate = 5;
}

$discount_amount = ($bulk_total * $discount_rate) / 100;

// Prepare JSON data for storing menu items, bulk items, and ingredients
$menu_items_json = json_encode($menu_items);
$bulk_items_json = json_encode($bulk_items);
$ingredients_json = json_encode($ingredients);

// Create the table if it doesn't exist
$create_table_sql = "CREATE TABLE IF NOT EXISTS catering_orders (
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

if ($conn->query($create_table_sql) !== TRUE) {
    echo "Error creating table: " . $conn->error;
    exit;
}

// Insert order data into the database
$sql = "INSERT INTO catering_orders (
            customer_name, 
            customer_email, 
            customer_phone, 
            event_date, 
            order_date, 
            menu_items, 
            bulk_items,
            ingredients,
            bulk_total,
            discount_rate,
            discount_amount,
            total_cost
        ) VALUES (
            '$customer_name', 
            '$customer_email', 
            '$customer_phone', 
            '$event_date', 
            '$order_date', 
            '$menu_items_json', 
            '$bulk_items_json',
            '$ingredients_json',
            $bulk_total,
            $discount_rate,
            $discount_amount,
            $total_cost
        )";

if ($conn->query($sql) === TRUE) {
    $order_id = $conn->insert_id;
    // Redirect to a success page with the order ID
    header("Location: order_success.php?order_id=$order_id");
    exit();
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>