
import React from "react";
import API from "../components/api";
import UserDetails from "./UserDetails";

function AdminDashboard() {

    const [complaints, setComplaints] = React.useState([]);

    const getComplaints = async () => {

        try {

            const response = await API.get("/api/complaint/all");

            if (response.data.success === true) {
                setComplaints(response.data.data);
            }

        } catch (error) {
            console.log("Admin Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
                Admin Dashboard
            </h1>

            {/* USER DETAILS */}
            <div className="bg-white p-5 rounded-lg shadow-md mb-6">
                <UserDetails />
            </div>

            {/* GET ALL COMPLAINTS */}
            <div className="text-center mb-5">
                <button
                    onClick={getComplaints}
                    className="bg-red-500 text-white px-5 py-2 rounded-md"
                >
                    Get All Complaints
                </button>
            </div>

            {/* COMPLAINTS TABLE */}
            <div className="bg-white p-5 rounded-lg shadow-md overflow-x-auto">

                <table className="w-full border-collapse border">

                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-3">S.NO</th>
                            <th className="border p-3">Title</th>
                            <th className="border p-3">Description</th>
                            <th className="border p-3">Category</th>
                            <th className="border p-3">Location</th>
                            <th className="border p-3">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {complaints.map((complaint, index) => (
                            <tr key={complaint._id}>

                                <td className="border p-3">
                                    {index + 1}
                                </td>

                                <td className="border p-3">
                                    {complaint.title}
                                </td>

                                <td className="border p-3">
                                    {complaint.description}
                                </td>

                                <td className="border p-3">
                                    {complaint.category}
                                </td>

                                <td className="border p-3">
                                    {complaint.location}
                                </td>

                                <td className="border p-3">
                                    <select
                                        value={complaint.status}
                                        onChange={(e) => {
                                            const updatedComplaints =
                                                complaints.map((item) => {
                                                    if (item._id === complaint._id) {
                                                        return {
                                                            ...item,
                                                            status: e.target.value
                                                        };
                                                    } else {
                                                        return item;
                                                    }
                                                });

                                            setComplaints(updatedComplaints);
                                        }}
                                        className="border p-2 rounded"
                                    >
                                        <option value="Pending">
                                            Pending
                                        </option>

                                        <option value="In Progress">
                                            In Progress
                                        </option>

                                        <option value="Resolved">
                                            Resolved
                                        </option>

                                    </select>
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    );
}

export default AdminDashboard;
