import { useState, useEffect } from 'react'
import { getDefuncionesList } from '../../utils';
import Table from '../../components/commons/Table';

const ListaDefunciones = () => {

    const defuncionHeaders = [
        { label: "Acta Def.", key: "acta_defuncion" },
        { label: "Folio", key: "numero_folio" },
        { label: "Fecha Reg.", key: "fecha_registro_def" },
        { label: "Fecha Fall.", key: "fecha_fallecimiento" },
        { label: "Causa", key: "causa" },
        { label: "Lugar Reg.", key: "lugar_registro_def" },

        { label: "Cédula Fall.", key: "cedula_fallecido" },
        { label: "Nombre Fall.", key: "nombre1_fallecido" },
        { label: "Apellido Fall.", key: "apellido1_fallecido" },
        { label: "F. Nac. Fall.", key: "fecha_nacimiento_fallecido" },

        { label: "Cédula Decl.", key: "cedula_declarante" },
        { label: "Nombre Decl.", key: "nombre1_declarante" },
        { label: "Apellido Decl.", key: "apellido1_declarante" },
        { label: "Relación", key: "relacion_con_fallecido" },

        // --- Padres (Opcional) ---
        { label: "Cédula Madre", key: "cedula_madre" },
        { label: "Nombre Madre", key: "nombre1_madre" },
        { label: "Nombre Padre", key: "nombre1_padre" },
    ];

    const [defuncinoes, setDefunciones] = useState([]);

    useEffect(() => {
        async function getDefunciones() {
            const response = await getDefuncionesList()
            setDefunciones(response)
        }

        getDefunciones()

    }, [])

    const DEFUNCION_SEARCH_KEYS = [
        "acta_defuncion",
        "cedula_fallecido",
        "cedula_declarante",
        "nombre1_fallecido",
        "apellido1_fallecido",
    ];

    const title = "Listado de Defunciones"

    return (
        <div>
            <Table
                headers={defuncionHeaders}
                searchKeys={DEFUNCION_SEARCH_KEYS}
                data={defuncinoes}
                title={title}
            />
        </div>
    )
}

export default ListaDefunciones