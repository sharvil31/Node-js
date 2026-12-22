import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./UsersPage.css";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [userName, setUserName] = useState("Guest User");
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState("User");

  const navigate = useNavigate();

  const logoutUser = async (user) => {
    const { id, email, role } = user;
    console.log(user);
    if (userRole === "Manager" && role === "Admin") {
      alert("You are not authorized to logout this user");
      return;
    }
    const isLogoutConfirmed = confirm(`You are about to logout ${email}.`);
    if (!isLogoutConfirmed) return;
    try {
      const response = await fetch(`${BASE_URL}/users/${id}/logout`, {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        console.log("Logged out successfully");
        fetchUsers();
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const deleteUser = async (user) => {
    const { id, email } = user;
    console.log(user);

    if (userEmail === email) {
      alert("You are not allowed to delete yourself");
      return;
    }

    const isDeleteConfirmed = confirm(`You are about to delete ${email}.`);
    if (!isDeleteConfirmed) return;
    try {
      const response = await fetch(`${BASE_URL}/users/${id}/delete`, {
        method: "DELETE",
        credentials: "include",
      });
      if (response.ok) {
        console.log("User deleted successfully");
        fetchUsers();
      } else {
        console.error("Delete failed");
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  async function fetchUser() {
    try {
      const response = await fetch(`${BASE_URL}/user`, {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        // Set user info if logged in
        setUserName(data.name);
        setUserRole(data.role);
        setUserEmail(data.email);
      } else if (response.status === 401) {
        navigate("/login");
      } else {
        // Handle other error statuses if needed
        console.error("Error fetching user info:", response.status);
      }
    } catch (err) {
      console.error("Error fetching user info:", err);
    }
  }

  async function fetchUsers() {
    try {
      const response = await fetch(`${BASE_URL}/users`, {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else if (response.status === 403) {
        navigate("/");
      } else if (response.status === 401) {
        navigate("/login");
      } else {
        // Handle other error statuses if needed
        console.error("Error fetching users data:", response.status);
      }
    } catch (err) {
      console.error("Error fetching users data:", err);
    }
  }

  useEffect(() => {
    fetchUsers();
    fetchUser();
  }, []);

  return (
    <div className="users-container">
      <h1 className="title">All Users</h1>
      <h4>
        {userName}: {userRole}
      </h4>
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th></th>
            {userRole === "Admin" && <th></th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.isLoggedIn ? "Logged In" : "Logged Out"}</td>

              <td>
                <button
                  className="logout-button"
                  onClick={() => logoutUser(user)}
                  disabled={!user.isLoggedIn}
                >
                  Logout
                </button>
              </td>
              {userRole === "Admin" && (
                <td>
                  <button
                    className="delete-button"
                    onClick={() => deleteUser(user)}
                    disabled={user.email === userEmail}
                    title={
                      user.email === userEmail && "You cannot delete yourself"
                    }
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
