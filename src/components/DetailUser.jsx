import { useParams } from "react-router";

export default function DetailUser() {

    const {id}  = useParams();
    console.log(id)
    return(
        <>
            <div>La page affiche : utilisateur n°{id}</div>
            <h6>Le type de la valeur reçu est : {typeof id}</h6>
        </>
    )
}