const express = require('express')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())

mongoose.connect('MONGO_URI')
const Task = mongoose.model('Task', {
    title:String,
    status: string
})

app.post('/tasks', async(req,res)=>{
    const task = await task.create(req.body)
res.json(task)})

app.get('/tasks', async(req,res)=>{
    const tasks = await Task.find()
    res.json(tasks)
})

app.listen(3000)