CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    creation_time TIMESTAMPTZ NOT NULL,
    salt VARCHAR(510) NOT NULL,
    hash VARCHAR(510) NOT NULL
);

CREATE TABLE profile_pictures (
    pfp_id SERIAL PRIMARY KEY,
    custom BOOLEAN DEFAULT 'false' NOT NULL,
    creation_time TIMESTAMPTZ NOT NULL,
    file_extension VARCHAR(32) NOT NULL,
    file_data BYTEA NOT NULL
);

CREATE TABLE profiles (
    profile_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE NOT NULL,
    pfp_id INTEGER REFERENCES profile_pictures(pfp_id) ON DELETE SET NULL,
    links VARCHAR(255)[4],
    biography TEXT
);

CREATE TABLE comments (
    comment_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    total_likes INTEGER DEFAULT 0 NOT NULL,
    creation_time TIMESTAMPTZ NOT NULL,
    parent_id INTEGER,
    children_ids INTEGER[] DEFAULT ARRAY[]::INTEGER[] NOT NULL
);

CREATE TABLE likes (
    like_id SERIAL PRIMARY KEY, 
    user_id INTEGER REFERENCES users(user_id) ON DELETE SET NULL,
    comment_id INTEGER REFERENCES comments(comment_id) ON DELETE CASCADE NOT NULL,
    creation_time TIMESTAMPTZ NOT NULL
);

CREATE OR REPLACE FUNCTION create_user(myname VARCHAR(255), mysalt VARCHAR(510), myhash VARCHAR(510), mypfp INT)
    RETURNS VOID
    LANGUAGE PLPGSQL
    AS $$
    DECLARE 
        myuser INT;
    BEGIN 
        INSERT INTO users(username, creation_time, salt, hash) 
            VALUES (myname, CURRENT_TIMESTAMP, mysalt, myhash)
            RETURNING user_id INTO myuser;
        INSERT INTO profiles(user_id, pfp_id) 
            VALUES (myuser, mypfp);
    END;
    $$;

CREATE OR REPLACE FUNCTION delete_user(myuser INT)
    RETURNS VOID
    LANGUAGE PLPGSQL
    AS $$
    DECLARE
        mypfp INT;  
    BEGIN
        DELETE FROM profiles WHERE user_id=myuser RETURNING pfp_id INTO mypfp;
        DELETE FROM users WHERE user_id=myuser;
        DELETE FROM profile_pictures WHERE pfp_id=mypfp AND custom;
    END;
    $$;

CREATE OR REPLACE FUNCTION create_reply(myuser INT, myparent INT, mycontent TEXT)
    RETURNS VOID
    LANGUAGE PLPGSQL
    AS $$
    DECLARE
        mychild INT; 
    BEGIN
        INSERT INTO comments(user_id, content, creation_time, parent_id)
            VALUES (myuser, mycontent, CURRENT_TIMESTAMP, myparent)
            RETURNING comment_id INTO mychild;
        UPDATE comments SET children_ids = children_ids || mychild WHERE comment_id = myparent;
    END;
    $$;

CREATE OR REPLACE FUNCTION delete_comment(myuser INT, mycomment INT)
    RETURNS VOID 
    LANGUAGE PLPGSQL
    AS $$
    DECLARE
        myparent INT;
        mychildren INT[];
    BEGIN
        DELETE FROM comments WHERE comment_id=mycomment AND user_id=myuser RETURNING parent_id, children_ids INTO myparent, mychildren;
        DELETE FROM comments WHERE ARRAY[comment_id] <@ mychildren;
        UPDATE comments SET children_ids = ARRAY_REMOVE(children_ids, mycomment) WHERE comment_id=myparent;
    END;
    $$;

CREATE OR REPLACE FUNCTION toggle_like(myuser INT, mycomment INT)
    RETURNS BOOLEAN
    LANGUAGE PLPGSQL
    AS $$
    DECLARE
    BEGIN
        DELETE FROM likes WHERE user_id=myuser AND comment_id=mycomment;
        IF NOT FOUND THEN
            INSERT INTO likes(user_id, comment_id, creation_time)
                VALUES (myuser, mycomment, CURRENT_TIMESTAMP);
            UPDATE comments SET total_likes = total_likes + 1 WHERE comment_id=mycomment;
            RETURN true;
        ELSE
            UPDATE comments SET total_likes = total_likes - 1 WHERE comment_id=mycomment;
            RETURN false;
        END IF;
    END;
    $$;

CREATE OR REPLACE FUNCTION get_profile_picture(myuser INT)
    RETURNS profile_pictures
    LANGUAGE PLPGSQL
    AS $$
    DECLARE
        mypfp INT;
        mydata profile_pictures;
    BEGIN
        SELECT pfp_id INTO mypfp FROM profiles WHERE user_id=myuser;
        SELECT * INTO mydata FROM profile_pictures WHERE pfp_id=mypfp;
        RETURN mydata;
    END;
    $$;

CREATE OR REPLACE FUNCTION create_profile_picture(myuser INT, myext VARCHAR(32), mydata BYTEA)
    RETURNS VOID
    LANGUAGE PLPGSQL
    AS $$
    DECLARE
        mypfp INT;
    BEGIN 
        INSERT INTO profile_pictures(custom,creation_time,file_extension,file_data) 
            VALUES (true,CURRENT_TIMESTAMP,myext,mydata)
            RETURNING pfp_id INTO mypfp;
        UPDATE profiles SET pfp_id = mypfp WHERE user_id=myuser;
    END;
    $$;