import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error:", err));
  }, [id]);

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading user data...</p>;

  if (!user || !user.id)
    return <p className="text-center mt-10 text-red-500">User not found.</p>;

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold text-purple-600">User Information</h1>
      <div className="mt-4 bg-gray-50 p-4 rounded shadow inline-block text-left">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
      </div>
    </div>
  );
}

export default User;

