<?php
class SettingsController {
    public function __construct(private PDO $pdo) {}

    public function index(): void {
        $stmt   = $this->pdo->query('SELECT `key`, value FROM settings');
        $rows   = $stmt->fetchAll();
        $result = [];
        foreach ($rows as $r) $result[$r['key']] = $r['value'];
        json_response($result);
    }

    public function update(): void {
        $body = json_decode(file_get_contents('php://input'), true);
        foreach (['business_hours_start', 'business_hours_end'] as $key) {
            if (isset($body[$key])) {
                $stmt = $this->pdo->prepare(
                    'INSERT INTO settings (`key`, value) VALUES (?,?) ON DUPLICATE KEY UPDATE value=?'
                );
                $stmt->execute([$key, $body[$key], $body[$key]]);
            }
        }
        json_response(['message' => 'Settings updated']);
    }
}
