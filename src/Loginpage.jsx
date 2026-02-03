import React, { useState } from "react";

const Loginpage = () => {
  const [data, setData] = useState({ email: "", password: "" , address: "" });

  function handleSubmit(e) {
    e.preventDefault();
    console.log(data);
    setData({email:"" , password:"" , address:""});
  }

  return (
    <>
      <h1> Login Page </h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Please enter Your mail Id"
          value={data.email}
          onChange={(event) => setData({ ...data, email: event.target.value })}
        />
        <input
          type="text"
          placeholder="Please enter Your Address"
          value={data.address}
          onChange={(event) =>
            setData({ ...data, address: event.target.value })
          }
        />
        <input
          type="password"
          placeholder="Please enter Your Password"
          value={data.password}
          onChange={(event) =>
            setData({ ...data, password: event.target.value })
          }
        />
        <button type="submit"> Log In </button>
      </form>
    </>
  );
};

export default Loginpage;
