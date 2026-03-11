import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Props } from '../types/appTypes';
const host="http://localhost:5000"

const SignUp = (props:Props) => {
  const [FullName,setFullName]=useState("")
  const [Email,setEmail]=useState("")
  const [Password,setPassword]=useState("")
  let History=useNavigate()
  const handleOnSubmit = (e:any) => {
  e.preventDefault();

  const user = {
    Name: FullName,
    Email: Email,
    Password: Password
  };

  // get existing users
  let users = localStorage.getItem("users");
  let usersArray = users ? JSON.parse(users) : [];

  // add new user
  usersArray.push(user);

  // store back to localStorage
  localStorage.setItem("users", JSON.stringify(usersArray));

  // fake token
  localStorage.setItem("token", "local-auth-token");

  History("/");

  props.showAlert("Account created successfully", "success");
};

  return (
    <>
  <form onSubmit={handleOnSubmit}>
  <div className="mb-3">
    <label htmlFor="fullName" className="form-label">Full Name</label>
    <input data-testid="fullName" type="text" onChange={(e) => setFullName(e.target.value)} className="form-control" id="fullName" name="fullName" aria-describedby="emailHelp"/>
  </div>
  <div className="mb-3">
    <label htmlFor="email" className="form-label">Email address</label>
    <input data-testid="email"  type="email" onChange={(e) => setEmail(e.target.value)} className="form-control" id="email" name="email" aria-describedby="emailHelp"/>
  </div>
  <div className="mb-3">
    <label htmlFor="password" className="form-label">Password</label>
    <input data-testid='password' type="password" onChange={(e) => setPassword(e.target.value)} className="form-control" id="password" name="password" />
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
  </form>
    </>
  )
}

export default SignUp
