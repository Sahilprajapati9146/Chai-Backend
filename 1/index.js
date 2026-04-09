require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.port || 3000

const githubData = {
  "login": "SahilPrajapati",
  "id": 26777206,
  "node_id": "MDQ6VXNlcjI2Nzc3MjA2",
  "avatar_url": "https://avatars.githubusercontent.com/u/26777206?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/SahilPrajapati",
  "html_url": "https://github.com/SahilPrajapati",
  "followers_url": "https://api.github.com/users/SahilPrajapati/followers",
  "following_url": "https://api.github.com/users/SahilPrajapati/following{/other_user}",
  "gists_url": "https://api.github.com/users/SahilPrajapati/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/SahilPrajapati/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/SahilPrajapati/subscriptions",
  "organizations_url": "https://api.github.com/users/SahilPrajapati/orgs",
  "repos_url": "https://api.github.com/users/SahilPrajapati/repos",
  "events_url": "https://api.github.com/users/SahilPrajapati/events{/privacy}",
  "received_events_url": "https://api.github.com/users/SahilPrajapati/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "SahilPrajapati",
  "company": null,
  "blog": "",
  "location": "New Delhi India",
  "email": null,
  "hireable": true,
  "bio": null,
  "twitter_username": null,
  "public_repos": 16,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2017-03-29T20:14:36Z",
  "updated_at": "2025-01-02T06:56:27Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/facebook', (req, res) => {
    res.send("My Name Is Facebook")
})

app.get('/login', (req, res) => {
    res.send("<h1>Please Login</h1>")
})
app.get('/youtube', (req, res) => {
    res.send("<h3> My Name Is Youtube</h3>")
})

app.get('/github', (req, res) => {
    res.json(githubData)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
