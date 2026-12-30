import { useEffect, useState } from "react"
import { Link } from "react-router";

export default function  ListeUsersFetch() {
    
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => setUsers(data))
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
            <div className="table-responsive">
                <h1>Listes des utilisateurs</h1>
                <table className="table table-striped table-hover table-bordered align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Nom</th>
                            <th scope="col">Email</th>
                            <th scope="col">Ville</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user => (
                            <tr key={user.id}>
                                <td> {user.id} </td>
                                <td> {user.name} </td>
                                <td> {user.email} </td>
                                <td> {user.address.city} </td>
                                <td className="text-center"><Link to={`/users/${user.id}`} className="btn btn-primary btn-sm">Details</Link></td>
                            </tr>
                        )))}
                    </tbody>
                </table>
            </div>
        </>
    )
}