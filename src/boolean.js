

 export function Boolean({value,num,obj}) {
   let {values,nums}=obj
   
    return( 
   <div>
    {(value) ? <h1>yes</h1> : <h1>No</h1>}
    <h1>{num}</h1>
    
   </div>
          
  )
 }