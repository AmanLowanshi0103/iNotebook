import React from 'react'
import {messageData} from "../types/appTypes"

type AlertProps ={
  alert : messageData | null
}

function Alert(props:AlertProps) {
    const toFirstUpper=(message:string)=>
    {
        let m1=message.toLowerCase()
        return m1.charAt(0).toUpperCase()+message.slice(1)
    }
  return (
    props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
        <strong>{toFirstUpper(props.alert.type)} :</strong>{props.alert.message}
  <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>    
  )
}

export default Alert