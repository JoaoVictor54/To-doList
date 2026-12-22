







function Title(){
let month = new Date().getMonth
let day = new Date().getDay
let year = new Date().getFullYear

return(

    

    <div>
        <h1>My Tasks</h1>
        <p>{month}{day},{year}</p>

    </div>


)




}
export default Title