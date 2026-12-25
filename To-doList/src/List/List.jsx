import {useEffect, useState} from "react"
import styles from "./List.module.css"




function List(){

    let [aba,setAba] = useState("all")
    let [strLista, setStrLista] = useState(["make the bed","brush the teeth","walk the dog"])

    let [liLista,setLiLista] = useState(strLista.map((element,index)=> <div><input id={"i"+index} type="checkbox" onClick={()=>checked(element,index)} /><li key={index} id={index}>{element}</li></div>))
    let [all,setAll] = useState([])
    useEffect(()=>{
        setLiLista(strLista.map((element,index)=> <div><input type="checkbox" onClick={()=>checked(element,index)} /><li key={index} id={index}>{element}</li></div>))
        setAll([...liLista])
    },[strLista])
    let [Done,setDone] = useState([])    
    

    

    function checked(ele,ind){
        let palavra = document.getElementById(ind)
        let input = document.getElementById("i"+ind)
        
        palavra.className === styles.checked? (palavra.className = "") :  (palavra.className = styles.checked)
        
        if (palavra.className == styles.checked){
        
            setDone( d => [<div><li className={styles.checked}key={ind} id={ind}>{ele}</li></div>, ...d])
        }
        else{
            setDone(Done.filter((element)=> element !== <div><li className={styles.checked}key={ind} id={ind}>{ele}</li></div>))
        }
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

    function onlyDone(){
    
        setAba("done")
        
    }
    function onlyAll(){
        setAba("all")
    }
    function onlyToDo(){
        setLiLista(Done)
    }



    return(
        <>
        <div className="Buttons-container">
            <button onClick={onlyAll}>All</button>
            <button >To do</button>
            <button onClick={onlyDone}>Done</button>
        </div>




        <div style={{ display: aba === "all" ? "block" : "none" }}>
            {all}
        </div>
        <div style={{ display: aba === "done" ? "block" : "none" }}>
            {Done}
        </div>

         <br />
        <input type="text" id="input" /> <button onClick={add}>Add</button><button onClick={remove}>Remove</button>
        </>
            


    )


}
export default List