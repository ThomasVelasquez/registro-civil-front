import { useState } from 'react';
// Asegúrate de que estos imports sean correctos
import { useForm } from '../../hooks/useForm';
import { getNacimientoActaDetallada, partialUpdateCiudadano, partialUpdateNacimiento } from '../../utils';
import Message from '../../components/commons/message';

const NacimientosUpdate = () => {

    // 1. STATE: INICIALIZACIÓN DE TODOS LOS CAMPOS (Ciudadano + Acta)
    // El state inicial se mantiene para React, pero la carga de valores se hace en 'edit'
    const [formValues, handleInputChange, setFormValues] = useForm({
        // CAMPOS DEL CIUDADANO (Editables + Referencia)
        first_name: '',
        second_name: '',
        first_lastName: '',
        second_lastName: '',
        gender: '',
        address: '',
        nacionalidad: '',
        civilStatus: '',
        birthDate: '',
        profession: '',

        // CAMPOS DEL ACTA DE NACIMIENTO (Solo se cargan, no se editan)
        acta_nacimiento: '',
        numero_folio: '',
        numero_tomo: '',
        fecha_registro_nac: '',
        lugar_registro_nac: '',
        id_empleado: '',
        lugar_nacimiento: '',
        hora_nacimiento: '',
        nro_certificado_medico: '',
        fecha_expedicion_cert: '',
        autoridad_expide_cert: '',
        numero_mpps_autoridad: '',
        nombre_centro_salud: '',
        id_ciudadanoM: '',
        id_ciudadanoP: '',
        id_ciudadanoT1: '',
        id_ciudadanoT2: '',
        documentos_presentandos: '',
    });

    const [actaNacimiento, setActaNacimiento] = useState('');
    const [ciudadano, setCiudadano] = useState(null);
    const [validate, setValidate] = useState(true); // true = inputs bloqueados (modo lectura)
    const [isLoading, setIsLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);
    const [message, setMessage] = useState([]);
    const [condition, setCondition] = useState(false);

    const { lugar_nacimiento, hora_nacimiento, nro_certificado_medico, fecha_expedicion_cert, lugar_registro_nac, first_name, second_name, first_lastName, second_lastName, gender, address } = formValues;
    const [id_ciudadano, setIdCiudadano] = useState();

    async function search() {
        if (!actaNacimiento) {
            setSearchError("Por favor, ingrese el número de acta de nacimiento.");
            return;
        }

        setIsLoading(true);
        setSearchError(null);
        setCiudadano(null);
        setValidate(true);
        // setFormValues({}); // 🚨 ELIMINADO: No reseteamos formValues aquí para evitar el parpadeo 🚨

        try {
            const response = await getNacimientoActaDetallada(actaNacimiento);
            setIdCiudadano(response?.id_ciudadano)
            if (response && response.acta_nacimiento) {
                setCiudadano(response);
                setFormValues({
                    first_name: response.primer_nombre || '',
                    second_name: response.segundo_nombre || '',
                    first_lastName: response.primer_apellido || '',
                    second_lastName: response.segundo_apellido || '',
                    gender: response.genero || '',
                    address: response.domicilio || '',
                    nacionalidad: response.nacionalidad || '',
                    civilStatus: response.estado_civil || '',
                    birthDate: response.fecha_nacimiento ? response.fecha_nacimiento.split('T')[0] : '',
                    profession: response.profesion || '',

                    acta_nacimiento: response.acta_nacimiento || '',
                    numero_folio: response.numero_folio || '',
                    numero_tomo: response.numero_tomo || '',
                    fecha_registro_nac: response.fecha_registro_nac ? response.fecha_registro_nac.split('T')[0] : '',
                    lugar_registro_nac: response.lugar_registro_nac || '',
                    id_empleado: response.id_empleado || '',
                    lugar_nacimiento: response.lugar_nacimiento || '',
                    hora_nacimiento: response.hora_nacimiento || '',
                    nro_certificado_medico: response.nro_certificado_medico || '',
                    fecha_expedicion_cert: response.fecha_expedicion_cert ? response.fecha_expedicion_cert.split('T')[0] : '',
                    autoridad_expide_cert: response.autoridad_expide_cert || '',
                    numero_mpps_autoridad: response.numero_mpps_autoridad || '',
                    nombre_centro_salud: response.nombre_centro_salud || '',
                    id_ciudadanoM: response.id_ciudadanoM || '',
                    id_ciudadanoP: response.id_ciudadanoP || '',
                    id_ciudadanoT1: response.id_ciudadanoT1 || '',
                    id_ciudadanoT2: response.id_ciudadanoT2 || '',
                    documentos_presentandos: response.documentos_presentandos || '',
                });

            } else {
                setSearchError(`Acta de nacimiento ${actaNacimiento} no encontrada.`);
                setCiudadano(null);
                setFormValues({});
            }
        } catch (error) {
            console.error("Error al buscar acta de nacimiento:", error);
            setSearchError("Ocurrió un error al conectar con el servidor o al buscar el acta.");
            setCiudadano(null);
            setFormValues({});
        } finally {
            setIsLoading(false);
        }
    }


    const handleSearchActa = (e) => {
        setActaNacimiento(e.target.value);
        if (searchError) setSearchError(null);
    };

    function edit(e) {
        e.preventDefault();
        setValidate(!validate);
    }

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!window.confirm(`¿Está seguro de que desea actualizar los datos del Ciudadano asociado al Acta N° ${ciudadano.acta_nacimiento}?`)) {
            return;
        }


        try {
            const responseNac = await partialUpdateNacimiento(actaNacimiento, lugar_nacimiento, hora_nacimiento, nro_certificado_medico, fecha_expedicion_cert, lugar_registro_nac);
            console.log(responseNac?.data, 'respuesta')

            const responseCiu = await partialUpdateCiudadano(id_ciudadano, first_name, second_name, first_lastName, second_lastName, gender, address);
            console.log(responseCiu?.data, 'respuesta')

            setMessage(responseCiu?.message || "Actualización exitosa de los datos del Ciudadano.");
            setCondition(true);
            setValidate(true);

            await search();

        } catch (error) {
            console.error("Error al actualizar:", error);
            setMessage({ error: error.message || "Error al actualizar los datos." });
            setCondition(true);
        } finally {
            setValidate(true);
        }
    }

    const getInputValue = (key, apiProp, date = false) => {
        if (!ciudadano) return '';

        if (!validate) {
            return formValues[key] || '';
        }

        let value = ciudadano[apiProp];
        if (date && value) {
            return value.split('T')[0];
        }
        return value || '';
    };

    return (
        <div className='container-fluid' >
            <div className="input-group-sm d-flex align-items-center justify-content-center flex-column">

                <h3> Ingrese el acta de nacimiento del ciudadano</h3>
                {searchError && <p className="text-danger mt-2">{searchError}</p>}

                <div className='mb-3 mt-3 input-group' style={{ maxWidth: '300px' }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="N° Acta de Nacimiento..."
                        onChange={handleSearchActa}
                        value={actaNacimiento}
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-dark"
                        type="button"
                        onClick={search}
                        disabled={isLoading || !actaNacimiento}
                    >
                        {isLoading ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-search me-1"></i>} Buscar
                    </button>
                </div>


                {ciudadano && (
                    <>
                        <fieldset
                            className="p-4 rounded-3 shadow mt-3"
                            style={{
                                backgroundColor: '#212529',
                                maxWidth: '1200px',
                                overflowY: 'auto'
                            }}
                        >
                            <form className="w-100">
                                <h4 className="text-light mb-4 text-center">Datos del Ciudadano (Cédula: {ciudadano.cedula})</h4>

                                ---

                                <div className="row text-light mb-3 border-bottom pb-3 mb-4">
                                    <h5 className="text-info">Información del Acta de Registro (No Editable)</h5>

                                    <div className="col-md-3">
                                        <label htmlFor="actaNacimientoInput" className="form-label">N° Acta</label>
                                        <input type="text" className="form-control" name="acta_nacimiento" id="actaNacimientoInput"
                                            value={getInputValue('acta_nacimiento', 'acta_nacimiento')} disabled={true} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="folioInput" className="form-label">Folio</label>
                                        <input type="number" className="form-control" name="numero_folio" id="folioInput"
                                            value={getInputValue('numero_folio', 'numero_folio')} disabled={true} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="tomoInput" className="form-label">Tomo</label>
                                        <input type="number" className="form-control" name="numero_tomo" id="tomoInput"
                                            value={getInputValue('numero_tomo', 'numero_tomo')} disabled={true} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="registroFechaInput" className="form-label">Fecha Registro</label>
                                        <input type="date" className="form-control" name="fecha_registro_nac" id="registroFechaInput"
                                            value={getInputValue('fecha_registro_nac', 'fecha_registro_nac', true)} disabled={true} />
                                    </div>
                                </div>

                                ---

                                <div className="row text-light mb-3">
                                    <h5 className="text-info">Datos del Recién Nacido</h5>
                                    <div className="col-md-3">
                                        <label htmlFor="first_name" className="form-label">Primer Nombre</label>
                                        <input type="text" className="form-control" name="first_name" id="first_name"
                                            value={getInputValue('first_name', 'primer_nombre')} onChange={handleInputChange} disabled={validate} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="second_name" className="form-label">Segundo Nombre</label>
                                        <input type="text" className="form-control" name="second_name" id="second_name"
                                            value={getInputValue('second_name', 'segundo_nombre')} onChange={handleInputChange} disabled={validate} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="first_lastName" className="form-label">Primer Apellido</label>
                                        <input type="text" className="form-control" name="first_lastName" id="first_lastName"
                                            value={getInputValue('first_lastName', 'primer_apellido')} onChange={handleInputChange} disabled={validate} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="second_lastName" className="form-label">Segundo Apellido</label>
                                        <input type="text" className="form-control" name="second_lastName" id="second_lastName"
                                            value={getInputValue('second_lastName', 'segundo_apellido')} onChange={handleInputChange} disabled={validate} />
                                    </div>
                                </div>

                                <div className="row text-light mb-3 border-bottom pb-3 mb-4">

                                    <div className="col-md-3">
                                        <label htmlFor="genderSelect" className="form-label">Género</label>
                                        <input type="text" className="form-control" name="gender" id="genderSelect"
                                            value={getInputValue('gender', 'genero')} onChange={handleInputChange} disabled={validate} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="addressInput" className="form-label">Domicilio</label>
                                        <input type="text" className="form-control" name="address" id="addressInput"
                                            value={getInputValue('address', 'domicilio')} onChange={handleInputChange} disabled={validate} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="nacionalidadSelect" className="form-label">Nacionalidad</label>
                                        <input type="text" className="form-control" name="nacionalidad" id="nacionalidadSelect"
                                            value={getInputValue('nacionalidad', 'nacionalidad')} disabled={true} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="birthDateInput" className="form-label">Fecha de Nacimiento</label>
                                        <input type="date" className="form-control" name="birthDate" id="birthDateInput"
                                            value={getInputValue('birthDate', 'fecha_nacimiento', true)} disabled={true} />
                                    </div>
                                </div>

                                ---

                                <h5 className="text-info">Datos de Nacimiento y Expedición</h5>
                                <div className="row text-light mb-3 border-bottom pb-3 mb-4 align-items-start"> {/* <-- MODIFICADO AQUÍ */}

                                    <div className="col-md-3">
                                        <label htmlFor="horaNacimientoInput" className="form-label">Hora Nacimiento</label>
                                        <input type="text" className="form-control" name="hora_nacimiento" id="horaNacimientoInput"
                                            value={getInputValue('hora_nacimiento', 'hora_nacimiento')} disabled={validate}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="lugarNacimientoInput" className="form-label">Lugar Nacimiento</label>
                                        <input type="text" className="form-control" name="lugar_nacimiento" id="lugarNacimientoInput"
                                            value={getInputValue('lugar_nacimiento', 'lugar_nacimiento')} disabled={validate}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="lugarRegistroInput" className="form-label">Lugar Registro</label>
                                        <input type="text" className="form-control" name="lugar_registro_nac" id="lugarRegistroInput"
                                            value={getInputValue('lugar_registro_nac', 'lugar_registro_nac')} disabled={validate}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="certMedicoInput" className="form-label">N° Cert. Médico</label>
                                        <input type="number" className="form-control" name="nro_certificado_medico" id="certMedicoInput"
                                            value={getInputValue('nro_certificado_medico', 'nro_certificado_medico')} disabled={validate}
                                            onChange={handleInputChange} />
                                    </div>

                                </div>

                                <div className="row text-light mb-3">

                                    <div className="col-md-3">
                                        <label htmlFor="certMedicoInput" className="form-label">N° Cert. Médico</label>
                                        <input type="number" className="form-control" name="nro_certificado_medico" id="certMedicoInput"
                                            value={getInputValue('nro_certificado_medico', 'nro_certificado_medico')} disabled={validate}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="fechaExpCertInput" className="form-label">Fecha Exp. Cert.</label>
                                        <input type="date" className="form-control" name="fecha_expedicion_cert" id="fechaExpCertInput"
                                            value={getInputValue('fecha_expedicion_cert', 'fecha_expedicion_cert', true)} disabled={validate}
                                            onChange={handleInputChange}
                                        />
                                    </div>

                                </div>

                            </form>
                        </fieldset>

                        <div className='d-flex gap-3 mt-4'>
                            <button type="button" className="btn btn-warning text-light" onClick={edit}>
                                {validate ? "Habilitar Edición" : "Bloquear Edición"}
                            </button>

                            {!validate && (
                                <button type="submit" className="btn btn-info text-light" onClick={handleUpdate}>
                                    Actualizar Datos
                                </button>
                            )}
                        </div>


                    </>
                )}

            </div>
            {condition && (
                <div tabindex="-1">
                    <div class="modal-dialog alert alert-info">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title">{message || "Ciudadano creado"}</h5>
                            </div>
                            <div class="modal-body">
                                {"Nombres: " + first_name + " " + second_name}<br />
                                {"Apellidos: " + first_lastName + " " + second_lastName}<br />
                                {"Genero: " + gender}<br />
                                {"Direccion: " + address}<br />
                            </div>
                            <div class="modal-footer">
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default NacimientosUpdate