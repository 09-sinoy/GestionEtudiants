import { Link } from "react-router"

export default function NotFound() {
    return(
        <>
            <h1>404</h1>
            <p className="alert alert-danger">Page introuvable</p>
            <Link to={`/`}>Retour à l'accueil</Link>
        </>
    )
}