    import { useState,useEffect } from "react";
    import axios from "axios";
    import { useNavigate } from "react-router-dom";
    import './login.css';
    import { useAuth } from './AuthContext';


    function Login(){
        const[email,setEmail]=useState("");
        const[password,setPassword]=useState("");
        const[msg,setMsg]=useState("");
        const[show,setShow]=useState(false);
        const nav=useNavigate();
        const { login } = useAuth();

        useEffect(()=>{
             let timer;
            if (show) {
                timer = setTimeout(() => {
                    setShow(false);
                }, 3000);
            }
    return () => clearTimeout(timer); 
        },[show]);

        const loginHandler=async (e)=>{
            e.preventDefault();
            const user=await axios.post("http://127.0.0.1:8000/api/login",{email,password});
            if(user.data.access){
                login(email, user.data.access, user.data.refresh); 
                nav('/result');
            }
            else{
                setMsg(user.data.error);
                setShow(true);
            }

        };

        return(
            <div>
                {show && msg && (
                <p className="error">{msg}</p>
                )}

                <form onSubmit={loginHandler} className="login_css">
                    <h1>Login</h1>
                    <label>
                        <input type='email' placeholder="Enter email" onChange={(e)=>setEmail(e.target.value)}required/>
                    </label>
                    <label>
                        <input type='password' placeholder="Enter Password" onChange={(e)=>setPassword(e.target.value)}required/>
                        <div>
                    <p  onClick={() => nav('/forget')} style={{ color: "blue", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" ,textAlign:"left"}} >Forget Password?</p>
                    </div>
                    </label>
                    <button>Login</button>
                </form>
                <div>
                    <p style={{textAlign:"center"}}>Do you have an account ?  <span onClick={() => nav('/register')} style={{ color: "blue", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }} >Register</span></p>
                </div>
            </div>
        );
    }
    export default Login;