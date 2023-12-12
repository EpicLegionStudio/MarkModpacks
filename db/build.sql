CREATE TABLE comments (
    comment_id SERIAL PRIMARY KEY,
    user_id INTEGER,
    parent_id INTEGER,
    children_ids INTEGER[],
    content TEXT,
    creation_time TIMESTAMPTZ,
    liked_by INTEGER[]
);

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE,
    email VARCHAR(255) UNIQUE,
    verified BOOLEAN DEFAULT FALSE,
    pfp_url VARCHAR(255) DEFAULT 'static/images/PFP/image_part_001.jpg',
    session_id INTEGER,
    salt VARCHAR(510),
    hash VARCHAR(510)
);

