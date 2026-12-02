
-- Generate 100 users
INSERT INTO users (name, email, is_active, created_at)
SELECT
    'User ' || i,
    'user' || i || '@example.com',
    (i % 5 <> 0),
    CURRENT_TIMESTAMP - (i * INTERVAL '5 days')
FROM generate_series(1, 100) AS i;

-- Generate 300 orders across the last 12 months
INSERT INTO orders (user_id, total_amount, status, created_at)
SELECT
    1 + floor(random() * 100)::INTEGER,
    round((100 + random() * 9900)::NUMERIC, 2),
    CASE floor(random() * 5)::INTEGER
        WHEN 0 THEN 'Pending'
        WHEN 1 THEN 'Processing'
        WHEN 2 THEN 'Completed'
        WHEN 3 THEN 'Cancelled'
        ELSE 'Refunded'
    END,
    CURRENT_TIMESTAMP - (random() * INTERVAL '365 days')
FROM generate_series(1, 300);
