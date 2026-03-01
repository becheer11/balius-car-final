<?php
require_once __DIR__ . '/../config/jwt.php';

class AdminController {
    public function __construct(private PDO $pdo) {}

    public function login(): void {
        $body  = json_decode(file_get_contents('php://input'), true);
        $email = trim($body['email'] ?? '');
        $pass  = $body['password'] ?? '';

        $stmt = $this->pdo->prepare('SELECT * FROM admins WHERE email = ?');
        $stmt->execute([$email]);
        $admin = $stmt->fetch();

        if (!$admin || !password_verify($pass, $admin['password'])) {
            json_response(['message' => 'Invalid credentials'], 401);
        }

        $token = jwt_encode_token([
            'sub'   => $admin['id'],
            'email' => $admin['email'],
            'iat'   => time(),
            'exp'   => time() + 86400 // 24 hours
        ]);

        json_response([
            'token' => $token,
            'admin' => ['id' => $admin['id'], 'email' => $admin['email']]
        ]);
    }
}
