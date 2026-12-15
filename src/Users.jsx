import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from 'react-router-dom';

function Users () {

    const [users, setUsers] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/api/')
        .then((result) => {
            // console.log('result ======>', result)
            setUsers(result.data.employList);   
        }).catch((err) => {
            console.log(err);
        });
    }, [])

    const handleDelete = (id) => {
        axios.delete('http://localhost:3000/api/deleteUser/'+id)
        .then(res => {
            console.log(res)
            window.location.reload();
        })
        .catch(err => console.log(err));
    }

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-3">
                <Link to = "/create" className="btn btn-success">Add +</Link>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user) => (
                                 <tr key={user._id}>
                                    <td>{user.employee_name}</td>
                                    <td>{user.employee_email}</td>
                                    <td>{user.employee_age}</td>
                                    <td>
                                        <Link to={`/update/${user._id}`} className="btn btn-success">Update</Link> 
                                        <button className="btn btn-danger" onClick={(e) => handleDelete(user._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Users;