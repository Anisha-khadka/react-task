const Contact=(props)=>{
return(
    <>
         {props.data.name}
     <br/>
    {props.data.phone}
     <br/>
     {props.data.loc}
    <hr/>
    </>
)
}
export default Contact