import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router";

export default function ListeUsersAxios() {
    
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(res => setUsers(res.data))
        .catch((err) => {
            if (err) {
                setError(err.message);
            }
        })
        .finally(() => setLoading(false));
    }, [])

    if (loading) {
        return (
            <div className="d-flex justify-content-center my-4">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Chargement...</span>
                </div>
            </div>
        );
    }
    if (error) {
        return <div className="alert alert-danger">Erreur : {error}</div>;
    }

    return(
        <>
            <div className="container py-3">
                <h1 className="mb-4">Listes des utilisateurs</h1>
                <div className="row row-cols-1 row-cols-md-3 g-3">
                    {users.map(user => (
                        <div className="col" key={user.id}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body d-flex flex-column">
                                    <div className="mb-2">
                                        <h5 className="card-title mb-0"> {user.name} </h5>
                                        <span className="badge text-bg-dark"> {user.username} </span>
                                    </div>
                                    <p className="card-text text-muted mb-1">📧 {user.email} </p>
                                    <p className="card-text mb-4">🏙️ {user.address.city} </p>
                                    <div className="mt-auto">
                                        <Link to={`/users/${user.id}`} className="btn btn-primary btn-sm"> Voir les profils</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}