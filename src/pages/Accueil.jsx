import { Link } from "react-router"

export default function Accueil() {
    return(
        <>
            <div className="p-5 mb-4 bg-light rounded-3">
                <h1>Bienvenue!</h1>
                <p>Ici on apprend react</p>
                <Link to={`/fetch`} className="btn btn-primary">Voir avec fetch</Link><br /><br />
                <Link to={`/axios`} className="btn btn-outline-primary">Voir avec axios</Link>
            </div>
        </>
    )
}