let express = require("express")
let app = express()
let cors = require('cors')
let { dbConnection } = require("./App/Config/dbConnection")
let { ObjectId } = require("mongodb")
app.use(cors())
app.use(express.json())

app.post('/enquiry/save', async (req, res) => {
    let { name, email, phone } = req.body
    let db = await dbConnection()
    let enqiuryTable = await db.createCollection("enquiry")
    let insertObj = {
        name,
        email,
        phone
    }

    let insertRes = await enqiuryTable.insertOne(insertObj)
    let obj = {
        status: 1,
        message: "Date Saved",
        insertRes
    }
    res.send(obj)

})

app.put('/enquiry/update/:id', async (req, res) => {
    let { id } = req.params;
    let { name, email, phone } = req.body
    let db = await dbConnection()
    let enqiuryTable = await db.createCollection("enquiry")
    let updateObj = {
        name,
        email,
        phone
    }

    let updateRes = await enqiuryTable.updateOne({ _id: new ObjectId(id) }, { $set: updateObj })
    let obj = {
        status: 1,
        message: "Date Update",
        updateRes
    }
    res.send(obj)
})

app.get('/enquiry/view', async (req, res) => {
    let db = await dbConnection()
    let enqiuryTable = await db.createCollection("enquiry")
    let data = await enqiuryTable.find().toArray()

    let obj = {
        status: 1,
        data
    }
    res.status(200).json(obj)
})


app.delete('/enquiry/delete/:id', async (req, res) => {
    let { id } = req.params
    let db = await dbConnection()
    let enqiuryTable = await db.createCollection("enquiry")
    let deletRes = await enqiuryTable.deleteOne({ _id: new ObjectId(id) })
    let obj = {
        status: 1,
        message: "Date Deleted",
        deletRes
    }
    res.status(200).json(obj)
})


app.get('/enquiry/single/:cid', async (req, res) => {
    let { cid } = req.params
    let db = await dbConnection()
    let enqiuryTable = await db.createCollection("enquiry")
    let data = await enqiuryTable.findOne({ _id: new ObjectId(cid) })
    let obj = {
        status: 1,
        message: "Date Deleted",
        data
    }
    res.status(200).json(obj)
})


app.listen("8000")