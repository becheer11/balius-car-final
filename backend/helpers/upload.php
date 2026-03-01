<?php
function uploadImages(array $files): array {
    $uploadDir = __DIR__ . '/../uploads/rdv-images/';
    if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);

    $urls     = [];
    $fileList = [];

    // Normalize $_FILES structure (multiple files)
    if (isset($files['name']) && is_array($files['name'])) {
        for ($i = 0; $i < count($files['name']); $i++) {
            if ($files['error'][$i] === UPLOAD_ERR_OK) {
                $fileList[] = [
                    'tmp_name' => $files['tmp_name'][$i],
                    'name'     => $files['name'][$i],
                    'size'     => $files['size'][$i],
                    'type'     => $files['type'][$i],
                ];
            }
        }
    } elseif (isset($files['tmp_name']) && $files['error'] === UPLOAD_ERR_OK) {
        $fileList[] = $files;
    }

    if (count($fileList) > 5) json_response(['message' => 'Max 5 images allowed'], 400);

    foreach ($fileList as $file) {
        if ($file['size'] > 5 * 1024 * 1024) json_response(['message' => 'Image too large (max 5MB)'], 400);
        if (!str_starts_with($file['type'], 'image/')) json_response(['message' => 'Only image files allowed'], 400);

        $ext      = pathinfo($file['name'], PATHINFO_EXTENSION);
        $filename = uniqid('img_', true) . '.' . $ext;
        move_uploaded_file($file['tmp_name'], $uploadDir . $filename);
        $urls[] = '/uploads/rdv-images/' . $filename;
    }
    return $urls;
}
