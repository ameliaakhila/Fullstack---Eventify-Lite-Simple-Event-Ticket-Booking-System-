CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  date TIMESTAMP NOT NULL,
  location VARCHAR(120) NOT NULL,
  quota INTEGER NOT NULL CHECK (quota >= 0)
);

CREATE TABLE IF NOT EXISTS tickets (
  id SERIAL PRIMARY KEY,
  event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO events (title, description, date, location, quota)
VALUES
  (
    'Frontend Bootcamp',
    'Belajar React dari dasar sampai bisa membuat halaman interaktif.',
    NOW() + INTERVAL '7 days',
    'Bandung',
    80
  ),
  (
    'Backend API Workshop',
    'Membuat REST API menggunakan Express dan PostgreSQL.',
    NOW() + INTERVAL '14 days',
    'Jakarta',
    60
  );