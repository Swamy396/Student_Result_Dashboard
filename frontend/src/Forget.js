import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Forget.css';
import { useAuth } from './AuthContext';


function Forget(){
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const nav=useNavigate();
    const { getAccessToken } = useAuth();


    const forgethandler=async (e)=>{
        e.preventDefault();
        const accessToken = getAccessToken();
        const config = {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        };
        const user=await axios.post("http://127.0.0.1:8000/api/forget",{email,password}, config);
        if(user.data.msg=='You have set the password '){
            alert('You have set the password ');
            nav('/');
        }
        else{
            alert('User not found');
        }
        
    };
    return(
        <div>
            <form onSubmit={forgethandler} className="forget_css">
                <h1>Reset Password</h1>
                <label>
                    <input type='email' placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)} required />
                </label>
                <label>
                    <input type='password' placeholder="Enter new password" onChange={(e)=>setPassword(e.target.value)} required />
                </label>
                <button>Reset Password</button>
            </form>
            <div>
                <p style={{textAlign:"center"}}>You can Login here   <span onClick={() => nav('/')} style={{ color: "blue", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }} >Login</span></p>
            </div>
        </div>
    );
}
export default Forget;