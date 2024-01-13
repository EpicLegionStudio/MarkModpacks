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
    salt VARCHAR(510),
    hash VARCHAR(510)
);

CREATE TABLE profiles (
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    links VARCHAR(255)[4],
    biography TEXT,
    pfp_id UUID DEFAULT random_pfp_id(),
    pfp_extension VARCHAR(255) DEFAULT 'png'
);

CREATE OR REPLACE FUNCTION random_pfp_id() 
    RETURNS UUID 
    LANGUAGE PLPGSQL
AS $$
DECLARE 
    ids UUID[] := ARRAY[
        'ab2853b8-9d6f-4d2d-9992-b66da84bf056', 
        'ac82ef83-21f0-40f8-be43-ef863ac3f3c9', 
        '07709d2f-a50e-40bc-841e-936d536de672', 
        '5e3a20b2-1cc7-40fb-baa7-364fcf63d215', 
        'fc19f3b8-8ce2-4ec7-857d-4e38cc246dfb', 
        'cd622b30-cb7a-43f1-831e-699b8d802225', 
        '55d9e9a7-d31e-46a3-8e3e-4faa0272336b', 
        'c8bfc914-5ddf-44e1-94c3-0320fd61ee55', 
        '4153df65-e438-4e76-ad98-372df6fd2ce9', 
        'c25863a5-5483-4ab2-b288-e29759dc9689', 
        '40bb35fc-5d8c-4c29-ab86-f36882a241df', 
        '99291fca-57bb-48b3-83ea-e73566646b8e', 
        '1fda81bd-cc79-490f-a35b-d576e3d62334', 
        '3730ec2c-441e-4987-bd4a-b53b479fca4d', 
        '47ab912d-1dde-41e9-a23e-f25722e1ffe6', 
        'bd60f3ca-73cb-4a52-917e-027cbfae8bbb', 
        '4f7f433d-a2b5-4040-9738-844de19f9878', 
        'cd933a32-e8f2-4c59-8772-eab48e84c2e4', 
        'd278a5d0-21a2-4110-9f61-61b05d3cafc6', 
        '9a763c35-0928-4266-b5cc-c8536a81b1d3', 
        '018cc340-e6ce-7d05-b831-3c62e41f0592', 
        'b3dc907e-e6b1-448f-865b-6bbe4a9e3e2c', 
        '75a80132-6060-4b64-aa60-2d36cc32beb9', 
        '9dcdbc61-c503-4659-8d54-46645821a380', 
        '68771bc2-da49-46c2-bbaf-49770dc9da46', 
        '557436c0-9d31-4504-ba82-6ddafc93aa2f'
    ];
BEGIN
    RETURN ids[FLOOR(RANDOM() * ARRAY_LENGTH(ids, 1)) + 1];
END;
$$;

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