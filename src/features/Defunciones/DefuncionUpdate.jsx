import React, { useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { getActaDefuncionById, updateDefuncion } from '../../utils';

const initialForm = {
    fecha_fallecimiento: '',
    lugar_fallecimiento: '',
    hora_fallecimiento: '',
    causa: '',
    forma: '',
    nro_certificado_def: '',
    fecha_expedicion_def: '',
    autoridad_expide_def: '',
    numero_mpps_autoridad_def: '',
    denominacion_dependencia_salud: '',
};

const DefuncionUpdate = () => {

    const [formValues, handleInputChange, setFormValues] = useForm(initialForm);

    const [actaDefuncion, setActaDefuncion] = useState('');
    const [defuncion, setDefuncion] = useState(null);
    const [validate, setValidate] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);

    const {
                fecha_fallecimiento, lugar_fallecimiento, hora_fallecimiento, causa, forma,
                nro_certificado_def, fecha_expedicion_def, autoridad_expide_def,
                numero_mpps_autoridad_def, denominacion_dependencia_salud
            } = formValues;

    async function search() {
        if (!actaDefuncion) {
            setSearchError("Por favor, ingrese el número de Acta de Defunción.");
            return;
        }

        setIsLoading(true);
        setSearchError(null);
        setDefuncion(null);
        setValidate(true);
        setFormValues({});

        try {
            const response = await getActaDefuncionById(actaDefuncion);

            if (response && response.acta_defuncion) {
                setDefuncion(response);
                alert(`Acta N° ${actaDefuncion} cargada con éxito.`);

            } else {
                setSearchError(`Acta de Defunción N° ${actaDefuncion} no encontrada.`);
                setDefuncion(null);
            }
        } catch (error) {
            console.error("Error al buscar acta de defunción:", error);
            setSearchError("Ocurrió un error al conectar con el servidor.");
            setDefuncion(null);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSearchActa = (e) => {
        setActaDefuncion(e.target.value);
        if (searchError) setSearchError(null);
    };

    function edit(e) {
        e.preventDefault();

        if (validate && defuncion) {

            const {
                fecha_fallecimiento, lugar_fallecimiento, hora_fallecimiento, causa, forma,
                nro_certificado_def, fecha_expedicion_def, autoridad_expide_def,
                numero_mpps_autoridad_def, denominacion_dependencia_salud
            } = defuncion;

            setFormValues({
                fecha_fallecimiento: fecha_fallecimiento || '',
                lugar_fallecimiento: lugar_fallecimiento || '',
                hora_fallecimiento: hora_fallecimiento || '',
                causa: causa || '',
                forma: forma || '',
                nro_certificado_def: nro_certificado_def || '',
                fecha_expedicion_def: fecha_expedicion_def || '',
                autoridad_expide_def: autoridad_expide_def || '',
                numero_mpps_autoridad_def: numero_mpps_autoridad_def || '',
                denominacion_dependencia_salud: denominacion_dependencia_salud || '',
            });

            setValidate(false);

        } else if (!validate) {
            setValidate(true);
            alert("Edición Bloqueada.");
        }
    }


    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!window.confirm("¿Está seguro de que desea actualizar los datos del Acta de Defunción?")) {
            return;
        }

        const payload = {
            acta_defuncion: defuncion.acta_defuncion,
            ...formValues

        };

        try {
            const response = await updateDefuncion(defuncion.acta_defuncion, fecha_fallecimiento, lugar_fallecimiento, hora_fallecimiento, causa, forma,
                nro_certificado_def, fecha_expedicion_def, autoridad_expide_def,
                numero_mpps_autoridad_def, denominacion_dependencia_salud);

            console.log(response, 'respuesta de actualización');
            alert("✅ Acta de Defunción actualizada con éxito.");

            setValidate(true);
            setDefuncion(null);
            setActaDefuncion('');

        } catch (error) {
            console.error("Error al actualizar:", error);
            alert(`❌ Error al actualizar: ${error.message}`);
        }
    }

    const getInputValue = (key, apiProp) => {
        if (!defuncion) return '';

        if (!validate) {
            return formValues[key] || '';
        }

        return defuncion[apiProp] || '';
    };

    return (
        <div className='container-fluid'>
            <div className="input-group-sm d-flex align-items-center justify-content-center flex-column">

                <div className='mb-3 mt-3 input-group' style={{ maxWidth: '300px' }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="N° Acta de Defuncion"
                        onChange={handleSearchActa}
                        value={actaDefuncion}
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-dark"
                        type="button"
                        onClick={search}
                        disabled={isLoading || !actaDefuncion}
                    >
                        {isLoading ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-search me-1"></i>} Buscar
                    </button>
                </div>


                {defuncion && (
                    <>
                        <fieldset
                            className="p-4 rounded-3 shadow mt-3 bg-dark"
                            style={{ maxWidth: '1200px', overflowY: 'auto' }}
                            disabled={validate}
                        >
                            <form className="w-100">
                                <h4 className="text-light mb-4 text-center">Datos del Acta N° {defuncion.acta_defuncion}</h4>

                                <div className="row text-light mb-3">
                                    <div className="col-md-3">
                                        <label htmlFor="fecha_fallecimiento" className="form-label">Fecha Fallecimiento</label>
                                        <input type="date" className="form-control" name="fecha_fallecimiento"
                                            value={getInputValue('fecha_fallecimiento', 'fecha_fallecimiento')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="hora_fallecimiento" className="form-label">Hora Fallecimiento</label>
                                        <input type="time" className="form-control" name="hora_fallecimiento"
                                            value={getInputValue('hora_fallecimiento', 'hora_fallecimiento')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="lugar_fallecimiento" className="form-label">Lugar Fallecimiento</label>
                                        <input type="text" className="form-control" name="lugar_fallecimiento"
                                            value={getInputValue('lugar_fallecimiento', 'lugar_fallecimiento')}
                                            onChange={handleInputChange} />
                                    </div>
                                </div>
                                <div className="row text-light mb-3">
                                    <div className="col-md-6">
                                        <label htmlFor="causa" className="form-label">Causa de la Defunción</label>
                                        <input type="text" className="form-control" name="causa"
                                            value={getInputValue('causa', 'causa')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="forma" className="form-label">Forma de la Defunción</label>
                                        <input type="text" className="form-control" name="forma"
                                            value={getInputValue('forma', 'forma')}
                                            onChange={handleInputChange} />
                                    </div>
                                </div>

                                <hr className="text-light" />

                                <div className="row text-light mb-3">
                                    <div className="col-md-3">
                                        <label htmlFor="nro_certificado_def" className="form-label">N° Certificado Def.</label>
                                        <input type="text" className="form-control" name="nro_certificado_def"
                                            value={getInputValue('nro_certificado_def', 'nro_certificado_def')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="fecha_expedicion_def" className="form-label">Fecha Exp. Certificado</label>
                                        <input type="date" className="form-control" name="fecha_expedicion_def"
                                            value={getInputValue('fecha_expedicion_def', 'fecha_expedicion_def')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="autoridad_expide_def" className="form-label">Autoridad que Expide</label>
                                        <input type="text" className="form-control" name="autoridad_expide_def"
                                            value={getInputValue('autoridad_expide_def', 'autoridad_expide_def')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="numero_mpps_autoridad_def" className="form-label">N° MPPS Autoridad</label>
                                        <input type="text" className="form-control" name="numero_mpps_autoridad_def"
                                            value={getInputValue('numero_mpps_autoridad_def', 'numero_mpps_autoridad_def')}
                                            onChange={handleInputChange} />
                                    </div>
                                </div>
                                <div className="row text-light mb-3">
                                    <div className="col-md-12">
                                        <label htmlFor="denominacion_dependencia_salud" className="form-label">Dependencia de Salud</label>
                                        <input type="text" className="form-control" name="denominacion_dependencia_salud"
                                            value={getInputValue('denominacion_dependencia_salud', 'denominacion_dependencia_salud')}
                                            onChange={handleInputChange} />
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
        </div>
    )
}

export default DefuncionUpdate;