<?php
// config.php - Database configuration
$host = 'localhost';
$dbname = 'wedding_planner';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}

// Create required tables if they don't exist
$sql = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    mobile VARCHAR(15) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    user_type ENUM('guest', 'personal', 'professional') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
$pdo->exec($sql);

$sql = "CREATE TABLE IF NOT EXISTS otp_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mobile VARCHAR(15) NOT NULL,
    otp VARCHAR(4) NOT NULL,
    purpose ENUM('login', 'register', 'reset') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    is_verified BOOLEAN DEFAULT 0
)";
$pdo->exec($sql);

// Helper functions
function generateOTP() {
    return str_pad(rand(0, 9999), 4, '0', STR_PAD_LEFT);
}

function sendSMS($mobile, $message) {
    // In a real application, you would integrate with an SMS gateway
    // For now, we're just logging the message
    error_log("SMS to $mobile: $message");
    return true;
}

// API endpoint: Send OTP
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'send_otp') {
    $mobile = $_POST['mobile'] ?? '';
    $purpose = $_POST['purpose'] ?? 'login'; // login, register, reset
    
    if (empty($mobile)) {
        echo json_encode(['status' => 'error', 'message' => 'Mobile number is required']);
        exit;
    }
    
    // Generate a new OTP
    $otp = generateOTP();
    $expiresAt = date('Y-m-d H:i:s', strtotime('+2 minutes'));
    
    // Remove any existing OTPs for this mobile and purpose
    $stmt = $pdo->prepare("DELETE FROM otp_codes WHERE mobile = ? AND purpose = ?");
    $stmt->execute([$mobile, $purpose]);
    
    // Save the new OTP
    $stmt = $pdo->prepare("INSERT INTO otp_codes (mobile, otp, purpose, expires_at) VALUES (?, ?, ?, ?)");
    $stmt->execute([$mobile, $otp, $purpose, $expiresAt]);
    
    // Send OTP via SMS
    $message = "Your OTP for RK Wedding Planner is: $otp. It expires in 2 minutes.";
    $sent = sendSMS($mobile, $message);
    
    if ($sent) {
        echo json_encode(['status' => 'success', 'message' => 'OTP sent successfully']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to send OTP']);
    }
    exit;
}

// API endpoint: Verify OTP
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'verify_otp') {
    $mobile = $_POST['mobile'] ?? '';
    $otp = $_POST['otp'] ?? '';
    $purpose = $_POST['purpose'] ?? 'login';
    
    if (empty($mobile) || empty($otp)) {
        echo json_encode(['status' => 'error', 'message' => 'Mobile number and OTP are required']);
        exit;
    }
    
    // Check if the OTP exists and is valid
    $stmt = $pdo->prepare("SELECT * FROM otp_codes 
                          WHERE mobile = ? 
                          AND otp = ? 
                          AND purpose = ? 
                          AND expires_at > NOW() 
                          AND is_verified = 0");
    $stmt->execute([$mobile, $otp, $purpose]);
    $otpRecord = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$otpRecord) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid or expired OTP']);
        exit;
    }
    
    // Mark the OTP as verified
    $stmt = $pdo->prepare("UPDATE otp_codes SET is_verified = 1 WHERE id = ?");
    $stmt->execute([$otpRecord['id']]);
    
    if ($purpose === 'register') {
        // For registration, user data should be saved separately
        // We'll handle that in the register_user endpoint
        echo json_encode(['status' => 'success', 'message' => 'OTP verified successfully']);
    } else if ($purpose === 'login') {
        // For login, retrieve user info
        $stmt = $pdo->prepare("SELECT id, full_name, user_type FROM users WHERE mobile = ?");
        $stmt->execute([$mobile]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user) {
            // Create a simple session
            session_start();
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['full_name'] = $user['full_name'];
            $_SESSION['user_type'] = $user['user_type'];
            
            echo json_encode([
                'status' => 'success',
                'message' => 'Login successful',
                'user' => [
                    'id' => $user['id'],
                    'full_name' => $user['full_name'],
                    'user_type' => $user['user_type']
                ]
            ]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'User not found']);
        }
    } else if ($purpose === 'reset') {
        // For password reset, we'll just confirm the OTP is valid
        echo json_encode(['status' => 'success', 'message' => 'OTP verified, proceed to reset password']);
    }
    exit;
}

