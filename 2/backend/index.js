import express from "express"

const app = express()

const port = process.env.PORT || 3000

// app.get('/' , (req,res) => {
//     res.send("server is started")
// })

// Get A List Of 5 Jokes
app.get('/api/jokes' , (req,res) => {
    const jokes = [
        {
            id : 1,
            title: "A joke",
            content : "This is a joke"
        },
        {
            id : 2,
            title: "A another joke",
            content : "This is another joke"
        },
        {
            id : 3,
            title: "A third joke",
            content : "This is third joke"
        },
        {
            id : 4,
            title: "A fourth joke",
            content : "This is fourth joke"
        },
        {
            id : 5,
            title: "A fifth joke",
            content : "This is fifth joke"
        }
    ]

    res.send(jokes)
})


app.listen(port, ()=>{
    console.log(`server is running on port ${port}`)
})