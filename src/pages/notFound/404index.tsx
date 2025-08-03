import { Link } from "react-router-dom"

export function NotFound(){
    return(
        <div>
            <h1 
            className="text-white  text-3xl text-center items-center justify-center">
                Essa página não existe, clique <Link to="/"><h2 className="text-blue-500">aqui</h2></Link> para retornar...
            </h1>
        </div>
    )
}