import { useState, useEffect } from 'react'
import { getNacimientosList } from '../../utils';
import Table from '../../components/commons/Table';

const ListaNacimientos = () => {

    const nacimientosHeaders = [
        { label: "Acta N°", key: "acta_nacimiento" },
        { label: "Folio", key: "numero_folio" },
        { label: "Tomo", key: "numero_tomo" },
        { label: "Lugar Registro", key: "lugar_registro_nac" },
        { label: "Fecha Registro", key: "fecha_registro_nac" },
        { label: "Lugar Nac.", key: "lugar_nacimiento" },
        { label: "Hora Nac.", key: "hora_nacimiento" },
        { label: "Cert. Médico N°", key: "nro_certificado_medico" },

        // --- Datos del Ciudadano
        { label: "Cédula", key: "cedula" },
        { label: "Nombre", key: "primer_nombre" },
        { label: "S. Nombre", key: "segundo_nombre" },
        { label: "Apellido", key: "primer_apellido" },
        { label: "S. Apellido", key: "segundo_apellido" },
        { label: "F. Nacimiento", key: "fecha_nacimiento" },
        { label: "Género", key: "genero" },

        { label: "Documentos", key: "documentos_presentandos" },
    ];

    const NACIMIENTO_SEARCH_KEYS = [
        "acta_nacimiento",
        "cedula",
        "primer_nombre",
        "primer_apellido"
    ];

    const [nacimientos, setNacimientos] = useState([]);
    const [loading, setLoading] = useState(null);
    const searchLabel = "Ingrese la Cédula o el Acta del ciudadano";
    const title = "Lista de Nacimientos"

    useEffect(() => {
        async function fetchNacimientos() {
            try {
                const response = await getNacimientosList();
                console.log(response, 'respuesta')
                if (Array.isArray(response)) {
                    setNacimientos(response);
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
                headers={nacimientosHeaders}
                searchLabel={searchLabel}
                data={nacimientos}
                searchKeys={NACIMIENTO_SEARCH_KEYS} />
                
        </div>
    )
}

export default ListaNacimientos