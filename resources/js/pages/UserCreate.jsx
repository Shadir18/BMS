import { useState } from "react"
import UserForm from "../components/forms/UserForm";
import { Link } from "react-router-dom";

const UserCreate = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-sm">
                <div className="card-header">
                    <h4>Create User</h4>
                </div>

                <div className="card-body" >
                    <UserForm
                        formData={formData}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />
                </div>

                <Link to="/users/create" className="btn btn-primary">
                    view users
                </Link>
            </div>

        </div>
    );
};

export default UserCreate;