// API endpoint: Register User
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'register_user') {
    $fullName = $_POST['full_name'] ?? '';
    $mobile = $_POST['mobile'] ?? '';
    $password = $_POST['password'] ?? '';
    $userType = $_POST['user_type'] ?? 'guest';
    $otp = $_POST['otp'] ?? '';
    
    if (empty($fullName) || empty($mobile) || empty($password) || empty($otp)) {
        echo json_encode(['status' => 'error', 'message' => 'All fields are required']);
        exit;
    }
    
    // First, verify that the OTP is valid
    $stmt = $pdo->prepare("SELECT * FROM otp_codes 
                          WHERE mobile = ? 
                          AND otp = ? 
                          AND purpose = 'register' 
                          AND expires_at > NOW()");
    $stmt->execute([$mobile, $otp]);
    $otpRecord = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$otpRecord) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid or expired OTP']);
        exit;
    }
    
    // Check if the user already exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE mobile = ?");
    $stmt->execute([$mobile]);
    if ($stmt->fetch()) {
        echo json_encode(['status' => 'error', 'message' => 'User with this mobile number already exists']);
        exit;
    }
    
    // Hash the password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    
    // Register the user
    $stmt = $pdo->prepare("INSERT INTO users (full_name, mobile, password, user_type) VALUES (?, ?, ?, ?)");
    $result = $stmt->execute([$fullName, $mobile, $hashedPassword, $userType]);
    
    if ($result) {
        // Mark the OTP as verified
        $stmt = $pdo->prepare("UPDATE otp_codes SET is_verified = 1 WHERE id = ?");
        $stmt->execute([$otpRecord['id']]);
        
        // Start session for the new user
        session_start();
        $_SESSION['user_id'] = $pdo->lastInsertId();
        $_SESSION['full_name'] = $fullName;
        $_SESSION['user_type'] = $userType;
        
        echo json_encode(['status' => 'success', 'message' => 'Registration successful']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Registration failed']);
    }
    exit;
}

// API endpoint: Reset Password
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'reset_password') {
    $mobile = $_POST['mobile'] ?? '';
    $otp = $_POST['otp'] ?? '';
    $newPassword = $_POST['new_password'] ?? '';
    
    if (empty($mobile) || empty($otp) || empty($newPassword)) {
        echo json_encode(['status' => 'error', 'message' => 'All fields are required']);
        exit;
    }
    
    // Verify OTP
    $stmt = $pdo->prepare("SELECT * FROM otp_codes 
                          WHERE mobile = ? 
                          AND otp = ? 
                          AND purpose = 'reset' 
                          AND expires_at > NOW()");
    $stmt->execute([$mobile, $otp]);
    $otpRecord = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$otpRecord) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid or expired OTP']);
        exit;
    }
    
    // Update password
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE mobile = ?");
    $result = $stmt->execute([$hashedPassword, $mobile]);
    
    if ($result) {
        // Mark the OTP as verified
        $stmt = $pdo->prepare("UPDATE otp_codes SET is_verified = 1 WHERE id = ?");
        $stmt->execute([$otpRecord['id']]);
        
        echo json_encode(['status' => 'success', 'message' => 'Password reset successful']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Password reset failed']);
    }
    exit;
}

// API endpoint: Login with password (Alternative to OTP login)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'login_password') {
    $mobile = $_POST['mobile'] ?? '';
    $password = $_POST['password'] ?? '';
    
    if (empty($mobile) || empty($password)) {
        echo json_encode(['status' => 'error', 'message' => 'Mobile number and password are required']);
        exit;
    }
    
    // Get user
    $stmt = $pdo->prepare("SELECT id, full_name, password, user_type FROM users WHERE mobile = ?");
    $stmt->execute([$mobile]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user || !password_verify($password, $user['password'])) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid credentials']);
        exit;
    }
    
    // Login successful
    session_start();
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['full_name'] = $user['full_name'];
    $_SESSION['user_type'] = $user['user_type'];
    
    echo json_encode([
        'status' => 'success',
        'message' => 'Login successful',
        'user' => [
            'id' => $user['id'],
            'full_name' => $user['full_name'],
            'user_type' => $user['user_type']
        ]
    ]);
    exit;
}
?>