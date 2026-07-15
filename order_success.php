<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Poppins', sans-serif;
            background: url('https://img.freepik.com/premium-photo/cutlery-fork-knife-spoon-empty-plate-colored-background-ai-generated_1031849-1031.jpg') no-repeat center center fixed;
            background-size: cover;
            margin: 0;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            color: #333;
        }
        
        .container {
            width: 90%;
            max-width: 700px;
            background: rgba(255, 255, 255, 0.92);
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.15);
            text-align: center;
        }
        
        h2 {
            color: #2c3e50;
            font-size: 32px;
            margin-bottom: 20px;
            position: relative;
            padding-bottom: 10px;
        }
        
        h2:after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: 3px;
            background: linear-gradient(to right, #ff6b6b, #ff9e7f);
        }
        
        .order-details {
            background: #f9f9f9;
            padding: 20px;
            border-radius: 10px;
            margin: 30px 0;
            text-align: left;
        }
        
        .order-id {
            font-size: 22px;
            color: #ff6b6b;
            font-weight: 600;
            margin-bottom: 15px;
        }
        
        .detail-item {
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
        }
        
        .detail-label {
            font-weight: 600;
            color: #34495e;
        }
        
        .btn {
            background-color: #ff6b6b;
            color: white;
            padding: 12px 24px;
            border: none;
            cursor: pointer;
            font-size: 16px;
            border-radius: 8px;
            transition: 0.3s;
            font-weight: 500;
            margin-top: 20px;
            text-decoration: none;
            display: inline-block;
        }
        
        .btn:hover {
            background-color: #ff5252;
            transform: translateY(-2px);
            box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        }
        
        .success-icon {
            font-size: 60px;
            color: #4CAF50;
            margin-bottom: 20px;
        }
        
        .form-container {
            margin-top: 20px;
            text-align: left;
            background: #f9f9f9;
            padding: 20px;
            border-radius: 10px;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: #34495e;
        }
        
        .form-control {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-family: 'Poppins', sans-serif;
        }
        
        .text-danger {
            color: #e74c3c;
            font-size: 14px;
            margin-top: 5px;
        }
    </style>
</head>
<body>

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

// Get order ID from URL parameter
$order_id = isset($_GET['order_id']) ? intval($_GET['order_id']) : 0;

// Form submission check and error tracking
$errors = [];
$formSubmitted = false;
$updatedSuccessfully = false;

// If the form is submitted with updated customer information
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['update_order'])) {
    $formSubmitted = true;
    
    // Validate inputs
    $customer_name = trim($_POST['customer_name']);
    $customer_email = trim($_POST['customer_email']);
    $customer_phone = trim($_POST['customer_phone']);
    $event_date = $_POST['event_date'];
    
    // Validation
    if (empty($customer_name)) {
        $errors['customer_name'] = "Customer name is required";
    }
    
    if (empty($customer_email)) {
        $errors['customer_email'] = "Email address is required";
    } elseif (!filter_var($customer_email, FILTER_VALIDATE_EMAIL)) {
        $errors['customer_email'] = "Please enter a valid email address";
    }
    
    if (empty($customer_phone)) {
        $errors['customer_phone'] = "Phone number is required";
    }
    
    if (empty($event_date)) {
        $errors['event_date'] = "Event date is required";
    }
    
    // If no errors, update the order
    if (empty($errors) && $order_id > 0) {
        $update_sql = "UPDATE catering_orders SET 
                      customer_name = ?, 
                      customer_email = ?,
                      customer_phone = ?,
                      event_date = ?
                      WHERE order_id = ?";
                      
        $stmt = $conn->prepare($update_sql);
        $stmt->bind_param("ssssi", $customer_name, $customer_email, $customer_phone, $event_date, $order_id);
        
        if ($stmt->execute()) {
            $updatedSuccessfully = true;
        } else {
            $errors['general'] = "Failed to update order information: " . $conn->error;
        }
        
        $stmt->close();
    }
}

