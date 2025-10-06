import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Register.css';
import axios from "axios";
function Register(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [conn_pass,setConn]=useState("");
    const [msg,setMsg]=useState("");
    const [status,setStatus]=useState("");
    const [showMessage, setShowMessage] = useState(false);
    const [reg_no,setRegNo]=useState("");
    const nav = useNavigate();
    useEffect(()=>{
        if (password==conn_pass){
            setMsg("password matched");
        }
        else{
            setMsg("password not matched")
        }
        setShowMessage(true);
        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 3000); // 3 seconds

        return () => clearTimeout(timer);
    },[conn_pass, password]);
   const formHandling = async (e) => {
    e.preventDefault();
    if (password == conn_pass) {
        const response = await axios.post("http://127.0.0.1:8000/api/register", {
            reg_no,
            name,
            email,
            password
        });

        if (response.data.message === 'User have already registered') {
            alert('User already registered');
        } else if (response.data.message === 'User registered successfully') {
            alert('User registered successfully');
            setRegNo("");
            setName("");
            setEmail("");
            setPassword("");
            setConn("");
            nav('/');
        } else if (response.data.error) {
            alert(response.data.error);   // show backend error message
        } else {
            alert("Unexpected response from server");
        }
    }
};

    return(
        <div>
            <form onSubmit={formHandling} className="register_items">
                <h1>Ragister</h1>
                <label>
                    <input type='number' value={reg_no} placeholder="Enter Your Registration Number" onChange={(e)=>setRegNo(e.target.value)} required></input>
                </label>
                <label>
                    <input type='text' value={name} placeholder="Enter Your Name" onChange={(e)=>setName(e.target.value)} required></input>
                </label>
                <label>
                    <input type='email' value={email} placeholder="Enter your mail" onChange={(e)=>setEmail(e.target.value)} required></input>
                </label>
                <label>
                    <input type='password' value={password} placeholder="Enter Password" onChange={(e)=>setPassword(e.target.value)} required></input>
                </label>
                <label>
                    <input type='password' value={conn_pass} placeholder="Confirm Password" onChange={(e)=>setConn(e.target.value)} required></input>
                </label>
            {password && conn_pass && msg && showMessage && (
                <p className="password-match-msg" style={{color: msg === "password matched" ? "green" : "red",fontWeight: "bold",}}>
                    {msg}
                </p>
            )}
                <button>Submit</button>
            </form>
            <div>
                <p style={{textAlign:"center"}}>Already have an account ?  <span onClick={() => nav('/')} style={{ color: "blue", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }} >Login</span></p>
            </div>
        </div>
    );
}
export default Register;