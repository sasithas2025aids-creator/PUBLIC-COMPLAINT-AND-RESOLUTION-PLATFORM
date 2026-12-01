
import React from "react";
import API from "../components/api";

function MyComplaints() {

    const [complaints, setComplaints] = React.useState([]);

    const getComplaints = async () => {

        try {

            const response = await API.get("/api/complaint/mycomplaints");

            if (response.data.success === true) {
                setComplaints(response.data.data);
            }

        } catch (error) {
            console.log("Complaint Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
                My Complaints
            </h1>

            <div className="text-center mb-5">
                <button
                    type="button"
                    onClick={getComplaints}
                    className="bg-red-500 text-white px-5 py-2 rounded-md"
                >
                    Get My Complaints
                </button>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-md overflow-x-auto">

                <table className="w-full border-collapse border">

                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-3">S.NO</th>
                            <th className="border p-3">Title</th>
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
                                    {complaint.category}
                                </td>

                                <td className="border p-3">
                                    {complaint.location}
                                </td>

                                <td className="border p-3">
                                    {complaint.status}
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

                <h3 className="font-bold mt-4">
                    Total Complaints: {complaints.length}
                </h3>

            </div>
        </div>
    );
}

export default MyComplaints;
