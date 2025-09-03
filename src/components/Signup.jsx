import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(){
    const[username,setUsername] = useState("")
    const[password,setPassword] = useState("")
    const[name,setName] = useState("");
    const[status,setStatus] = useState("");
    const navigate = useNavigate();
   async function handleSignup(e){
        e.preventDefault();
 const data = {
    name,
        username,
        password
    }
    const url = "http://127.0.0.1:5000/signup";
    const options = {
        method : "POST",
        headers:{ "Content-Type":"application/json"},
        body: JSON.stringify(data)
       

    }
    const response = await fetch(url,options);
    const msg = await response.json()
    if(msg.message === "created"){
           setStatus("Account Created")
    }
    else{
        setStatus(msg.error);
    }
    }
   
    return(<>
    <div className="bg-blue-500 text-center z-50 fixed top-0 w-full py-5 font-bold  text-white text-xl font-sans mt-0">Image and PDF Analyzer Chatbot</div>
    <div className="bg-white p-10 rounded-xl shadow-md w-full max-w-sm mx-auto mt-50">
      <h2 className="text-2xl font-bold text-center mb-6 ">Sign Up</h2>
     
        <input
        type="text"
        placeholder="Name"
        value={name}
        required
        onChange={(e)=>setName(e.target.value)}
        className="rounded-md mt-2  border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
        <input
          type="text"
          placeholder="Username"
          value={username}
          required
          onChange={(e) => setUsername(e.target.value)}
          className="rounded-md mt-2   border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-md mt-2 mb-3 border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        /><br />
        <section className="flex justify-evenly ">
          <button className="chat-button"onClick={handleSignup}>Signup</button>
        <button className="chat-button"onClick={()=>navigate('/login')}>Login</button></section>
     
      {status && <p style={{color:'green'}}>{status}</p>}
    </div>
    </>)


}

export default Signup;