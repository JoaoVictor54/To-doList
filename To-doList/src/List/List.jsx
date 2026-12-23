import {useState} from "react"





function List(){

    
    let [strLista, setStrLista] = useState(["make the bed","brush the teeth","walk the dog"])

    let liLista = strLista.map((element,index)=> <div><input type="checkbox"/><li key={index}>{element}</li></div>)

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