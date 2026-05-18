import "./App.css";
import Navbar from "./Component/Navbar";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Component/Home";
import About from "./Component/About";
import SignUp from "./Component/SignUp";
import Login from "./Component/Login";
import Alert from "./Component/Alert"
import noteContext from "./Context/notes/noteContext";
import { useState, useEffect, useLayoutEffect } from "react";
import {messageData,Notes} from "./types/appTypes"
const host="http://localhost:5000"



type NotificationData= messageData | null


function App() {
  const Intialnotes : Notes[] = [];
  const [Notes, setNotes] = useState(Intialnotes);
  const [alert, setAlert] = useState<NotificationData | null>(null);
  const showAlert=(message: string, type : string)=>(
    setAlert({
      message:message,
      type:type
}as NotificationData)
)
// Get All Notes
const getAllNotes = () => {
  let notes = localStorage.getItem("notes");
  if (notes) {
    setNotes(JSON.parse(notes));
  } else {
    setNotes([]);
  }
};

// Add a new note
const addNote = (Title : string, Description: string): void=> {
  const newNote = {
    _id: Date.now().toString(),
    Title: Title,
    Description: Description,
  };

  let notes = localStorage.getItem("notes");
  let NotesArray = notes ? JSON.parse(notes) : [];

  NotesArray.push(newNote);

  localStorage.setItem("notes", JSON.stringify(NotesArray));
  setNotes(NotesArray);
};

// Delete a note
const deleteNote = (id: string) :void => {
  let notesString = localStorage.getItem("notes");
  let notes: Notes[] = notesString ? JSON.parse(notesString) : [];

  let updatedNotes = notes.filter((note:Notes) => note._id !== id);

  localStorage.setItem("notes", JSON.stringify(updatedNotes));
  setNotes(updatedNotes);

  showAlert("Note has been deleted successfully", "success");
};

// Edit a note
const editNote = (id:string, Title:string, Description:string): void => {
  let notesString = localStorage.getItem("notes");
  let notes: Notes[] = notesString ? JSON.parse(notesString) : [];


  for (let i = 0; i < notes.length; i++) {
    if (notes[i]._id === id) {
      notes[i].Title = Title;
      notes[i].Description = Description;
      break;
    }
  }

  localStorage.setItem("notes", JSON.stringify(notes));
  setNotes(notes);
};
  return (
    <>
      <noteContext.Provider value={{ Notes, setNotes,addNote,deleteNote,editNote,getAllNotes}}>
        <Router>
          <Navbar />
          <Alert alert={alert}/>
          <div className="container">
            <Routes>
              <Route  path="/" element={<Home showAlert={showAlert}></Home>} />
              <Route  path="/About" element={<About/>} />
              <Route  path="/login" element={<Login showAlert={showAlert}/>} />
              <Route  path="/signup" element={<SignUp showAlert={showAlert} />} />
            </Routes>
          </div>
        </Router>
      </noteContext.Provider>
    </>
  );
}

export default App;
