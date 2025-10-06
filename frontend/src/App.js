import './App.css';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Login from './Login';
import Register from'./Register';
import Forget from './Forget';
import { useNavigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { AuthProvider, useAuth } from './AuthContext';
import Hash from './Hash';
import Result from './Result';
function Header(){
  const nav=useNavigate();
  const { isLoggedIn, username, logout } = useAuth();

  const handleLogout = () => {
    logout();
    nav('/');
  };

  return(
    <div>
    <div className="navbar">
    {/* Left side content */} 
    <div>
    {isLoggedIn ? (
      <span className="user-greeting">Hello {username}</span>
    ) : (
      <button className='admin_btn navbar-button'onClick={() => window.location.href="http://127.0.0.1:8000/admin"}>
      Admin
      </button>
    )}
    </div>

    {/* Right side content */} 
    <div>
    {isLoggedIn ? (
      <button className='btn navbar-button' onClick={handleLogout}>Logout</button>
    ) : (
      <button className='btn navbar-button' onClick={()=>{nav('/')}} >Login or Register</button>
    )}
    </div>
    </div>
    </div>
  );
}



function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Header/>
          <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/register'element={<Register/>}/>
            <Route path='/forget'element={<Forget/>}/>
            <Route path='/result'element={<Result/>}/>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
