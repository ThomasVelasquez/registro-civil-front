import { useState } from "react";
import { useForm } from "../../hooks/useForm";
import "react-datepicker/dist/react-datepicker.css";
import { createCiudadano, createNacimiento, getCiudadanoUrl } from "../../utils";

const NacimientoRegister = () => {
    const [formValues, handleInputChange] = useForm({
        acta_nacimiento: "",

        numero_folio: "",
        numero_tomo: "",
        /* ciudadano thom */
        first_name: "",
        second_name: "",
        first_lastName: "",
        second_lastName: "",
        gender: "",
        nacionalidad: "",
        birthDate: new Date().toISOString().split('T')[0],
        civilStatus: "Soltero",
        profesion: "",

        fecha_registro_nac: new Date().toISOString().split('T')[0],
        lugar_registro_nac: "",
        id_empleado: "",
        lugar_nacimiento: "",
        hora_nacimiento: "",
        nro_certificado_medico: "",
        fecha_expedicion_cert: "",
        autoridad_expide_cert: "",
        numero_mpps_autoridad: "",
        nombre_centro_salud: "",
        id_ciudadanoM: "",
        id_ciudadanoP: "",
        id_ciudadanoT1: "",
        id_ciudadanoT2: "",
        documentos_presentandos: ""
    });

    const today = new Date().toISOString().split('T')[0];



    const {
        /* Ciudadano thom */
        cedula = null,
        first_name,
        second_name,
        first_lastName,
        second_lastName,
        gender,
        nacionalidad,
        birthDate,
        civilStatus,
        profesion = null,
        address,

        /* Nacimiento thom */
        // acta_nacimiento,
        numero_folio,
        numero_tomo,
        fecha_registro_nac,
        lugar_registro_nac,
        id_empleado,
        lugar_nacimiento,
        hora_nacimiento,
        nro_certificado_medico,
        fecha_expedicion_cert,
        autoridad_expide_cert,
        numero_mpps_autoridad,
        nombre_centro_salud,
        documentos_presentandos
    } = formValues;

    const [message, setMessage] = useState()
    const [condition, setCondition] = useState(false)
    const [cedulaPapaBusqueda, setCedulaPapaBusqueda] = useState('');
    const [cedulaMamaBusqueda, setCedulaMamaBusqueda] = useState('');
    const [datosDelPapa, setDatosDelPapa] = useState(null);
    const [datosDelaMama, setDatosDelaMama] = useState(null);
    const [datosT1, setDatosT1] = useState(null);
    const [datosT2, setDatosT2] = useState(null);
    const [cedulaTestigo1Busqueda, setCedulaTestigo1Busqueda] = useState('')
    const [cedulaTestigo2Busqueda, setCedulaTestigo2Busqueda] = useState('')

    const id_ciudadanoM = datosDelaMama?.id_ciudadano
    const id_ciudadanoP = datosDelPapa?.id_ciudadano
    const id_ciudadanoT1 = datosT1?.id_ciudadano
    const id_ciudadanoT2 = datosT2?.id_ciudadano

    async function crearNacimiento(id_ciudadano) {
        const nacimientoResponse = await createNacimiento(
            numero_folio,
            numero_tomo,
            fecha_registro_nac,
            lugar_registro_nac,
            id_empleado,
            id_ciudadano,
            lugar_nacimiento,
            hora_nacimiento,
            nro_certificado_medico,
            fecha_expedicion_cert,
            autoridad_expide_cert,
            numero_mpps_autoridad,
            nombre_centro_salud,
            id_ciudadanoM,
            id_ciudadanoP,
            id_ciudadanoT1,
            id_ciudadanoT2,
            documentos_presentandos)
        setMessage(nacimientoResponse?.data, 'data')

    }


    async function receive(e) {
        e.preventDefault();
        const domicilio = address;

        try {
            const response = await createCiudadano(
                cedula,
                first_name,
                second_name,
                first_lastName,
                second_lastName,
                gender,
                nacionalidad,
                civilStatus,
                domicilio,
                birthDate,
                profesion)
            setMessage(response?.data?.message);
            setCondition(true);
            crearNacimiento(response?.data?.id_ciudadano)

        } catch (error) {
            setAlertType('Error')

            const serverErrorData = error.response?.data;

            if (serverErrorData) {
                errorMessage = serverErrorData.error || serverErrorData.Error || serverErrorData;
            } else if (error.request) {
                errorMessage = "Error de conexión: No se pudo contactar al servidor.";
            } else {
                errorMessage = error.message;
            }

            setAlertMessage(serverErrorData);
            setAlertType('error');
        }
    }


    const dataFather = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(cedulaPapaBusqueda)
            setDatosDelPapa(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const dataMother = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(cedulaMamaBusqueda)
            setDatosDelaMama(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const dataT1 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(cedulaTestigo1Busqueda)
            setDatosT1(response)
            console.log(response.id_ciudadano)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const dataT2 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(cedulaTestigo2Busqueda)
            setDatosT2(response)
            console.log(response.id_ciudadano)
        } catch (error) {
            console.error(error, 'error');
        }
    }



    return (
        <div className="container">


            <fieldset
                className="p-4 rounded-3 shadow"
                style={{
                    backgroundColor: '#212529',
                    maxHeight: '95vh',
                    overflowY: 'auto'
                }}
            >
                <form className="w-100">
                    <div className="row text-light mb-3">
                        <label className="text-light fs-3 text-center mb-3">Datos del Acta</label>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="idNumberInput" className="form-label">Numero de folio</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="numero_folio"
                                    id="idNumberInput"
                                    value={numero_folio}
                                    onChange={handleInputChange}
                                    placeholder="123456789"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="primerNombreInput" className="form-label">Numero de tomo</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="numero_tomo"
                                    id="primerNombreInput"
                                    value={numero_tomo}
                                    onChange={handleInputChange}
                                    placeholder="Dexter"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Fecha de Nacimiento</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="fecha_registro_nac"
                                    id="segundoNombreInput"
                                    value={fecha_registro_nac}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="primerApellidoInput" className="form-label">
                                    Lugar de Nacimiento
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="lugar_registro_nac"
                                    id="primerApellidoInput"
                                    value={lugar_registro_nac}
                                    onChange={handleInputChange}
                                    placeholder="Morgan"
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoApellidoInput" className="form-label">Numero de Empleado</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="id_empleado"
                                    id="segundoApellidoInput"
                                    value={id_empleado}
                                    onChange={handleInputChange}
                                    placeholder="Lindsay"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">
                        <div className="row text-light mb-3">
                            <label className="text-light fs-3 text-center mb-3">Datos del Padre</label>
                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="cedulaPapa" className="form-label">
                                        Cedula del Padre
                                    </label>
                                    <input
                                        className="form-control"
                                        name="cedula_papa_busqueda"
                                        id="cedulaPapa"
                                        value={cedulaPapaBusqueda}
                                        onChange={(e) => setCedulaPapaBusqueda(e.target.value)}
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
                                            datosDelPapa
                                                ? `${datosDelPapa?.primer_nombre || ''} ${datosDelPapa?.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={dataFather}>
                                        Ingresar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">
                        <div className="row text-light mb-3">
                            <label className="text-light fs-3 text-center mb-3">Datos de la Madre
                            </label>
                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="cedulaPapa" className="form-label">
                                        Cedula de la Madre
                                    </label>
                                    <input
                                        className="form-control"
                                        name="cedula_mama_busqueda"
                                        id="cedulaMama"
                                        value={cedulaMamaBusqueda}
                                        onChange={(e) => setCedulaMamaBusqueda(e.target.value)}
                                        placeholder="XXXXXXXXX"
                                    />
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="primerNombreMama" className="form-label">Nombre y Apellido</label>
                                    <input
                                        className="form-control"
                                        name="primer_nombre_mama"
                                        id="primerNombreMama"
                                        value={
                                            datosDelaMama
                                                ? `${datosDelaMama.primer_nombre || ''} ${datosDelaMama.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={dataMother}>
                                        Ingresar
                                    </button>
                                </div>
                            </div>
                        </div>


                    </div>



                    <div className="row text-light mb-3">
                        <label className="fs-3 text-light text-center mb-3 mt-3" >Datos del nacido</label>


                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="primerNombreInput" className="form-label">Primer Nombre</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="first_name"
                                    id="primerNombreInput"
                                    value={first_name}
                                    onChange={handleInputChange}
                                    placeholder="Dexter"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Segundo Nombre</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="second_name"
                                    id="segundoNombreInput"
                                    value={second_name}
                                    onChange={handleInputChange}
                                    placeholder="Jim"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="primerApellidoInput" className="form-label">Primer Apellido</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="first_lastName"
                                    id="primerApellidoInput"
                                    value={first_lastName}
                                    onChange={handleInputChange}
                                    placeholder="Morgan"
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoApellidoInput" className="form-label">Segundo Apellido</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="second_lastName"
                                    id="segundoApellidoInput"
                                    value={second_lastName}
                                    onChange={handleInputChange}
                                    placeholder="Lindsay"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">


                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="genderSelect" className="form-label">Género</label>
                                <select
                                    className="form-select"
                                    name="gender"
                                    id="genderSelect"
                                    value={gender}
                                    onChange={handleInputChange}
                                >
                                    <option value="">--Elija el género--</option>
                                    <option value="Femenino">Femenino</option>
                                    <option value="Masculino">Masculino</option>
                                </select>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="nacionalidadSelect" className="form-label">Nacionalidad</label>
                                <select
                                    className="form-select"
                                    name="nacionalidad"
                                    id="nacionalidadSelect"
                                    value={nacionalidad}
                                    onChange={handleInputChange}
                                >
                                    <option value="">--Elija la nacionalidad--</option>
                                    <option value="Venezolano">Venezolano</option>
                                    <option value="Extranjero">Extranjero</option>
                                </select>
                            </div>
                        </div>



                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="addressInput" className="form-label">Domicilio</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="address"
                                    id="addressInput"
                                    value={address}
                                    onChange={handleInputChange}
                                    placeholder="Calle 67 con Av 10"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="birthDateInput" className="form-label">Fecha de Nacimiento</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="birthDate"
                                    value={birthDate}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="nacionalidadSelect" className="form-label">
                                    Lugar Nacimiento
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="lugar_nacimiento"
                                    id="nacionalidadSelect"
                                    value={lugar_nacimiento}
                                    onChange={handleInputChange}
                                    placeholder="Clinica Zulia"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="civilStatusSelect" className="form-label">
                                    Hora Nacimiento
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="hora_nacimiento"
                                    id="civilStatusSelect"
                                    value={hora_nacimiento}
                                    onChange={handleInputChange}
                                    placeholder="00:00:00"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">

                        <label className="fs-3 text-center mt-3 mb-3" >Datos del certificado medico</label>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="addressInput" className="form-label">Numero de Certificado Medico
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nro_certificado_medico"
                                    id="addressInput"
                                    value={nro_certificado_medico}
                                    onChange={handleInputChange}
                                    placeholder="XXXXXX"
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="birthDateInput" className="form-label">Fecha de Expedicion Certificado Medico
                                </label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="fecha_expedicion_cert"
                                    value={fecha_expedicion_cert}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="professionSelect" className="form-label">Autoridad que expide el Certificado</label>
                                <input
                                    className="form-control"
                                    name="autoridad_expide_cert"
                                    id="professionSelect"
                                    value={autoridad_expide_cert}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="genderSelect" className="form-label">
                                    Numero de MPPS Autorizado
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="numero_mpps_autoridad"
                                    id="genderSelect"
                                    value={numero_mpps_autoridad}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>


                        <div className="col-md-3"></div>
                    </div>

                    <div className="row text-light mb-3">
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="genderSelect" className="form-label">
                                    Centro de Salud
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="nombre_centro_salud"
                                    id="genderSelect"
                                    value={nombre_centro_salud}
                                    onChange={handleInputChange}
                                    placeholder="Clinica / Hospital"
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="genderSelect" className="form-label">
                                    Documentos Presentados
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="documentos_presentandos"
                                    id="documentos_presentados"
                                    value={documentos_presentandos}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                    </div>


                    <div className="row text-light mb-3">

                        <label className="fs-3 text-light text-center" >Datos de los testigos</label>
                        <div className="row text-light mb-3">
                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="cedulaPapa" className="form-label">
                                        Cedula del testigo del Padre
                                    </label>
                                    <input
                                        className="form-control"
                                        name="setCedulaTestigo1Busqueda"
                                        id="cedulaMama"
                                        value={cedulaTestigo1Busqueda}
                                        onChange={(e) => setCedulaTestigo1Busqueda(e.target.value)}
                                        placeholder="XXXXXXXXX"
                                    />
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="primerNombreMama" className="form-label">Nombre y Apellido</label>
                                    <input
                                        className="form-control"
                                        name="primer_nombre_mama"
                                        id="primerNombreMama"
                                        value={
                                            datosT1
                                                ? `${datosT1.primer_nombre || ''} ${datosT1.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={dataT1}>
                                        Ingresar
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="row text-light mb-3">
                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="cedulaPapa" className="form-label">
                                        Cedula del testigo de la Madre
                                    </label>
                                    <input
                                        className="form-control"
                                        name="cedula_mama_busqueda"
                                        id="cedulaMama"
                                        value={cedulaTestigo2Busqueda}
                                        onChange={(e) => setCedulaTestigo2Busqueda(e.target.value)}
                                        placeholder="XXXXXXXXX"
                                    />
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="primerNombreMama" className="form-label">Nombre y Apellido</label>
                                    <input
                                        className="form-control"
                                        name="primer_nombre_mama"
                                        id="primerNombreMama"
                                        value={
                                            datosT2
                                                ? `${datosT2.primer_nombre || ''} ${datosT2.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={dataT2}>
                                        Ingresar
                                    </button>
                                </div>
                            </div>
                        </div>


                    </div>



                    <button type="submit" className="btn btn-info text-light" onClick={receive} >Registrar</button>
                </form>
            </fieldset>
            {condition && (
                <div className="alert alert-light bg-green" role="alert">
                    <div className="alert alert alert-info" role="alert">
                        <label className="fs-3" > Felicidades, Nuevo ciudadano y partida de nacimiento creada.</label>
                        <br />
                        {"Nombres: " + first_name + " " + second_name}<br />
                        {"Apellidos: " + first_lastName + " " + second_lastName}<br />
                        {"Genero: " + gender}<br />
                        {"Fecha Nacimiento: " + birthDate}<br />
                        {"Nacionalidad: " + nacionalidad}<br />
                        {"Direccion: " + address}<br />
                    </div>
                </div>
            )}
        </div>
    )
}

export default NacimientoRegister;