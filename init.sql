CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE listings (
    id SERIAL PRIMARY KEY,
    image_url VARCHAR(255),
    title VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    price_per_month DECIMAL(10, 2) NOT NULL,
    rating DECIMAL(3, 1),
    reviews INT,
    capacity INT,
    type VARCHAR(50),
    owner_id INT REFERENCES users(id)
);

CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) NOT NULL,
    listing_id INT REFERENCES listings(id) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT bookings_date_check CHECK (start_date < end_date)
);

CREATE TABLE conversations (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE conversation_participants (
    id SERIAL PRIMARY KEY,
    conversation_id INT REFERENCES conversations(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(conversation_id, user_id)
);

CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    conversation_id INT REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id INT REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP WITH TIME ZONE
);

-- Mock Users
INSERT INTO users (email, password_hash, full_name) VALUES
('user1@example.com', 'hash1', 'John Doe'),
('user2@example.com', 'hash2', 'Jane Smith'),
('user3@example.com', 'hash3', 'Peter Jones');

-- Mock Listings
INSERT INTO listings (image_url, title, location, price_per_month, rating, reviews, capacity, type, owner_id) VALUES
('/assets/listing-1.jpg', 'Industrial Loft Bedroom', 'Kreuzberg, Berlin', 850, 4.9, 127, 2, 'Living', 1),
('/assets/listing-2.jpg', 'Creative Workspace Studio', 'Friedrichshain, Berlin', 680, 4.8, 94, 4, 'Office', 2),
('/assets/listing-3.jpg', 'Music Production Studio', 'Neukölln, Berlin', 920, 5.0, 156, 6, 'Studio', 3);

-- Mock Bookings
INSERT INTO bookings (user_id, listing_id, start_date, end_date) VALUES
(1, 2, '2025-11-01', '2025-11-30'),
(2, 3, '2025-12-01', '2025-12-31'),
(3, 1, '2026-01-01', '2026-01-31');
