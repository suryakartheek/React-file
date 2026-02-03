import React from 'react'

const Forms = () => {
  return (
    <div>
        <h1>Forms</h1>
        <form action="">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" required/>
            <br/>   
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required/>
            <br/>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter your password" required/>
            <br/>
            <label htmlFor="confirm-password">Confirm Password</label>
            <input type="password" id="confirm-password" name="confirm-password" placeholder="Confirm your password" required/> 
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Forms
