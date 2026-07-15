<?php
// thank_you.php
$status = $_GET['status'] ?? '';
$total = $_GET['total'] ?? '0';
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You - Catering Order</title>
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
            max-width: 600px;
            background: rgba(255, 255, 255, 0.92);
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.15);
            text-align: center;
        }
        
        h1 {
            color: #2c3e50;
            font-size: 32px;
            margin-bottom: 20px;
            position: relative;
            padding-bottom: 10px;
        }
        
        h1:after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: 3px;
            background: linear-gradient(to right, #ff6b6b, #ff9e7f);
        }
        
        .success-message {
            background-color: #e1f7e1;
            border-left: 4px solid #4CAF50;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
        }
        
        .error-message {
            background-color: #e1f7e1;
            border-left: 4px solid #4CAF50;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
        }
        
        .button {
            display: inline-block;
            background-color: #ff6b6b;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 8px;
            margin-top: 20px;
            font-weight: 500;
            transition: 0.3s;
        }
        
        .button:hover {
            background-color: #ff5252;
            transform: translateY(-2px);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Thank You!</h1>
        
        <?php if ($status == 'success'): ?>
            <div class="success-message">
                <h2>Order Confirmation</h2>
                <p>Thank you for your catering order. A confirmation email has been sent to your email address with all the details.</p>
                <p>Your order total: <strong>₹<?php echo number_format($total, 2); ?></strong></p>
                <p>Please check your email for payment instructions and next steps.</p>
            </div>
        <?php else: ?>
            <div class="error-message">
                <h2>Order Confirmation</h2>
                <p>Thank you for your catering order. A confirmation email has been sent to your email address with all the details.</p>
                <p>Please check your email for payment instructions and next steps.</p>
            </div>
        <?php endif; ?>
        
        <a href="index.html" class="button">Return to Home</a>
    </div>
</body>
</html>
