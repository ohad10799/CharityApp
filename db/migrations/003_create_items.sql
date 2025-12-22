CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    charityId INTEGER REFERENCES charities(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    category VARCHAR(100),
    isLoaned BOOLEAN DEFAULT FALSE
);
