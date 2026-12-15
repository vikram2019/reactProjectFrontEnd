import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";


function UpdateUser () {

    const { id } = useParams();
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [age, setAge] = useState();

    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3000/api/getUser/'+id)
        .then(result => {
            setName(result.data.employeeDetail.employee_name);
            setEmail(result.data.employeeDetail.employee_email);
            setAge(result.data.employeeDetail.employee_age);
        })
        .catch(err => console.log(err));
    }, []);

    const updateRecords = (e) => {
        e.preventDefault();
        axios.put('http://localhost:3000/api/updateEmployee/'+id, {name, email, age})
        .then(result => {
            navigate('/');
        })
        .catch(err => console.log(err));
    }

    return (
         <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-3">
                <form action="" onSubmit={updateRecords}>
                    <h2>Update User</h2>
                    <div className="mb-2">
                        <label htmlFor="">Name</label>
                        <input type="text" placeholder="Enter Name" className="form-control" value={name}
                        onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Email</label>
                        <input type="text" placeholder="Enter Email" className="form-control" value={email}
                        onChange={(e) => setEmail(e.target.value)}/>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Age</label>
                        <input type="text" placeholder="Enter Age" className="form-control" value={age}
                        onChange={(e) => setAge(e.target.value)}/>
                    </div>
                    <button className="btn btn-success">Update</button>
                </form>
            </div>
       </div>
    )
}

export default UpdateUser;