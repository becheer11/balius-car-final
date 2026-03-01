<?php
require 'config/db.php';
try {
    $stmt = $pdo->query("SELECT email FROM admins");
    $admins = $stmt->fetchAll();
    echo "Found " . count($admins) . " admins.\n";
    foreach ($admins as $a) {
        $email = $a['email'];
        $passHash = $pdo->query("SELECT password FROM admins WHERE email = '$email'")->fetchColumn();
        echo "Admin: $email (Hash: $passHash)\n";
        echo "Verify 'admin123': " . (password_verify('admin123', $passHash) ? 'OK' : 'FAIL') . "\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
