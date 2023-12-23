hi frog

PAGES
| route     | description            | state   |
|-----------|------------------------|---------|
| /         | redirects to home page | working |
| /home     | home page              | working |
| /auth     | Authentification page  | working |
| /settings | Settings page          | --      |
| /profile  | profile page           | working | <-- swicth verification to api ?
| /inbox    | Inbox page             | --      |
| /test     | Testing page           | working |

API - AUTHENTIFICATION
| route              | description    | method | state   |
|--------------------|----------------|--------|---------|
| api/v1/auth/login  | Create session | POST   | --      |
| api/v1/auth/logout | Delete session | DELETE | --      |

API - USERS
| route                            | description             | method | state   |
|----------------------------------|-------------------------|--------|---------|
| api/v1/users                     | Create new user         | POST   | working |
| api/v1/users                     | Delete user             | DELETE | --      |
| api/v1/users/emails              | Modify user's email     | PATCH  | working |
| api/v1/users/usernames           | Modify user's username  | PATCH  | working |
| api/v1/users/profile-pictures    | Modify user's pfp       | PATCH  | --      |
| api/v1/users/passwords           | Modify users's password | PATCH  | --      |
| api/v1/users/{user-id}/likes     | Fetch likes of user     | GET    | --      |
| api/v1/users/{user-id}/comments  | Fetch comments of user  | GET    | --      |

API - Comments 
| route                                        | description            | method | state |
|----------------------------------------------|------------------------|--------|-------|
| api/v1/comments                              | Create comment         | POST   | --    |
| api/v1/comments/{comment-id}                 | Delete comment         | DELETE | --    |
| api/v1/comments                              | Modify comment content | PATCH  | --    |
| api/v1/comments/{parent-comment-id}          | Create reply           | POST   | --    |
| api/v1/comments                              | Fetch comments         | GET    | --    |
| api/v1/comments/{comment-id}/likes           | Create a like          | POST   | --    |
| api/v1/comments/{comment-id}/likes           | Delete a like          | DELETE | --    |


----------------------------------------
meow 
hai hello hi!!! 🐈
