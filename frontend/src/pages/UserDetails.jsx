
import { useState } from "react";
import API from "../components/api";

function UserDetails() {

    const [userdata, setUserdata] = useState([]);

    const getdata = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/user/getusers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.success === true) {
                setUserdata(response.data.data);
            }

        } catch (error) {
            console.log("Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h2 className="text-2xl font-bold mb-5">
                User Details
            </h2>

            <div className="text-right mb-5">
                <button
                    onClick={getdata}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
                >
                    Get Users
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-indigo-600 text-white">
                        <tr>
                            <th className="p-4">S.NO</th>
                            <th className="p-4">User ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                           
                        </tr>
                    </thead>

                    <tbody>
                        {userdata.map((user, index) => (
                            <tr key={user._id} className="border-b">

                                <td className="p-4">
                                    {index + 1}
                                </td>

                                <td className="p-4">
                                    {user._id}
                                </td>

                                <td className="p-4">
                                    {user.name}
                                </td>

                                <td className="p-4">
                                    {user.email}
                                </td>

                               

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default UserDetails;
