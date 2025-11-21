import {useState, useEffect} from 'react'

import Table from '../../components/commons/Table';
import { getMatrimoniosList } from '../../utils';

const ListaMatrimonios = () => {
  const matrimonioHeaders = [
    { label: "Acta N°", key: "acta_matrimonio" },
    { label: "Folio", key: "numero_folio" },
    { label: "Tomo", key: "numero_tomo" },
    { label: "F. Registro", key: "fecha_registro_mat" },
    { label: "Lugar Registro", key: "lugar_registro_mat" },
    { label: "F. Matrimonio", key: "fecha_matrimonio" },
    { label: "Hora Mat.", key: "hora_matrimonio" },
    { label: "Lugar Mat.", key: "lugar_matrimonio" },
    
    // --- CÓNYUGE 1 (C1) ---
    { label: "Cédula C1", key: "cedula_c1" },
    { label: "Nombre C1", key: "nombre1_c1" },
    { label: "Apellido C1", key: "apellido1_c1" },

    // --- CÓNYUGE 2 (C2) ---
    { label: "Cédula C2", key: "cedula_c2" },
    { label: "Nombre C2", key: "nombre1_c2" },
    { label: "Apellido C2", key: "apellido1_c2" },
];

    const MATRIMONIO_SEARCH_KEYS = [
    "acta_matrimonio", 
    "cedula_c1", 
    "cedula_c2", 
    "nombre1_c1",
    "nombre1_c2"
];

    const [matrimonios, setMatrimonios] = useState([]);
    const [loading, setLoading] = useState(null);
    const searchLabel = "Ingrese la Cédula o el Acta del Matrimonio";
    const title = "Lista de Matrimonios"

    useEffect(() => {
        async function fetchNacimientos() {
            try {
                const response = await getMatrimoniosList();
                console.log(response, 'respuesta')
                if (Array.isArray(response)) {
                    setMatrimonios(response);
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
        fetchNacimientos();
    }, []);



    return (
        <div>
            <Table
                title={title}
                headers={matrimonioHeaders}
                searchLabel={searchLabel}
                data={matrimonios}
                searchKeys={MATRIMONIO_SEARCH_KEYS} />
        </div>
    )
}

export default ListaMatrimonios