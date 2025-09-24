import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Panel de Usuario</h1>
      <p>Bienvenido, {user?.email}</p>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  );
}
