require('dotenv').config()
const express = require('express');
const app = express()
const port = 4000

const githubData = {
  "login": "Chaitanya0210",
  "id": 155870303,
  "node_id": "U_kgDOCUpkXw",
  "avatar_url": "https://avatars.githubusercontent.com/u/155870303?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Chaitanya0210",
  "html_url": "https://github.com/Chaitanya0210",
  "followers_url": "https://api.github.com/users/Chaitanya0210/followers",
  "following_url": "https://api.github.com/users/Chaitanya0210/following{/other_user}",
  "gists_url": "https://api.github.com/users/Chaitanya0210/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Chaitanya0210/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Chaitanya0210/subscriptions",
  "organizations_url": "https://api.github.com/users/Chaitanya0210/orgs",
  "repos_url": "https://api.github.com/users/Chaitanya0210/repos",
  "events_url": "https://api.github.com/users/Chaitanya0210/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Chaitanya0210/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 52,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-01-07T05:46:15Z",
  "updated_at": "2026-06-06T12:07:36Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send("rayewarchaitanya@chatgpt.com")
})

app.get('/login',(req,res)=>{
    res.send('<h1>Chaitanya Rayewar</h1>')
})

app.get('/github',(req,res)=>{
    res.json(githubData);
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})