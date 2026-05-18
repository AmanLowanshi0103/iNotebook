import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Props,User } from '../types/appTypes';
const host="http://localhost:5000"

function Login(props:Props) {
  let History=useNavigate()
  const [Email, setEmail] = useState('');
    const [Password, setPassword] = useState('');

  const handleSubmit = (e:any) => {
  e.preventDefault();

  // get stored users
  let users = localStorage.getItem("users")
  let userArray = users ? JSON.parse(users) : [];

  // find matching user
  const user = userArray.find(
    (u:User) => u.Email === Email && u.Password === Password
  );

  if (user) {
    // fake token
    localStorage.setItem("token", "local-auth-token");

    History("/");
    props.showAlert("Successfully Login", "success");
  } else {
    props.showAlert("Invalid Login Credentials", "danger");
  }
};
  return (<>
    <form onSubmit={handleSubmit}>
      <div className="mb-3 my-2">
        <label htmlFor="email" className="form-label">Email address</label>
        <input onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" id="email"  aria-describedby="emailHelp"/>
      </div>
      <div className="mb-3">
        <label htmlFor="password" className="form-label">Password</label>
        <input onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" id="password" name='password'/>
      </div>
      <button type="submit" className="btn btn-primary">Submit</button>
    </form>
  </>
  )
}

export default Login
