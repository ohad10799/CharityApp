CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    passwordhash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE charities (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    phone VARCHAR(20),
    email VARCHAR(255)
);

CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    charityId INTEGER REFERENCES charities(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    category VARCHAR(100),
    isLoaned BOOLEAN DEFAULT FALSE
);
