import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/Login";
import CadastroUsuario from "./pages/CadastroUsuario";
import Series from "./pages/Series";
import Layout from "./components/Layout/Layout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<CadastroUsuario />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/series" element={<Series />} />
        </Route>
      </Route>

      <Route path="*" element={<Login />} />
    </Routes>
  );
}