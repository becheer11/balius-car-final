<?php
require_once __DIR__ . '/../helpers/upload.php';

class RdvController {
    public function __construct(private PDO $pdo) {}

    // GET /rdv  (admin)
    public function index(): void {
        $poste  = $_GET['poste']  ?? null;
        $status = $_GET['status'] ?? null;
        $sql    = 'SELECT * FROM rdvs WHERE 1=1';
        $params = [];
        if ($poste) {
            $sql     .= ' AND poste = ?';
            $params[] = $poste;
        }
        if ($status === 'pending')   { $sql .= ' AND type = 0'; }
        if ($status === 'confirmed') { $sql .= ' AND type = 1'; }
        $sql .= ' ORDER BY date_rdv DESC';

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $rdvs = $stmt->fetchAll();
        foreach ($rdvs as &$r) {
            $r['images']         = json_decode($r['images'] ?? '[]');
            $r['disabled_dates'] = json_decode($r['disabled_dates'] ?? '[]');
        }
        json_response($rdvs);
    }

    // GET /rdv/{id}  (admin)
    public function show(int $id): void {
        $stmt = $this->pdo->prepare('SELECT * FROM rdvs WHERE id = ?');
        $stmt->execute([$id]);
        $rdv = $stmt->fetch();
        if (!$rdv) json_response(['message' => 'Not found'], 404);
        $rdv['images']         = json_decode($rdv['images'] ?? '[]');
        $rdv['disabled_dates'] = json_decode($rdv['disabled_dates'] ?? '[]');
        json_response($rdv);
    }

    // GET /rdv/disabled-dates/{poste}  (public)
    public function disabledDates(string $poste): void {
        $stmt = $this->pdo->prepare(
            'SELECT date_rdv, disabled_dates FROM rdvs WHERE type = 1 AND poste = ?'
        );
        $stmt->execute([$poste]);
        $rows = $stmt->fetchAll();
        
        $result = [
            'dates' => [],    // Whole days to block
            'times' => [],    // Specific datetimes that are confirmed
        ];

        $countsPerDay = [];

        foreach ($rows as $r) {
            $dtString = $r['date_rdv'];
            $day = (new DateTime($dtString))->format('Y-m-d');
            $result['times'][] = $dtString;

            // Handle Engine Replacement 3-day blocks
            if ($poste === 'Engine Replacement') {
                $extra = json_decode($r['disabled_dates'] ?? '[]', true);
                foreach ($extra as $d) {
                    $result['dates'][] = (new DateTime($d))->format('Y-m-d');
                }
                $result['dates'][] = $day;
            } else {
                // Tracking for other services to see if a day is "full"
                // Assuming max 4 slots of 2 hours in a 9-17 shift
                $countsPerDay[$day] = ($countsPerDay[$day] ?? 0) + 1;
                if ($countsPerDay[$day] >= 4) {
                    $result['dates'][] = $day;
                }
            }
        }
        
        $result['dates'] = array_values(array_unique($result['dates']));
        json_response($result);
    }

