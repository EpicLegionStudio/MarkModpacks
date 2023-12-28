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
    pfp_path VARCHAR(255) DEFAULT 'data/pictures/default_4895ef.png',
    salt VARCHAR(510),
    hash VARCHAR(510)
);

CREATE TABLE shared_profiles (
    user_id INTEGER,
    links VARCHAR(255)[4],
    biography TEXT
);
