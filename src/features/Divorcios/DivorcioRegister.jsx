import React, { useEffect, useState } from 'react'
import { useForm } from '../../hooks/useForm';
import { createDivorcio, getEmpleadoId } from '../../utils';

const DivorcioRegister = () => {

    const [formValues, handleInputChange] = useForm({
        sentencia_divorcio: "",
        numero_expediente: "",
        asunto_principal: "",
        numero_folio: "",
        numero_tomo: "",
        fecha_registro_div: "",
        lugar_registro_div: "",
        numero_empleado: "",
        fecha_sentencia: "",
        lugar_sentencia: "",
        poder_judicial: "",
        nombre_abogado: "",
        numero_ipsa_abogado: "",
        acta_matrimonio: "",
        motivo: ""
    })

    const [id_empleado, setIdEmpleado] = useState();

    const {
        numero_expediente, asunto_principal, numero_folio,
        numero_tomo, fecha_registro_div, lugar_registro_div, numero_empleado,
        fecha_sentencia, lugar_sentencia, poder_judicial, nombre_abogado,
        numero_ipsa_abogado, acta_matrimonio, motivo
    } = formValues;

    const [validation, setValidation] = useState();
    const [message, setMessage] = useState();



    useEffect(() => {
        async function getIdEmpleado() {
            const response = await getEmpleadoId(numero_empleado);
            setIdEmpleado(response?.data?.id_empleado)

        }

        getIdEmpleado()
    })

    const send = async () => {
        try {
            const response = await createDivorcio(numero_expediente, asunto_principal, numero_folio,
                numero_tomo, fecha_registro_div, lugar_registro_div, id_empleado,
                fecha_sentencia, lugar_sentencia, poder_judicial, nombre_abogado, numero_ipsa_abogado,
                acta_matrimonio, motivo
            )

            setMessage(response?.data?.message)

        } catch (error) {
            console.error(error, 'algo salio mal papa');

        }

    }

    return (
        <div className='container' >
            <fieldset
                className="p-4 rounded-3 shadow mt-3"
                style={{ backgroundColor: '#212529', maxWidth: '1200px' }}
            >


                <h4 className="text-light mb-4 text-center">Registro de Sentencia de Divorcio</h4>

                <h5 className="text-info">Información de la Sentencia Judicial</h5>
                <div className="row text-light mb-3 border-bottom pb-3 mb-4">

                    <div className="col-md-3">
                        <label htmlFor="fechaSentencia" className="form-label">Fecha Sentencia</label>
                        <input type="date" className="form-control" name="fecha_sentencia" id="fechaSentencia"
                            value={fecha_sentencia} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="lugarSentencia" className="form-label">Lugar Sentencia</label>
                        <input type="text" className="form-control" name="lugar_sentencia" id="lugarSentencia"
                            value={lugar_sentencia} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="poderJudicial" className="form-label">Poder Judicial</label>
                        <input type="text" className="form-control" name="poder_judicial" id="poderJudicial"
                            value={poder_judicial} onChange={handleInputChange} />
                    </div>

                    <div className="col-md-3">
                        <label htmlFor="numeroExpediente" className="form-label">N° Expediente</label>
                        <input type="text" className="form-control" name="numero_expediente" id="numeroExpediente"
                            value={numero_expediente} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="asuntoPrincipal" className="form-label mt-3">Asunto Principal</label>
                        <input type="text" className="form-control" name="asunto_principal" id="asuntoPrincipal"
                            value={asunto_principal} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="motivoDivorcio" className="form-label mt-3">Motivo de Divorcio</label>
                        <input type="text" className="form-control" name="motivo" id="motivoDivorcio"
                            value={motivo} onChange={handleInputChange} />
                    </div>
                </div>

                <h5 className="text-info">Datos de Registro del Divorcio</h5>
                <div className="row text-light mb-3 border-bottom pb-3 mb-4 align-items-start">

                    <div className="col-md-3">
                        <label htmlFor="fechaRegistroDiv" className="form-label">Fecha Registro Div.</label>
                        <input type="date" className="form-control" name="fecha_registro_div" id="fechaRegistroDiv"
                            value={fecha_registro_div} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="lugarRegistroDiv" className="form-label">Lugar Registro Div.</label>
                        <input type="text" className="form-control" name="lugar_registro_div" id="lugarRegistroDiv"
                            value={lugar_registro_div} onChange={handleInputChange} />
                    </div>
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

                    <div className="col-md-3 mt-3">
                        <label htmlFor="actaMatrimonio" className="form-label">Acta Matrimonio</label>
                        <input type="text" className="form-control" name="acta_matrimonio" id="actaMatrimonio"
                            value={acta_matrimonio} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3 mt-3">
                        <label htmlFor="idEmpleado" className="form-label">Numero de Empleado</label>
                        <input type="text" className="form-control" name="numero_empleado" id="idEmpleado"
                            value={numero_empleado} onChange={handleInputChange} />
                    </div>
                </div>

                <h5 className="text-info">Datos del Abogado</h5>
                <div className="row text-light mb-3 pb-3 mb-4">

                    <div className="col-md-6">
                        <label htmlFor="nombreAbogado" className="form-label">Nombre del Abogado</label>
                        <input type="text" className="form-control" name="nombre_abogado" id="nombreAbogado"
                            value={nombre_abogado} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="numeroIPSA" className="form-label">N° IPSA Abogado</label>
                        <input type="text" className="form-control" name="numero_ipsa_abogado" id="numeroIPSA"
                            value={numero_ipsa_abogado} onChange={handleInputChange} />
                    </div>
                </div>

                <div className='d-flex justify-content-center align-itmes-center' >
                    <button className='btn btn-info text-light' onClick={send} >
                        Registrar
                    </button>
                </div>

            </fieldset>

            {validation &&
                <div className="alert alert-light bg-green" role="alert">
                    <div className="alert alert alert-info" role="alert">
                        <label className="fs-3" > Sentencia de divorcio creada, el grupo de base de Datos lamenta su separacion 💔.</label>
                        <br />
                        {"Notificacion: " + " " + message}<br />
                        {"Asunto Principal: " + asunto_principal}<br />
                        {"Motivo: " + motivo}<br />
                        {"Poder Judicial: " + poder_judicial}<br />
                    </div>
                </div>
            }


        </div>

    );
}

export default DivorcioRegister