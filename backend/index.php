<?php
require_once __DIR__ . '/vendor/autoload.php';
require_once 'config/cors.php';
require_once 'config/db.php';
require_once 'helpers/response.php';

$method = $_SERVER['REQUEST_METHOD'];
$path   = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Strip /api prefix if exists (for when served from /api sub-path)
$path = preg_replace('#^/api#', '', $path);
$path = '/' . trim($path, '/');

// Route: GET / (Health check/Welcome)
if ($method === 'GET' && $path === '/') {
    json_response(['message' => 'BALIUS API is running', 'version' => '1.0.0']);

// Route: GET /rdv/disabled-dates/{poste}
} elseif ($method === 'GET' && preg_match('#^/rdv/disabled-dates/(.+)$#', $path, $m)) {
    require_once 'controllers/RdvController.php';
    (new RdvController($pdo))->disabledDates(urldecode($m[1]));

// Route: POST /rdv  (public booking)
} elseif ($method === 'POST' && $path === '/rdv') {
    require_once 'controllers/RdvController.php';
    (new RdvController($pdo))->store();

// Route: POST /admin/login
} elseif ($method === 'POST' && $path === '/admin/login') {
    require_once 'controllers/AdminController.php';
    (new AdminController($pdo))->login();

// ---- Admin protected routes ----

// GET /rdv  (list all)
} elseif ($method === 'GET' && $path === '/rdv') {
    require_once 'middleware/auth.php'; auth($pdo);
    require_once 'controllers/RdvController.php';
    (new RdvController($pdo))->index();

// GET /rdv/{id}
} elseif ($method === 'GET' && preg_match('#^/rdv/(\d+)$#', $path, $m)) {
    require_once 'middleware/auth.php'; auth($pdo);
    require_once 'controllers/RdvController.php';
    (new RdvController($pdo))->show((int)$m[1]);

// PUT /rdv/{id}/confirm
} elseif ($method === 'PUT' && preg_match('#^/rdv/(\d+)/confirm$#', $path, $m)) {
    require_once 'middleware/auth.php'; auth($pdo);
    require_once 'controllers/RdvController.php';
    (new RdvController($pdo))->confirm((int)$m[1]);

// DELETE /rdv/{id}
} elseif ($method === 'DELETE' && preg_match('#^/rdv/(\d+)$#', $path, $m)) {
    require_once 'middleware/auth.php'; auth($pdo);
    require_once 'controllers/RdvController.php';
    (new RdvController($pdo))->cancel((int)$m[1]);

// GET /settings
} elseif ($method === 'GET' && $path === '/settings') {
    require_once 'middleware/auth.php'; auth($pdo);
    require_once 'controllers/SettingsController.php';
    (new SettingsController($pdo))->index();

// PUT /settings
} elseif ($method === 'PUT' && $path === '/settings') {
    require_once 'middleware/auth.php'; auth($pdo);
    require_once 'controllers/SettingsController.php';
    (new SettingsController($pdo))->update();

} else {
    json_response(['message' => 'Not Found'], 404);
}
