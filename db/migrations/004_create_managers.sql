CREATE TABLE managers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50),
    passwordhash VARCHAR(255) NOT NULL,
    charity_id INTEGER REFERENCES charities(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW()
);
