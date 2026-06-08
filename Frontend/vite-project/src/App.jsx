
import axios from 'axios'
import React, { useState, useEffect } from 'react'

function App() {
  const [notes, setNotes] = useState([])
  
  function fetchNotes() {

    axios.get('http://localhost:3000/api/notes')
    .then((res) => {
      setNotes(res.data.notes)
    })
  }

   useEffect(()=>{

    fetchNotes()

   },[])


   function addNote(e) {
    e.preventDefault()

    const{title, description} = e.target.elements
    console.log(title.value, description.value)

      axios.post("http://localhost:3000/api/notes",
        {
          title:title.value,
          description:description.value
        }
      )

      .then((res) => {
        console.log(res.data)
        fetchNotes()
      })

   }

   function deletNote(noteId){

    console.log(noteId)
    axios.delete(`http://localhost:3000/api/notes/${noteId}`)
      .then((res)=>{
        console.log(res.data)
        fetchNotes()
      })

   }

   function updateNote(noteId, e) {
    e.preventDefault() 

    const {newDescription} = e.target.elements

    console.log(newDescription.value, noteId)

    axios.patch(`http://localhost:3000/api/notes/${noteId}`,{

      description:newDescription.value
    })
    .then((res) => {
      console.log(res.data)
      fetchNotes()
    })

   }
   
  return (

    
    <>

      <form className='input-form' onSubmit={addNote}>

      <input name="title" type="text" placeholder="Enter note title" />
      <input name="description" type="text" placeholder="Enter note description" />
      <button type="submit">Submit</button>

      </form>



      <div className="notes"> {
     

      notes.map((note)=>{

        return(
           <div className="note">
      <h1>{note.title}</h1>
      <p>{note.description}</p>
      <button onClick={()=>deletNote(note._id)} >Delete</button>

      <form onSubmit={(e)=>updateNote(note._id, e)}>
        <input name="newDescription" type="text" placeholder="Enter updated description"/>
        <button type="submit">Update</button>
      </form>
     
      </div>
        )

      })
    }

    </div>
   
    </>
  
  )
}

export default App












