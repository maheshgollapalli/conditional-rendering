import { useState } from "react"

function Component(){
   const [name,setName] =useState("mahesh")
    
    return(
        <>
            {name}
        </>
    )
}
export default Component