import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

 const handleLogin = async (e) => {
  e.preventDefault();
  const data = {
    username,
    password
  }
  try {
    const options = {
      method:"POST",
      headers:{
        "Content-Type" : "application/json"
      },
      body: JSON.stringify(data)
    }
    const response = await fetch('http://localhost:5000/login',options);
    const msg = await response.json()
    
    if (msg.message === "success") {
      onLogin(username); 
      navigate("/") // or onLogin(user) if you need more info
    } else {
      setError("Invalid Credentials");
    }
  } catch (error) {
    setError("Server Error");
    console.error("Login error:", error);
  }
};
function noEvent(e){
  e.preventDefault();
}

  return (<>
  <div className='bg-blue-500 text-white text-center text-xl font-bold py-4 fixed top-0 left-0 w-full font-sans z-50'>Image & PDF Analyzer Chatbot</div>
    <div className="bg-white p-10 rounded-xl shadow-md w-full max-w-sm mx-auto mt-50">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      
        <input
          type="text"
          placeholder="Username"
          value={username}
          required
          onChange={(e) => setUsername(e.target.value)

          }
          className='w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          className='w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2 mb-3'
        /><br />
        <section><button
        className='mr-10 chat-button' onClick={handleLogin}>Login</button>
        <button className='chat-button' onClick={()=>navigate('/signup')}>Signup</button></section>
      
      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
    </>
  );
}

export default Login;
