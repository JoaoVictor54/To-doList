import { useEffect, useState } from "react";








function Title(){

let day =  new Date().getDate().toString();
let year = new Date().getFullYear().toString();

let month = new Date().toLocaleString("en-US",{month:"long"})






return(
    
    

    <div>
        <h1>My Tasks</h1>
        <p>{month} {day}, {year}</p>
        
    </div>


)




}
export default Title