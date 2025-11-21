import React, { useState, useEffect } from 'react'
import Table from '../../components/commons/Table';
import { getDivorciosList } from '../../utils';

const ListaDivorcios = () => {

    const divorcioHeaders = [
        { label: "N° Sen", key: "sentencia_divorcio" },
        { label: "N° Expe", key: "numero_expediente" }, 
        { label: "Asunto", key: "asunto_principal" },
        { label: "Motivo", key: "motivo" },
        { label: "Juzgado", key: "poder_judicial" },
        { label: "Fecha Sentencia", key: "fecha_sentencia" },
        { label: "Fecha Reg. Div.", key: "fecha_registro_div" },

        { label: "Acta Matrimonio", key: "acta_matrimonio" },
        { label: "Fecha Matrimonio", key: "fecha_matrimonio" },

        { label: "Cédula C1", key: "cedula_c1" },
        { label: "Nombre C1", key: "nombre1_c1" },
        { label: "Apellido C1", key: "apellido1_c1" },

        { label: "Cédula C2", key: "cedula_c2" },
        { label: "Nombre C2", key: "nombre1_c2" },
        { label: "Apellido C2", key: "apellido1_c2" },
    ];

    const DIVORCIO_SEARCH_KEYS = [
        "sentencia_divorcio",
        "numero_expediente",
        "acta_matrimonio",
        "cedula_c1",
        "cedula_c2",
    ];

    const title = "Lista de Divorcios"

    const [divorcios, setDivorcios] = useState([]);

    useEffect(() => {
      async function getAllDivorcios() {
        const response = await getDivorciosList()
        setDivorcios(response)
      }
    
      getAllDivorcios()
      
    }, [])
    


    return (
        <Table 
            searchKeys={DIVORCIO_SEARCH_KEYS}
            title={title}
            headers={divorcioHeaders}
            data={divorcios}
        />
    )
}

export default ListaDivorcios