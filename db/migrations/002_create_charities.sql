CREATE TABLE charities (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    phone VARCHAR(20),
    email VARCHAR(255)
);
