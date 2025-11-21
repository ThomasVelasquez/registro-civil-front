import {useState, useEffect}from 'react'
import { getEmpleadosList } from '../../utils';
import Table from '../../components/commons/Table';

const ListaEmpleados = () => {
  const empleadoHeaders = [
    { label: "Nro. Empleado", key: "numero_empleado" },
    { label: "Oficina Reg.", key: "oficina_registro" },
    { label: "Resolución", key: "numero_resolucion" },
    { label: "F. Resolución", key: "fecha_resolucion" },
    { label: "Gaceta", key: "numero_gaceta" },
    { label: "F. Gaceta", key: "fecha_gaceta" },

    { label: "Cédula", key: "cedula" },
    { label: "Nombre", key: "primer_nombre" },
    { label: "S. Nombre", key: "segundo_nombre" },
    { label: "Apellido", key: "primer_apellido" },
    { label: "S. Apellido", key: "segundo_apellido" },
  ];

  const EMPLEADO_SEARCH_KEYS = [
    "numero_empleado",
    "cedula", 
    "primer_nombre",
    "primer_apellido"
];

  const title = "Listado de Empleados";
  const searchLabel = "Ingrese la Cédula del empleado o el numero de empleado";

  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEmpleados() {
      try {
        const response = await getEmpleadosList();
        if (Array.isArray(response)) {
          setEmpleados(response);
        } else {
          throw new Error("El API no devolvió un array de ciudadanos.");
        }
      } catch (e) {
        console.error("Fallo la carga de datos:", e);
        setError(`Error al cargar los datos: ${e.message}.`);
      } finally {
        setLoading(false);
      }
    }
    fetchEmpleados();
  }, []);

  return (
    <div className="container mt-4">

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="container mt-4">
        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p>Cargando datos...</p>
          </div>
        ) : (
          <Table
            title={title}
            searchLabel={searchLabel}
            headers={empleadoHeaders}
            data={empleados}
            searchKeys={EMPLEADO_SEARCH_KEYS}
          />
        )}
      </div>
    </div>
  )
}

export default ListaEmpleados