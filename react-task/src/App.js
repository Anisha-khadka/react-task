import Contact from "./Components/Contact"
import './App.css'
import ContactAdder from "./Components/ContactAdder"
import { useState } from "react"
const App=()=>{

const getContact=JSON.parse(localStorage.getItem("Contacts"));
const [contact,setContact]=useState(getContact?getContact:[]);

  
   const addContactData=(a)=>{
    const updatecontact=[a,...contact]
    setContact(updatecontact);
    localStorage.setItem("Contacts",JSON.stringify(updatecontact))


 }

 const clearData=()=>{
  localStorage.clear()
  setContact([])
 }


 

  return(
  <>
  <div className="contact_adder">
 <ContactAdder onContactAdded={addContactData}  />

  </div>
  <div className="contact_list" >
    <h1 style={{color:"white"}}>Contact List:</h1>

  {contact.map((data)=>(
    <Contact key={data.id}data={data} />
  ))}
<button onClick={clearData}>Delete Data</button>
  </div>
  </>
  )
}

export default App;
