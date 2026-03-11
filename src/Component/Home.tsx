import React from 'react'
import NotesCard from './NotesCard'
import { Props } from '../types/appTypes'

function Home(props:Props) {
  
  return (
    <>
    <NotesCard showAlert={props.showAlert}/>
    </>
  )
}

export default Home