    // POST /rdv  (public, JSON)
    public function store(): void {
        $body = json_decode(file_get_contents('php://input'), true);
        if (!$body) {
            // Fallback to $_POST just in case, but prefer JSON
            $body = $_POST;
        }

        $required = ['first_name', 'last_name', 'phone', 'matricule', 'model', 'motor_type', 'date_rdv', 'poste'];
        foreach ($required as $f) {
            if (empty($body[$f])) json_response(['message' => "Missing field: $f"], 400);
        }

        $first_name  = htmlspecialchars(trim($body['first_name']));
        $last_name   = htmlspecialchars(trim($body['last_name']));
        $phone       = trim($body['phone']);
        $matricule   = trim($body['matricule']);
        $model       = trim($body['model']);
        $motor_type  = $body['motor_type'];
        $description = trim($body['description'] ?? '');
        $date_rdv    = $body['date_rdv'];
        $poste       = $body['poste'];

        // Validate motor_type
        if (!in_array($motor_type, ['Diesel', 'Essence'])) {
            json_response(['message' => 'Invalid motor_type'], 400);
        }

        // Validate date — cannot be past
        if (new DateTime($date_rdv) < new DateTime()) {
            json_response(['message' => 'Cannot book a past date'], 400);
        }

        $requestedDT = new DateTime($date_rdv);
        $requestedTimestamp = $requestedDT->getTimestamp();

        // Check for conflicts
        $stmt = $this->pdo->prepare('SELECT date_rdv, disabled_dates FROM rdvs WHERE type = 1 AND poste = ?');
        $stmt->execute([$poste]);
        $confirmed = $stmt->fetchAll();

        foreach ($confirmed as $c) {
            $existingDT = new DateTime($c['date_rdv']);
            $existingTimestamp = $existingDT->getTimestamp();

            if ($poste === 'Engine Replacement') {
                // Check 3-day block
                $blockedDays = json_decode($c['disabled_dates'] ?? '[]', true);
                $blockedDays[] = $existingDT->format('Y-m-d');
                if (in_array($requestedDT->format('Y-m-d'), $blockedDays)) {
                    json_response(['message' => 'This date is blocked by an Engine Replacement'], 400);
                }
            } elseif ($poste === 'Fast service' || $poste === 'Diagnostics') {
                // 2-hour buffer (7200 seconds)
                if (abs($requestedTimestamp - $existingTimestamp) < 7200) {
                    json_response(['message' => 'This time slot is too close to another confirmed appointment (2h required)'], 400);
                }
            } else {
                // For others, 1 per day (fallback)
                if ($requestedDT->format('Y-m-d') === $existingDT->format('Y-m-d')) {
                    json_response(['message' => 'This day is already booked'], 400);
                }
            }
        }

        // Compute disabled_dates for Engine Replacement (3 consecutive days)
        $disabled_dates = [];
        if ($poste === 'Engine Replacement') {
            $start = new DateTime($date_rdv);
            for ($i = 0; $i < 3; $i++) {
                $d = clone $start;
                $d->modify("+$i day");
                $disabled_dates[] = $d->format('Y-m-d');
            }
        }

        // Handle images: Cloudinary URLs from frontend OR legacy local upload
        $imageUrls = $body['cloudinary_images'] ?? [];
        if (empty($imageUrls) && !empty($_FILES['images'])) {
            require_once __DIR__ . '/../helpers/upload.php';
            $imageUrls = uploadImages($_FILES['images']);
        }

        // Insert
        $stmt = $this->pdo->prepare('
            INSERT INTO rdvs
              (first_name, last_name, phone, matricule, model, motor_type, description, date_rdv, poste, images, disabled_dates, type)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,0)
        ');
        $stmt->execute([
            $first_name, $last_name, $phone, $matricule, $model,
            $motor_type, $description, $date_rdv, $poste,
            json_encode($imageUrls),
            json_encode($disabled_dates)
        ]);
        $id = $this->pdo->lastInsertId();
        json_response(['message' => 'Appointment created', 'id' => $id], 201);
    }

    public function confirm(int $id): void {
        $stmt = $this->pdo->prepare('SELECT * FROM rdvs WHERE id = ?');
        $stmt->execute([$id]);
        $rdv = $stmt->fetch();
        if (!$rdv) json_response(['message' => 'Not found'], 404);

        $this->pdo->prepare('UPDATE rdvs SET type = 1 WHERE id = ?')->execute([$id]);
        json_response(['message' => 'RDV confirmed', 'id' => $id]);
    }

    public function cancel(int $id): void {
        $stmt = $this->pdo->prepare('SELECT * FROM rdvs WHERE id = ?');
        $stmt->execute([$id]);
        $rdv = $stmt->fetch();
        if (!$rdv) json_response(['message' => 'Not found'], 404);

        $this->pdo->prepare('DELETE FROM rdvs WHERE id = ?')->execute([$id]);
        json_response(['message' => 'RDV canceled and dates freed']);
    }
}
