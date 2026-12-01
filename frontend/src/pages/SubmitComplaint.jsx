
import { useForm } from "react-hook-form";
import API from "../components/api";

function SubmitComplaint() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {

        try {

            const email = localStorage.getItem("email");

            const response = await API.post("/api/complaint/submit", {
                ...data,
                email
            });

            if (response.data.success === true) {
                alert("Complaint submitted successfully!");
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log("Complaint Error:", error.response?.data || error.message);
            alert("Complaint submission failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md">

                <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
                    Submit Complaint
                </h1>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <div className="mb-4">
                        <label className="block mb-2">Complaint Title</label>

                        <input
                            type="text"
                            placeholder="Enter complaint title"
                            {...register("title", { required: "Title is required" })}
                            className="w-full border p-2 rounded-md"
                        />

                        {errors.title && (
                            <p className="text-red-500 text-sm">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2">Description</label>

                        <input type = "text"
                            placeholder="Describe your complaint"
                            {...register("description", { required: "Description is required" })}
                            className="w-full border p-2 rounded-md"
                        />

                        {errors.description && (
                            <p className="text-red-500 text-sm">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2">Category</label>

                        <select
                            {...register("category", { required: "Select a category" })}
                            className="w-full border p-2 rounded-md"
                        >
                            <option value="">Select Category</option>
                            <option value="Road">Road</option>
                            <option value="Water">Water</option>
                            <option value="Electricity">Electricity</option>
                            <option value="Garbage">Garbage</option>
                        </select>

                        {errors.category && (
                            <p className="text-red-500 text-sm">
                                {errors.category.message}
                            </p>
                        )}
                    </div>

                    <div className="mb-5">
                        <label className="block mb-2">Location</label>

                        <input
                            type="text"
                            placeholder="Enter location"
                            {...register("location", { required: "Location is required" })}
                            className="w-full border p-2 rounded-md"
                        />

                        {errors.location && (
                            <p className="text-red-500 text-sm">
                                {errors.location.message}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-red-600"
                    >
                        Submit Complaint
                    </button>

                </form>

            </div>
        </div>
    );
}

export default SubmitComplaint;
