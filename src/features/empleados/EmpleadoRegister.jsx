import React, { useState } from 'react'
import { useForm } from '../../hooks/useForm'
import { createEmpleado, getCiudadanoUrl } from '../../utils';

const EmpleadoRegister = () => {

    const [formValues, handleInputChange] = useForm({
        numero_empleado: "",
        oficina_registro: "",
        numero_resolucion: "",
        fecha_resolucion: "",
        numero_gaceta: "",
        fecha_gaceta: ""
    });
    const [cedulaBuscada, setCedulaBuscada] = useState();
    const [datosDelEmpleado, setDatosDelEmpleado] = useState();
    const [message, setMessage] = useState();
    const [validation, setValidation] = useState(false);

    const { numero_empleado, oficina_registro, numero_resolucion, fecha_resolucion, numero_gaceta, fecha_gaceta } = formValues;

    const id_ciudadano = datosDelEmpleado?.id_ciudadano

    const dataEmpleado = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(cedulaBuscada)
            setDatosDelEmpleado(response)
            console.log(response, 'respues')
            setValidation(true)
        } catch (error) {
            console.error(error, 'error');
            setValidation(false)
        }
    }

    const registrarEmpleado = async () => {

        console.log(formValues, id_ciudadano, ' valores que se van')

        const response = await createEmpleado(numero_empleado, id_ciudadano, oficina_registro, numero_resolucion, fecha_resolucion, numero_gaceta, fecha_gaceta)
        setMessage(response.message)
    }


    return (
        <div className='d-flex justify-content-center align-items-center' >
            <fieldset
                className="p-4 rounded-3 shadow mt-3"
                style={{ backgroundColor: '#212529', maxWidth: '1200px' }}
            >
                <h4 className="text-light mb-4 text-center">Registro de Empleado</h4>

                <div className="row text-light mb-3">
                    <div className="row text-light mb-3">
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="cedulaPapa" className="form-label">
                                    Cedula del Empleado
                                </label>
                                <input
                                    className="form-control"
                                    name="cedulaBuscada"
                                    id="cedulaPapa"
                                    value={cedulaBuscada}
                                    onChange={(e) => setCedulaBuscada(e.target.value)}
                                    placeholder="XXXXXXXXX"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="primerNombrePapa" className="form-label">Nombre y Apellido</label>
                                <input
                                    className="form-control"
                                    name="primer_nombre_papa"
                                    id="primerNombrePapa"
                                    value={
                                        datosDelEmpleado
                                            ? `${datosDelEmpleado?.primer_nombre || ''} ${datosDelEmpleado?.primer_apellido || ''}`
                                            : ''
                                    }
                                    disabled={true}
                                    placeholder="Nombre cargado"
                                />
                            </div>
                        </div>
                        <div className="col-md-3 d-flex align-items-end">
                            <div className="mb-3">
                                <button className="btn btn-info text-light" onClick={dataEmpleado}>
                                    Ingresar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>



                <h5 className="text-info">Datos de Registro y Gaceta</h5>
                <div className="row text-light mb-3 border-bottom pb-3 mb-4">

                    <div className="col-md-3">
                        <label htmlFor="numeroEmpleado" className="form-label">Número Empleado</label>
                        <input type="number" className="form-control" name="numero_empleado" id="numeroEmpleado"
                            value={numero_empleado} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="oficinaRegistro" className="form-label">Oficina Registro</label>
                        <input type="text" className="form-control" name="oficina_registro" id="oficinaRegistro"
                            value={oficina_registro} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="numeroResolucion" className="form-label">Número Resolución</label>
                        <input type="text" className="form-control" name="numero_resolucion" id="numeroResolucion"
                            value={numero_resolucion} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3">
                        <label htmlFor="fechaResolucion" className="form-label">Fecha Resolución</label>
                        <input type="date" className="form-control" name="fecha_resolucion" id="fechaResolucion"
                            value={fecha_resolucion} onChange={handleInputChange} />
                    </div>

                    <div className="col-md-3 mt-3">
                        <label htmlFor="numeroGaceta" className="form-label">Número Gaceta</label>
                        <input type="text" className="form-control" name="numero_gaceta" id="numeroGaceta"
                            value={numero_gaceta} onChange={handleInputChange} />
                    </div>
                    <div className="col-md-3 mt-3">
                        <label htmlFor="fechaGaceta" className="form-label">Fecha Gaceta</label>
                        <input type="date" className="form-control" name="fecha_gaceta" id="fechaGaceta"
                            value={fecha_gaceta} onChange={handleInputChange} />
                    </div>
                </div>
                <div className='d-flex justify-content-center align-items-center' >
                    <button className='btn btn-info text-light ' onClick={registrarEmpleado}>
                        Registrar
                    </button>
                </div>

                {validation &&
                    <div className="alert alert-light bg-green" role="alert">
                        <div className="alert alert alert-info" role="alert">
                            <label className="fs-3" > Felicidades, Empleado Registrado con exito.</label>
                            <br />
                            {"Nombres: " + datosDelEmpleado?.primer_nombre + " " + datosDelEmpleado?.second_name}<br />
                            {"Numero de Empleado:" + numero_empleado}
                            {"Oficina de Registro: " + oficina_registro}<br />
                            {"Gaceta: " + numero_gaceta}<br />
                            {"Direccion: " + fecha_resolucion}<br />
                        </div>
                    </div>
                }

            </fieldset>
        </div>
    )
}

export default EmpleadoRegister