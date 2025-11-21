import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import CiudadanosPage from '../features/Ciudadanos/CiudadanosPage';
import NacimientoPage from '../features/Nacimientos/NacimientoPage';
import NacimientoRegister from '../features/Nacimientos/NacimientosRegister';
import HomePage from '../features/Home/homePage';
import ListaCiudadanos from '../features/Ciudadanos/ListaCiudadanos';
import CiudadanosRegister from '../features/Ciudadanos/CiudadanosRegister';
import CiudadanosUpdate from '../features/Ciudadanos/CiudadanosUpdate';
import ListaNacimientos from '../features/Nacimientos/ListaNacimientos';
import ListaMatrimonios from '../features/Matrimonios/ListaMatrimonios';
import ListaEmpleados from '../features/empleados/ListaEmpleados';
import ListaDivorcios from '../features/Divorcios/ListaDivorcios';
import ListaDefunciones from '../features/Defunciones/ListaDefunciones';
import NacimientosUpdate from '../features/Nacimientos/NacimientosUpdate';
import MatrimoniosPage from '../features/Matrimonios/MatrimoniosPage';
import EmpleadosPage from '../features/empleados/EmpleadosPage';
import EmpleadoRegister from '../features/empleados/EmpleadoRegister';
import MatrimoniosRegister from '../features/Matrimonios/MatrimoniosRegister';
import DivorcioPage from '../features/Divorcios/DivorcioPage';
import DivorcioRegister from '../features/Divorcios/DivorcioRegister';
import DefuncionesRegister from '../features/Defunciones/DefuncionesRegister';
import DefuncionesPage from '../features/Defunciones/DefuncionesPage';
import DefuncionUpdate from '../features/Defunciones/DefuncionUpdate';
import MatrimoniosUpdate from '../features/Matrimonios/MatrimoniosUpdate';
import DivorciosUpdate from '../features/Divorcios/DivorciosUpdate';
import MatrimonioCertificadoScreen from '../features/Matrimonios/MatrimonioCertificadoScreen';
import ListaReportes from '../features/Reportes/ListaReportes';

const NotFound = () => <h1>404: Página no encontrada</h1>;

const appRoutes = [
  {
    path: '/',
    element: <HomePage />,
  },
  /* Ciudadanos */
  {
    path: 'ciudadanos',
    element: <CiudadanosPage />,
  },
  {
    path: 'registrar-ciudadano',
    element: <CiudadanosRegister />,
  },
  {
    path: 'ciudadanos-lista',
    element: <ListaCiudadanos />,
  },
  {
    path: 'actualizar-ciudadano',
    element: <CiudadanosUpdate />,
  },

  /* Nacimientos */
  {
    path: 'nacimientos',
    element: <NacimientoPage />,
  },
  {
    path: 'registrar-nacimientos',
    element: <NacimientoRegister />,
  },
  {
    path: 'nacimientos-lista',
    element: <ListaNacimientos />,
  },
  {
    path: 'actualizar-nacimientos',
    element: <NacimientosUpdate/>,
  },
  /* MATRIMONIOS */
  {
    path: 'matrimonios',
    element: <MatrimoniosPage />,
  },
  {
    path: 'matrimonios-lista',
    element: <ListaMatrimonios />,
  },
  {
    path: 'registrar-matrimonios',
    element: <MatrimoniosRegister />,
  },
  {
    path: 'actualizar-matrimonios',
    element: <MatrimoniosUpdate />,
  },
  {
    path: 'matrimonios-certificados',
    element: <MatrimonioCertificadoScreen/>,
  },
  /* EMPLEADOS */
  {
    path: 'empleados-lista',
    element: <ListaEmpleados />,
  },
  
  {
    path: 'defunciones-lista',
    element: <ListaDefunciones />,
  },
  /* EMPLEADOS */
  {
    path: 'empleados',
    element: <EmpleadosPage />,
  },
  {
    path: 'empleados-lista',
    element: <ListaEmpleados />,
  },
  {
    path: 'registrar-empleado',
    element: <EmpleadoRegister/>,
  },
  /* DIVORCIOS */
  {
    path: 'divorcios',
    element: <DivorcioPage />,
  },
  {
    path: 'registrar-divorcio',
    element: <DivorcioRegister/>,
    
  },
  {
    path: 'divorcios-lista',
    element: <ListaDivorcios />,
  },
  {
    path: 'actualizar-divorcios',
    element: <DivorciosUpdate/>,
  },
  /* DEFUNCIONES */
  {
    path: 'defunciones',
    element: <DefuncionesPage/>,
  },
  {
    path: 'registrar-defunciones',
    element: <DefuncionesRegister/>,
  },
  {
    path: 'lista-defunciones',
    element: <ListaDefunciones/>,
  },
  {
    path: 'actualizar-defunciones',
    element: <DefuncionUpdate/>,
  },
  {
    path: 'reportes',
    element: <ListaReportes/>,
  },


];

export const RouterConfig = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {appRoutes.map((route, index) => (
          <Route
            key={index}
            path={route.path}
            element={route.element}
            index={route.path === '/'}
          />
        ))}

        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
};