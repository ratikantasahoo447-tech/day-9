const express = require("express")
const noteModel = require("./model/note.model")
const app = express()
const cors = require("cors")
const path = require("path")

app.use(express.json())
app.use(express.static("public"))
app.use(cors())

//creat/ save in db

app.post("/api/notes", async (req, res) => {

    const { title, description } = req.body

    const note = await noteModel.create({
         title, description
         })
    
     
        res.status(201).json({
            message: "Note created successfully",
            note
        })
     
    

    })
             
//read and see / get methode

app.get("/api/notes", async (req, res) => {

    const note = await noteModel.find()

   
        res.status(200).json({
            message: "Notes retrieved successfully",
            notes: note
        })
   
})

//delete a note

app.delete("/api/notes/:id", async (req, res) => {

   const id = req.params.id
   await noteModel.findByIdAndDelete(id)

  
        res.status(200).json({
       message: "Note deleted successfully"
   })

   
    
})

//update / patch methode

app.patch("/api/notes/:id", async (req, res) => {

    const id = req.params.id
    const { description } = req.body

    const updatedNote = await noteModel.findByIdAndUpdate(id, { description }, { new: true })
    
    
         res.status(200).json({
        message: "Note updated successfully",
        note: updatedNote
    })

   
})

app.use("*name",(req, res)=>{

    res.sendFile(path.join(__dirname, "..","/public/assets/index.html"))
})

module.exports = app









