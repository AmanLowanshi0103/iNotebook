import React from 'react'
import { useContext } from 'react'
import noteContext from '../Context/notes/noteContext'
import { Notes } from '../types/appTypes'

type NotesitemProps={
 note:Notes
 update: (note:Notes)=>void
}
function Notesitem(props : NotesitemProps) {
    const {deleteNote,getAllNotes}=useContext(noteContext)
    const {note,update}=props
    return (
        <div>
            <div className='my-3'>
            <div className="card">
                    <div className="card-body">
                        <h5 className="card-title">{note.Title}</h5>
                        <p className="card-text">{note.Description}</p>
                        <i className="fa-solid fa-trash my-3 mx-3" onClick={()=>{deleteNote(note._id)}}></i>
                        <i className="fa-solid fa-pencil my-3 mx-3" onClick={()=>{update(note)}}></i>
                    </div>
            </div>
            </div>
        </div>
    )
}

export default Notesitem
