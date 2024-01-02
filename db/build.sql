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
    salt VARCHAR(510),
    hash VARCHAR(510)
);

CREATE TABLE profiles (
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    links VARCHAR(255)[4],
    biography TEXT,
    pfp_id UUID DEFAULT '018cc340-e6ce-7d05-b831-3c62e41f0592',
    pfp_extension VARCHAR(255) DEFAULT 'png'
);

CREATE OR REPLACE FUNCTION update_profiles() 
    RETURNS TRIGGER 
    LANGUAGE PLPGSQL
AS $$
BEGIN
    INSERT INTO profiles (user_id) VALUES (NEW.user_id);
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER new_user
    AFTER INSERT ON users 
    FOR EACH ROW 
    EXECUTE PROCEDURE update_profiles();

CREATE TYPE pfp_info AS (
        pfp_id UUID,
        pfp_extension VARCHAR(255)
);

CREATE OR REPLACE FUNCTION delete_user(id INT) 
    RETURNS pfp_info  
    LANGUAGE PLPGSQL
AS $$
DECLARE 
    infos pfp_info;
BEGIN
    SELECT pfp_id,pfp_extension INTO infos FROM profiles WHERE profiles.user_id = id;
    DELETE FROM users WHERE user_id = id;
    RETURN infos;
END;
$$;