if ($order_id > 0) {
    // Fetch order details from database
    $sql = "SELECT * FROM catering_orders WHERE order_id = $order_id";
    $result = $conn->query($sql);
    
    if ($result && $result->num_rows > 0) {
        $order = $result->fetch_assoc();
        
        // Check if required fields are present or if form was just submitted successfully
        $isComplete = !empty($order['customer_name']) && 
                      !empty($order['customer_email']) && 
                      !empty($order['customer_phone']) && 
                      !empty($order['event_date']);
        
        if ($updatedSuccessfully || $isComplete) {
            // All required fields are present or just updated, display the confirmation
?>
    <div class="container">
        <div class="success-icon">✓</div>
        <h2>Order Confirmed!</h2>
        <?php if ($updatedSuccessfully): ?>
        <div style="background: #d4edda; color: #155724; padding: 10px; border-radius: 5px; margin-bottom: 20px;">
            Your information has been successfully updated.
        </div>
        <?php endif; ?>
        
        <p>Thank you for your order. We have received your catering request and will process it shortly.</p>
        
        <div class="order-details">
            <div class="order-id">Order #<?php echo $order_id; ?></div>
            
            <div class="detail-item">
                <span class="detail-label">Name:</span>
                <span><?php echo htmlspecialchars($order['customer_name']); ?></span>
            </div>
            
            <div class="detail-item">
                <span class="detail-label">Email:</span>
                <span><?php echo htmlspecialchars($order['customer_email']); ?></span>
            </div>
            
            <div class="detail-item">
                <span class="detail-label">Phone:</span>
                <span><?php echo htmlspecialchars($order['customer_phone']); ?></span>
            </div>
            
            <div class="detail-item">
                <span class="detail-label">Event Date:</span>
                <span><?php echo date('F j, Y', strtotime($order['event_date'])); ?></span>
            </div>
            
            <div class="detail-item">
                <span class="detail-label">Order Date:</span>
                <span><?php echo date('F j, Y', strtotime($order['order_date'])); ?></span>
            </div>
            
            <div class="detail-item">
                <span class="detail-label">Total Cost:</span>
                <span>₹<?php echo number_format($order['total_cost'], 2); ?></span>
            </div>
        </div>
        
        <p>A confirmation email has been sent to <?php echo htmlspecialchars($order['customer_email']); ?></p>
        <p>If you have any questions, please contact our customer service.</p>
        
        <a href="index.html" class="btn">Return to Home</a>
    </div>
<?php
        } else {
            // Missing required fields, show form to complete information
?>
    <div class="container">
        <h2>Complete Your Order Information</h2>
        <p>Please provide the missing information to complete your order:</p>
        
        <?php if (isset($errors['general'])): ?>
        <div style="background: #f8d7da; color: #721c24; padding: 10px; border-radius: 5px; margin-bottom: 20px;">
            <?php echo $errors['general']; ?>
        </div>
        <?php endif; ?>
        
        <div class="form-container">
            <form method="post" action="order_success.php?order_id=<?php echo $order_id; ?>">
                <div class="form-group">
                    <label for="customer_name">Your Name *</label>
                    <input type="text" id="customer_name" name="customer_name" class="form-control" 
                           value="<?php echo htmlspecialchars($formSubmitted ? $_POST['customer_name'] : ($order['customer_name'] ?? '')); ?>">
                    <?php if (isset($errors['customer_name'])): ?>
                        <div class="text-danger"><?php echo $errors['customer_name']; ?></div>
                    <?php endif; ?>
                </div>
                
                <div class="form-group">
                    <label for="customer_email">Email Address *</label>
                    <input type="email" id="customer_email" name="customer_email" class="form-control"
                           value="<?php echo htmlspecialchars($formSubmitted ? $_POST['customer_email'] : ($order['customer_email'] ?? '')); ?>">
                    <?php if (isset($errors['customer_email'])): ?>
                        <div class="text-danger"><?php echo $errors['customer_email']; ?></div>
                    <?php endif; ?>
                </div>
                
                <div class="form-group">
                    <label for="customer_phone">Phone Number *</label>
                    <input type="tel" id="customer_phone" name="customer_phone" class="form-control"
                           value="<?php echo htmlspecialchars($formSubmitted ? $_POST['customer_phone'] : ($order['customer_phone'] ?? '')); ?>">
                    <?php if (isset($errors['customer_phone'])): ?>
                        <div class="text-danger"><?php echo $errors['customer_phone']; ?></div>
                    <?php endif; ?>
                </div>
                
                <div class="form-group">
                    <label for="event_date">Event Date *</label>
                    <input type="date" id="event_date" name="event_date" class="form-control"
                           value="<?php echo htmlspecialchars($formSubmitted ? $_POST['event_date'] : ($order['event_date'] ?? '')); ?>">
                    <?php if (isset($errors['event_date'])): ?>
                        <div class="text-danger"><?php echo $errors['event_date']; ?></div>
                    <?php endif; ?>
                </div>
                
                <input type="hidden" name="update_order" value="1">
                <button type="submit" class="btn">Complete Order</button>
            </form>
        </div>
    </div>
<?php
        }
    } else {
        echo "<div class='container'><h2>Order Not Found</h2><p>Sorry, we couldn't find your order information.</p><a href='index.html' class='btn'>Return to Home</a></div>";
    }
} else {
    echo "<div class='container'><h2>Invalid Order</h2><p>Sorry, no valid order ID was provided.</p><a href='index.html' class='btn'>Return to Home</a></div>";
}

$conn->close();
?>

</body>
</html>