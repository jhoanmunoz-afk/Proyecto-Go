import { Routes, Route, Navigate } from 'react-router-dom';
import LoginVistas from '../vistas/LoginVistas';
import RegistroVistas from '../vistas/RegistroVistas';
import InicioVistas from '../vistas/InicioVistas'

export default function AppRutas() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<LoginVistas />} /> 

      <Route path="/registro" element={<RegistroVistas />} />
      
      <Route path="/inicio" element={<InicioVistas />} /> 

    </Routes>
  );
}