<?php
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

define('JWT_SECRET', 'balius_super_secret_key_2024_change_in_production');
define('JWT_ALGO',   'HS256');

function jwt_encode_token(array $payload): string {
    return JWT::encode($payload, JWT_SECRET, JWT_ALGO);
}

function jwt_decode_token(string $token): object {
    return JWT::decode($token, new Key(JWT_SECRET, JWT_ALGO));
}
