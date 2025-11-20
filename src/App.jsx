import { useState } from "react"
import College from "./College"
import { SubjectContext } from "./CreateContext"

function App() {
  const[subject,setSubject]=useState("English")
 
  return (
    <div style={{backgroundColor:"Yellow",padding:10}}>
    <SubjectContext.Provider value={subject}>
      <select defaultValue={subject} onChange={(event)=>setSubject(event.target.value)}>
        <option value="">Select Subject</option>
        <option value="Maths">Maths</option>
        <option value="History">History</option>
        <option value="English">English</option>
      </select>
    <h1>Context API</h1>
    <button onClick={()=>setSubject("")}>Clear Subject</button>
    <College/>
    </SubjectContext.Provider>
    </div>
  )
}

export default App
