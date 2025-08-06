import { useState } from "react";



const ContactAdder=(props)=>{
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [loc,setLoc]=useState('');

    const onClickHandler=()=>{
    const contactData={
      id:Math.random(),
      name:name,
      phone:phone,
      loc:loc
    };
    props.onContactAdded(contactData);
  }


  


    return(
        <>
        <h1>Contact_Adder</h1>
         <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)}/>
  <input type="number" placeholder="phone no." value={phone} onChange={(e)=>setPhone(e.target.value)}/>
  <input type="text" placeholder="location" value={loc} onChange={(e)=>setLoc(e.target.value)}/>
  <button onClick={onClickHandler}>Submit</button>
  
 
        </>
    )

}
export default ContactAdder;