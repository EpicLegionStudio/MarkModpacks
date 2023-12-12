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
| route            | description        | method | state   |
|------------------|--------------------|--------|---------|
| api/likes/create | Create like        | POST   | working |
| api/likes/delete | Delete like        | POST   | working |
| api/likes/user   | Fetch user's likes | GET    | working |

API - USERS
| route                     | description             | method | state   |
|---------------------------|-------------------------|--------|---------|
| api/users/register        | Create new user         | POST   | working |
| api/users/delete          | Delete user             | POST   | pending |
| api/users/modify/email    | Modify user's email     | POST   | working |
| api/users/modify/username | Modify user's username  | POST   | working |
| api/users/modify/pfp      | Modify user's pfp       | POST   | pending |
| api/users/modify/password | Modify users's password | POST   | pending |

API - COMMENTS
| route               | description               | method | state    |
|---------------------|---------------------------|--------|----------|
| api/comments/create | Create comment            | POST   | working  |
| api/comments/delete | Delete comment            | POST   | working  |
| api/comments/modify | Modify comment content    | POST   | working  |
| api/comments/reply  | Create reply to comment   | POST   | working  |
| api/comments/user   | Fetch comments of an user | POST   | untested |
| api/comments/all    | Fetch all comments        | GET    | working  |

----------------------------------------
meow 
hai hello hi!!! 🐈
