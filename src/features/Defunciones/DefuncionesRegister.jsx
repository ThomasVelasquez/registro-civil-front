import { useEffect, useState } from "react";
import { useForm } from "../../hooks/useForm";
import { createDefuncion, getEmpleadoId } from "../../utils";
import { getCiudadanoUrl } from "../../utils";

const DefuncionesRegister = () => {



    const [formValues, handleInputChange] = useForm({
        numero_folio: "",
        numero_tomo: "",
        fecha_registro_def: "",
        lugar_registro_def: "",
        numero_empleado: "",
        fecha_fallecimiento: "",
        lugar_fallecimiento: "",
        hora_fallecimiento: "",
        causa: "",
        forma: "",
        nro_certificado_def: "",
        fecha_expedicion_def: "",
        autoridad_expide_def: "",
        numero_mpps_autoridad_def: "",
        denominacion_dependencia_salud: "",
        relacion_con_fallecido: "",
    })

    const {
        numero_folio,
        numero_tomo,
        fecha_registro_def,
        lugar_registro_def,
        numero_empleado,
        fecha_fallecimiento,
        lugar_fallecimiento,
        hora_fallecimiento,
        causa,
        forma,
        nro_certificado_def,
        fecha_expedicion_def,
        autoridad_expide_def,
        numero_mpps_autoridad_def,
        denominacion_dependencia_salud,
        relacion_con_fallecido,

    } = formValues;

    const [id_empleado, setId_empleado] = useState();
    const [id_ciudadano, setId_Ciudadano] = useState();
    const [id_ciudadano_data, setId_Ciudadano_Data] = useState();
    const [id_ciudadanoC, setId_CiudadanoC] = useState();

    const [id_3, setId_3] = useState();
    const [id_4, setId_4] = useState();

    const [id_5, setId_5] = useState();
    const [id_6, setId_6] = useState();
    const [id_7, setId_7] = useState();

    const [validation, setValidation] = useState(false);
    const [message, setMessage] = useState(false);


    const [id_ciudadano_FM, setId_Ciudadano_FM] = useState();
    const [id_ciudadano_FP, setId_Ciudadano_PF] = useState();
    const [id_ciudadano_declarante, setId_Ciudadano_Declarante] = useState();
    const today = new Date().toISOString().split('T')[0];


    useEffect(() => {
        async function idEmpleado() {
            if (numero_empleado) {
                const id = await getEmpleadoId(numero_empleado);
                setId_empleado(id?.data?.id_empleado);
            }
        }

        idEmpleado();
    }, [numero_empleado])

    const data_Fallecido = async () => {
        // 1. Validar que la cédula (id_3) no esté vacía
        if (!id_3) {
            console.error("Debe ingresar la cédula del fallecido.");
            return;
        }

        try {
            const response = await getCiudadanoUrl(id_3);

            setId_Ciudadano_Data(response);
            setId_Ciudadano(response?.id_ciudadano);
            console.log(id_ciudadano, 'es este?')

        } catch (error) {
            console.error(error, 'Error al buscar datos del fallecido');
            setId_ciudadano(null); // Limpiar el ID si falla
        }
    }




    const data_conyugue = async () => {
        const response = await getCiudadanoUrl(id_7)
        setId_CiudadanoC(response)
    }

    const data_declarante = async () => {
        const response = await getCiudadanoUrl(id_4)
        setId_Ciudadano_Declarante(response)
        console.log(response, 'respuesta id4')
    }

    const data_ciudadanoFM = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_5)
            setId_Ciudadano_FM(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const data_ciudadanoFP = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_6)
            setId_Ciudadano_PF(response)

        } catch (error) {
            console.error(error, 'error');
        }
    }

    const send = async (e) => {
        e.preventDefault()
        try {
            const response = await createDefuncion(
                numero_folio, numero_tomo, fecha_registro_def, lugar_registro_def,
                id_empleado, id_ciudadano,
                fecha_fallecimiento, lugar_fallecimiento, hora_fallecimiento,
                causa, forma,
                nro_certificado_def, fecha_expedicion_def, autoridad_expide_def,
                numero_mpps_autoridad_def, denominacion_dependencia_salud,
                id_ciudadano_declarante?.id_ciudadano, relacion_con_fallecido,
                id_ciudadanoC?.id_ciudadano, id_ciudadano_FM?.id_ciudadano, id_ciudadano_FP?.id_ciudadano
            )
            setValidation(true)
            setMessage(response?.message)
        } catch (error) {

        }

        console.log(response, 'respuesta a validar')

    }


    return (
        <div className="container">

            <fieldset
                className="p-4 rounded-3 shadow mt-3"
                style={{ backgroundColor: '#212529', maxWidth: '1200px' }}
            >
                <h4 className="text-light mb-4 text-center">Registro de Acta de Defunción</h4>

                <h5 className="text-info">Datos de Registro</h5>
                <div className="row text-light mb-3 border-bottom pb-3 mb-4">

                    <div className="col-md-3">
                        <label htmlFor="numeroFolio" className="form-label">N° Folio</label>
                        <input type="number" className="form-control" name="numero_folio" id="numeroFolio"
                            value={numero_folio} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="numeroTomo" className="form-label">N° Tomo</label>
                        <input type="number" className="form-control" name="numero_tomo" id="numeroTomo"
                            value={numero_tomo} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="fechaRegistroDef" className="form-label">Fecha Registro Def.</label>
                        <input type="date" className="form-control" name="fecha_registro_def" id="fechaRegistroDef"
                            value={fecha_registro_def} onChange={handleInputChange} max={today} />
                    </div>

                    <div className="col-md-3 mt-3">
                        <label htmlFor="lugarRegistroDef" className="form-label">Lugar Registro Def.</label>
                        <input type="text" className="form-control" name="lugar_registro_def" id="lugarRegistroDef"
                            value={lugar_registro_def} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3 mt-3">
                        <label htmlFor="idEmpleado" className="form-label">Numero Empleado</label>
                        <input type="number" className="form-control" name="numero_empleado" id="idEmpleado"
                            value={numero_empleado} onChange={handleInputChange} />
                    </div>


                    <div className="col-md-6 mt-3">
                        <label htmlFor="idCiudadanoFallecido" className="form-label">Cédula del Fallecido</label>
                        <div className="row g-2">
                            <div className="col-5">
                                <input type="text" className="form-control" name="id_ciudadano" id="idCiudadanoFallecido"
                                    value={id_3} onChange={(e) => setId_3(e.target.value)} placeholder="Cédula XXXXXXX" />
                            </div>
                            <div className="col-5">
                                <input type="text" className="form-control"
                                    value={
                                        id_ciudadano_data

                                            ? `${id_ciudadano_data?.primer_nombre || ''} ${id_ciudadano_data?.primer_apellido || ''}`
                                            : ''
                                    }
                                    disabled={true}
                                />
                            </div>
                            <div className="col-2 d-flex align-items-center">
                                <button className="btn btn-info text-light w-100" onClick={data_Fallecido}>
                                    Buscar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <h5 className="text-info">Detalles del Fallecimiento</h5>
                <div className="row text-light mb-3 border-bottom pb-3 mb-4">

                    <div className="col-md-3">
                        <label htmlFor="fechaFallecimiento" className="form-label">Fecha Fallecimiento</label>
                        <input type="date" className="form-control" name="fecha_fallecimiento" id="fechaFallecimiento"
                            value={fecha_fallecimiento} onChange={handleInputChange} max={today} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="horaFallecimiento" className="form-label">Hora Fallecimiento</label>
                        <input type="text" className="form-control" name="hora_fallecimiento" id="horaFallecimiento"
                            value={hora_fallecimiento} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="lugarFallecimiento" className="form-label">Lugar Fallecimiento</label>
                        <input type="text" className="form-control" name="lugar_fallecimiento" id="lugarFallecimiento"
                            value={lugar_fallecimiento} onChange={handleInputChange} />
                    </div>

                    <div className="col-md-6 mt-3">
                        <label htmlFor="causa" className="form-label">Causa de la Defunción</label>
                        <input type="text" className="form-control" name="causa" id="causa"
                            value={causa} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-6 mt-3">
                        <label htmlFor="forma" className="form-label">Forma de la Defunción</label>
                        <input type="text" className="form-control" name="forma" id="forma"
                            value={forma} onChange={handleInputChange} />
                    </div>
                </div>

                <h5 className="text-info">Certificado y Autoridad</h5>
                <div className="row text-light mb-3 border-bottom pb-3 mb-4">

                    <div className="col-md-3">
                        <label htmlFor="nroCertificadoDef" className="form-label">N° Certificado Def.</label>
                        <input type="text" className="form-control" name="nro_certificado_def" id="nroCertificadoDef"
                            value={nro_certificado_def} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="fechaExpedicionDef" className="form-label">Fecha Exp. Certificado</label>
                        <input type="date" className="form-control" name="fecha_expedicion_def" id="fechaExpedicionDef"
                            value={fecha_expedicion_def} onChange={handleInputChange} max={today} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="autoridadExpideDef" className="form-label">Autoridad que Expide</label>
                        <input type="text" className="form-control" name="autoridad_expide_def" id="autoridadExpideDef"
                            value={autoridad_expide_def} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="numeroMppsAutoridad" className="form-label">N° MPPS Autoridad</label>
                        <input type="text" className="form-control" name="numero_mpps_autoridad_def" id="numeroMppsAutoridad"
                            value={numero_mpps_autoridad_def} onChange={handleInputChange} />
                    </div>

                    <div className="col-md-6 mt-3">
                        <label htmlFor="denominacionDependencia" className="form-label">Dependencia de Salud</label>
                        <input type="text" className="form-control" name="denominacion_dependencia_salud" id="denominacionDependencia"
                            value={denominacion_dependencia_salud} onChange={handleInputChange} />
                    </div>
                </div>

                <h5 className="text-info">Datos del Declarante y Relaciones</h5>
                <div className="row text-light mb-3 pb-3 mb-4">

                    {/* --- BLOQUE 1: DECLARANTE (Ocupa 4 columnas para que quepan todos) --- */}
                    <div className="col-md-6">
                        <label htmlFor="idCiudadanoDeclarante" className="form-label">Cédula del Declarante</label>
                        <div className="row g-2"> {/* g-2 para espacios pequeños entre campos */}
                            <div className="col-5">
                                <input type="text" className="form-control" name="id_ciudadano_declarante" id="idCiudadanoDeclarante"
                                    value={id_4} onChange={(e) => setId_4(e.target.value)} placeholder="Cédula XXXXXXX" />
                            </div>
                            <div className="col-5">
                                <input type="text" className="form-control"
                                    value={
                                        id_ciudadano_declarante
                                            ? `${id_ciudadano_declarante?.primer_nombre || ''} ${id_ciudadano_declarante?.primer_apellido || ''}`
                                            : ''
                                    } disabled={true} />
                            </div>
                            <div className="col-2 d-flex align-items-center">
                                <button className="btn btn-info text-light w-100" onClick={data_declarante}>
                                    Buscar
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="relacionConFallecido" className="form-label">Relación con Fallecido</label>
                        <input type="text" className="form-control" name="relacion_con_fallecido" id="relacionConFallecido"
                            value={relacion_con_fallecido} onChange={handleInputChange} />
                    </div>
                    <div className="w-100 mt-3">

                        <div className="col-md-6">
                            <label htmlFor="idCiudadanoC" className="form-label">Cédula del Cónyuge</label>
                            <div className="row g-2">
                                <div className="col-5">
                                    <input
                                        className="form-control"
                                        name="cedulaBuscadaC1"
                                        id="cedulaC1"
                                        value={id_7}
                                        onChange={(e) => setId_7(e.target.value)}
                                        placeholder="XXXXXXXXX"
                                    />
                                </div>
                                <div className="col-5">
                                    <input type="text" className="form-control" value={
                                        id_ciudadanoC
                                            ? `${id_ciudadanoC?.primer_nombre || ''} ${id_ciudadanoC?.primer_apellido || ''}`
                                            : ''

                                    } disabled={true} />
                                </div>
                                <div className="col-2 d-flex align-items-center">
                                    <button className="btn btn-info text-light w-100" onClick={data_conyugue} >
                                        Buscar
                                    </button>

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- SEPARADOR DE FILA PARA PADRES --- */}
                    <div className="w-100 mt-3"></div>

                    {/* --- BLOQUE 4: MADRE (Ocupa 6 columnas para los 3 elementos) --- */}
                    <div className="row text-light mb-3">

                        <label className='fs-3 text-center'>Datos de los papas Esposo 2</label>

                        <div className="col-md-6 d-flex align-items-start mt-3">
                            <div className="row w-100">
                                <div className="col-md-5">
                                    <div className="mb-3">
                                        <label htmlFor="cedulaC1" className="form-label">
                                            Cédula de la Mama
                                        </label>
                                        <input
                                            className="form-control"
                                            name="cedulaBuscadaC1"
                                            id="cedulaC1"
                                            value={id_5}
                                            onChange={(e) => setId_5(e.target.value)}
                                            placeholder="XXXXXXXXX"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-5">
                                    <div className="mb-3">
                                        <label htmlFor="nombreC1" className="form-label">Nombre y Apellido</label>
                                        <input
                                            className="form-control"
                                            name="nombre_esposoC1"
                                            id="nombreC1"
                                            value={
                                                id_ciudadano_FM
                                                    ? `${id_ciudadano_FM?.primer_nombre || ''} ${id_ciudadano_FM?.primer_apellido || ''}`
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoFM}>
                                            Buscar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 d-flex align-items-start mt-3">
                        <div className="row w-100 ">
                            <div className="col-md-5">
                                <div className="mb-3">
                                    <label htmlFor="cedulaC2" className="form-label">
                                        Cédula del Papa
                                    </label>
                                    <input
                                        className="form-control"
                                        name="cedulaBuscadaC2"
                                        id="cedulaC2"
                                        value={id_6}
                                        onChange={(e) => setId_6(e.target.value)}
                                        placeholder="XXXXXXXXX"
                                    />
                                </div>
                            </div>

                            <div className="col-md-5"> {/* Columna 2 de 3 (Nombre) */}
                                <div className="mb-3">
                                    <label htmlFor="nombreC2" className="form-label">Nombre y Apellido</label>
                                    <input
                                        className="form-control"
                                        name="nombre_esposoC2"
                                        id="nombreC2"
                                        value={
                                            id_ciudadano_FP
                                                ? `${id_ciudadano_FP?.primer_nombre || ''} ${id_ciudadano_FP?.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>

                            <div className="col-md-2 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={data_ciudadanoFP} >
                                        Buscar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-center">
                        <button className="btn btn-info text-light" onClick={send} >
                            Registrar
                        </button>
                    </div>
                </div>
            </fieldset>

            {validation &&
                <div className="alert alert-light bg-green" role="alert">
                    <div className="alert alert alert-info" role="alert">
                        <label className="fs-3" > Es una lastima informa que, se ha creado una nueva acta de defuncion.</label>
                        <br />
                        {"Nombres: " + id_ciudadano_data?.primer_nombre + " " + id_ciudadano_data?.primer_apellido}<br />
                        {"Fecha Fallecimiento: " + fecha_fallecimiento}<br />
                    </div>
                </div>

            }

        </div>

    )
}

export default DefuncionesRegister