import Styles from "./Body.module.css"
import Title from "../Title/Title"
import List from "../List/List"



function Body(){

    return(

        <div className={Styles.container}> 
            <div className={Styles.caixa}>
                <Title></Title>
                <List></List>




            </div>
        </div>


    )


}


export default Body