<?php
require_once __DIR__ . '/../config/jwt.php';

function auth(PDO $pdo): void {
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!preg_match('/Bearer\s+(.+)/i', $header, $m)) {
        json_response(['message' => 'Unauthorized'], 401);
    }
    try {
        jwt_decode_token($m[1]);
    } catch (Exception $e) {
        json_response(['message' => 'Invalid token'], 401);
    }
}
