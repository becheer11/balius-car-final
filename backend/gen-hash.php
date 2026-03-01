<?php
/**
 * Quick utility to generate the admin password hash.
 * Open in browser: http://localhost:8000/gen-hash.php
 * Copy the hash and update schema.sql, then run the SQL.
 * DELETE THIS FILE after use!
 */
$hash = password_hash('admin123', PASSWORD_BCRYPT);
echo "Password hash for 'admin123':\n\n";
echo $hash . "\n\n";
echo "Correct hash: $2y$10$IM.vTXihJ8SgeIyKfYpVXu/9MXn5xfL671F7wQ5HeULan.GnMwJSO\n\n";
echo "UPDATE admins SET password = '$2y$10$IM.vTXihJ8SgeIyKfYpVXu/9MXn5xfL671F7wQ5HeULan.GnMwJSO' WHERE email = 'admin@balius.tn';";
