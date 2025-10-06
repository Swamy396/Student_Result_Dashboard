// import { useState } from "react";
// import axios from "axios";

// function Hash(){
//     const[regNo,setRegNo]=useState("");
//     const[resultData,setResultData]=useState(null);

//     const hashHandling=async (e)=>{
//         e.preventDefault();
//         try {
//             const response = await axios.post("http://127.0.0.1:8000/api/result", {"reg_no": regNo});
//             setResultData(response.data.user);
//         } catch (error) {
//             console.error("Error fetching result:", error);
//             setResultData(null); // Clear previous results on error
//         }

//     }

//     return(
//         <div>
//             <form onSubmit={hashHandling}>
//                 <label>
//                     <input type="text" placeholder="Enter Registration Number" onChange={(e)=>setRegNo(e.target.value)} />
//                 </label>
//                 <button type="submit">Get Result</button>
//             </form>
//             {resultData && (
//                 <div>
//                     <h2>Result for {resultData.name} ({resultData.reg_no})</h2>
//                     <p>Telugu: {resultData.telugu}</p>
//                     <p>English: {resultData.english}</p>
//                     <p>Maths: {resultData.maths}</p>
//                     <p>Computer Science: {resultData.computer_science}</p>
//                     <p>Physics: {resultData.physics}</p>
//                 </div>
//             )}
            
//         </div>
//     );
// }

// export default Hash;