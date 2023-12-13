hi frog

PAGES
| route     | description            | state   |
|-----------|------------------------|---------|
| /         | redirects to home page | working |
| /home     | home page              | working |
| /auth     | Authentification page  | working |
| /settings | Settings page          | pending |
| /profile  | profile page           | working |
| /logout   | Logs the client out    | working |
| /inbox    | Inbox page             | pending |
| /test     | Testing page           | working |

API - LIKES
| route            | description        | method | state    |
|------------------|--------------------|--------|----------|
| api/likes        | Create like        | POST   | working  |
| api/likes        | Delete like        | DELETE | working  |
| api/likes/users  | (TEMPORARY) user's | GET    | untested |

API - USERS
| route                      | description             | method | state   |
|----------------------------|-------------------------|--------|---------|
| api/users                  | Create new user         | POST   | working |
| api/users                  | Delete user             | DELETE | pending |
| api/users/emails           | Modify user's email     | PATCH  | working |
| api/users/usernames        | Modify user's username  | PATCH  | working |
| api/users/profile-pictures | Modify user's pfp       | PATCH  | pending |
| api/users/passwords        | Modify users's password | PATCH  | pending |

API - COMMENTS
| route               | description               | method | state    |
|---------------------|---------------------------|--------|----------|
| api/comments        | Create comment            | POST   | working  |
| api/comments        | Delete comment            | DELETE | working  |
| api/comments        | Modify comment content    | PATCH  | working  |
| api/comments/reply  | (TEMPORARY) create reply  | POST   | working  |
| api/comments/users  | (TEMPORARY) fetch user's  | GET    | untested |
| api/comments        | Fetch all comments        | GET    | working  |

----------------------------------------
meow 
hai hello hi!!! 🐈
