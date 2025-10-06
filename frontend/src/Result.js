import React, { useState } from 'react';
import axios from 'axios';
import './Result.css';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

function Result(){
  const [roll,setRoll]=useState("");
  const[result,setResult]=useState("");
  const[error,setError]=useState("");
  const { getAccessToken, logout } = useAuth();
  const nav=useNavigate();

  const resulthanlding=async (e)=>{
    e.preventDefault();
    try{
    const accessToken = getAccessToken();
    const config = {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        },
        params:{ reg_no: roll }
    };
    const response=await axios.get("http://127.0.0.1:8000/api/result", config);
    if(response.data.user){
      setResult(response.data.user);
      setRoll("");
    }
    else{
      setError(response.data.error);
    }
  }
  catch (err){
    if (err.response && err.response.status === 401) {
      const detail = err.response.data.detail;
      const tokenMessage = err.response.data.messages?.[0]?.message;
      if(tokenMessage =="Token is invalid"){
        alert(
          'Please login to see the result'
        );
        logout(); // Call logout
        nav("/");
      }
      else{
        alert(
          `Session issue: ${tokenMessage || detail}. Please login again.`
        );
        logout(); // Call logout
        nav("/");
      }
      }
  }

  };
  return(
    <div className="result-container">
      <form onSubmit={resulthanlding} className="result-form">
        <label>
          <input type="text" value={roll}onChange={(e)=>setRoll(e.target.value)} className="roll-input"/>
        </label>
        <button className="submit-button">Get Result</button>
      </form>
      {result && (
        <div className="result-display">
          <table className="student-info-table">
            <tr>
              <td>Name</td>
              <td>{result.name}</td>
            </tr>
            <tr>
              <td>Roll Number</td>
              <td>{result.reg_no}</td>
            </tr>
            <tr>
              <td>Result</td>
              <td>{result.result}</td>
            </tr>
          </table>
          <table className="subject-marks-table">
            <thead>
              <td>Subject</td>
              <td>Total Marks</td>
              <td>Otrained Marks</td>
              <td>Pass or Fail</td>
            </thead>
            <tbody>
              <td>Telugu</td>
              <td>100</td>
              <td>{result.telugu}</td>
              <td>{result.telugu >=35 ?(<p className="pass">Pass</p>): (<p className="fail">Fail</p>)}</td>
            </tbody>
            <tbody>
              <td>English</td>
              <td>100</td>
              <td>{result.english}</td>
              <td>{result.english<35 ? (<p className="fail">Fail</p>):<p className="pass">Pass</p>}</td>
            </tbody>
            <tbody>
              <td>Maths</td>
              <td>100</td>
              <td>{result.maths}</td>
              <td>{result.maths<35 ? (<p className="fail">Fail</p>):<p className="pass">Pass</p>}</td>
            </tbody>
            <tbody>
              <td>Computer Science</td>
              <td>100</td>
              <td>{result.computer_science}</td>
              <td>{result.computer_science<35 ? (<p className="fail">Fail</p>):<p className="pass">Pass</p>}</td>
            </tbody>
            <tbody>
              <td>Physics</td>
              <td>100</td>
              <td>{result.physics}</td>
              <td>{result.physics<35 ? (<p className="fail">Fail</p>):<p className="pass">Pass</p>}</td>
            </tbody>
          </table>
          <table className="total-marks-table">
             <tbody>
              <td>Total Marks</td>
              <td>500</td>
              <td>{result.telugu+result.english+result.maths+result.computer_science + result.physics}</td>
            </tbody>
          </table>
          
          </div>
       )}


      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
export default Result;

