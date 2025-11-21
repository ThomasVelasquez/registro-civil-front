import { useState, useEffect } from "react"
import { getCiudadanosUrl } from "../../utils";
import Table from "../../components/commons/Table";

const ListaCiudadanos = () => {

    const ciudadanoHeaders = [
        { label: "Cédula", key: "cedula" },
        { label: "Primer Nombre", key: "primer_nombre" },
        { label: "Segundo Nombre", key: "segundo_nombre" },
        { label: "Primer Apellido", key: "primer_apellido" },
        { label: "Segundo Apellido", key: "segundo_apellido" },
        { label: "F. Nacimiento", key: "fecha_nacimiento" },
        { label: "Género", key: "genero" },
        { label: "Estado Civil", key: "estado_civil" },
        { label: "Profesion", key: "profesion" },
        { label: "Domicilio", key: "domicilio" },
    ];

    const CIUDADANO_SEARCH_KEYS = [
        "cedula",           // Campo clave para buscar
        "primer_nombre",    // Campo clave para buscar
        "segundo_nombre",
        "primer_apellido",
        "segundo_apellido"
    ];

    const title = "Listado de Ciudadanos";
    const searchLabel = "Ingrese la Cédula del ciudadano";

    const [ciudadanos, setCiudadanos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCiudadanos() {
            try {
                const response = await getCiudadanosUrl();
                if (Array.isArray(response)) {
                    setCiudadanos(response);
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
        fetchCiudadanos();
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
                        headers={ciudadanoHeaders}
                        data={ciudadanos}
                        searchKeys={CIUDADANO_SEARCH_KEYS}
                    />
                )}
            </div>
        </div>
    )
}

export default ListaCiudadanos;