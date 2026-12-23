import {useState} from "react"
import styles from "./List.module.css"




function List(){

    
    let [strLista, setStrLista] = useState(["make the bed","brush the teeth","walk the dog"])

    let liLista = strLista.map((element,index)=> <div><input type="checkbox" onClick={()=>checked(index)} /><li key={index} id={index}>{element}</li></div>)



    function checked(ind){
        let palavra = document.getElementById(ind)
        
        palavra.className == styles.checked? (palavra.className = "") :  (palavra.className = styles.checked)


    }
    function add(){
        let input = document.getElementById("input");

        setStrLista([...strLista,input.value])
        input.value = ""
    }
    function remove(){
        let input = document.getElementById("input");
        setStrLista(strLista.filter((element, index)=> element !== input.value))
        input.value = ""

    }



    return(
        <>
        <div className="Buttons-container">
            <button>All</button><button>To do</button><button>Done</button>
        </div>




        {liLista}
         <br />
        <input type="text" id="input" /> <button onClick={add}>Add</button><button onClick={remove}>Remove</button>
        </>
            


    )


}
export default List