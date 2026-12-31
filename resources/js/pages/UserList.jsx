import { Link } from "react-router-dom";

const UserList = () => {
    return (
        <div className="container mt-5">

            <h2>User List</h2>

            <Link to="/users/create" className="btn btn-success">
                Create User
            </Link>

        </div>
    );
};

export default UserList;