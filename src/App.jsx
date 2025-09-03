
import Login from './components/Login';
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import { useState } from 'react';
import Signup from './components/Signup';

import HomePage from './HomePage';

function App() {
  
  const [loggedInUser, setLoggedInUser] = useState(null);

  return (
    <>
      <Router>
        <Routes>
          <Route 
            path="/"
            element={
              loggedInUser ? (
               <HomePage/>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login onLogin={setLoggedInUser} />}
           />
          
        </Routes>
      </Router>
    </>
  );
}

export default App;