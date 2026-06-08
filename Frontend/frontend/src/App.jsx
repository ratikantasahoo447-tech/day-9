import React, { useState } from 'react'

function App() {
  const [notes, setNotes] = useState([

    {
      title:"note1",
      description:"This is the description for note1"
    },
    {
      title:"note2",
      description:"This is the description for note2"
    },
    {
      title:"note3",
      description:"This is the description for note3 "
    },
    {
      title:"note4",
      description:"This is the description for note4"
    }
  ])

   
  return (

    <div className="notes">{

      notes.map((note)=>{

        return(
           <div className="note">
      <h1>{note.title}</h1>
      <p>{note.description}</p>
      </div>
        )

      })
    }

    </div>
   
  )
}

export default App
