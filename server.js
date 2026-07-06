const http = require('http')
const PORT = 3000
const cors = require('cors')

const blogs = [
    {
        id: 1,
        title: "Node Js",
        author: "jhon Doe",
        content: "Node.js® is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.",
        createdAt: 3455343245646,
        updatedAt: null
    },
    {
        id: 2,
        title: "Angular",
        author: "May Doe",
        content: "Angular® is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.",
        createdAt: 3455343245646,
        updatedAt: null
    }
]


const express = require('express')
const { log, error } = require('console')
const { get } = require('https')
const app = express()
app.use(express.json())
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'localhost::4200','https://test-navy-iota-28.vercel.app'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
}))

//GET Api
function sendBlogs(req, res) {
    try {
        res.status(200).json({
            success: true,
            data: blogs
        })
    }
    catch {
        res.status(500).json({
            success: false,
            message: `error fetch blog !!`,
            error: error.message
        })
    }
}

//GET API
app.get('/blogs', sendBlogs)


function SendBlogById(req, res) {
    try {
        let blogId = req.params.id
        let blog = blogs.find(b => b.id == blogId)

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: `Blog With Id ${blogId} Is Not Found !!`
            })
        }
        return res.status(200).json({
            success: true,
            data: blog
        })
    }
    catch {
        res.status(500).json({
            success: false,
            message: `error fetch blog !!`,
            error: error.message
        })
    }
}
//Single GET API
app.get('/blogs/:id', SendBlogById)


//POST Api

app.post(`/blogs`, createBlog)

function createBlog(req, res) {
    try {
        let { title, author, content } = req.body
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: `Title & Content Are Required !!`
            })
        }

        let newBlog = {
            title: title,
            content: content,
            author: author || 'anonymous',
            id: Date.now(),
            createdAt: Date.now(),
            updatedAt: null
        }

        blogs.unshift(newBlog)

        res.status(201).json({
            success: true,
            data: newBlog,
            message: `The Blog With Id ${newBlog.id} is created Successfully !!`
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: `error fetch blog !!`,
            error: error.message
        })

    }
}
//Update API

app.patch(`/blogs/:id`, UpdateBlog)

function UpdateBlog(req, res) {
    try {
        let blogId = req.params.id;
        const getindex = blogs.findIndex(b => b.id == blogId)
        if (getindex == -1) {
            return res.status(404).json({
                success: false,
                message: `Blog With Id ${blogId} is Not Found !!`
            })
        }
        let { title, author, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: `Title & Content Are Requried !!`
            })
        }

        let updatedobj = {
            ...blogs[getindex],
            ...req.body,
            updatedAt: Date.now()
        }
        blogs[getindex] = updatedobj
        res.status(200).json({
            success: true,
            message: `The Blog With Id ${blogId} Is Updated Successfully !!`,
            data: updatedobj
        })

    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: `error fetch blog !!`,
            error: error.message
        })
    }
}

//Delete API

app.delete(`/blogs/:id`, DeleteBlog)


function DeleteBlog(req, res) {
    try {
        let blogId = req.params.id;
        let blogindex = blogs.findIndex(b => b.id == blogId)
        if (blogindex == -1) {
            return res.status(404).json({
                success: false,
                message: `Blog With Id ${blogId} Not Found !!!`
            })
        }
        let deletedBlog = blogs.splice(blogindex, 1)
        res.status(200).json({
            success: true,
            message: `The Blog With Id ${blogId} Removed Successfully !!`,
            data: deletedBlog[0]

        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: `error fetch blog !!`,
            error: error.message
        })
    }
}


app.use((req,res) => {
    res.status(404).json({
        success : false,
        message : 'Route Not Found !!!'
    })

}) 



app.listen(PORT, () => {
    console.log(`Server Is Running On Port ${PORT}`)
})


