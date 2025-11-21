import { useState, useEffect } from "react"
import { useForm } from "../../hooks/useForm"
import { getActaMatrimonioById, updateActaMatrimonio } from "../../utils"; // Asumo que updateActaMatrimonio envía el PATCH correcto

const initialForm = {
    fecha_registro_mat: "",
    lugar_registro_mat: "",
    fecha_matrimonio: "",
    lugar_matrimonio: "",
    hora_matrimonio: ""
};


const MatrimoniosUpdate = () => {

    const [formValues, handleInputChange, setFormValues] = useForm(initialForm)

    const [actaMatrimonio, setActaMatrimonio] = useState('');
    const [matrimonio, setMatrimonio] = useState(null);
    const [validate, setValidate] = useState(true); // true = bloqueado (muestra datos originales), false = habilitado (muestra formValues)
    const [isLoading, setIsLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);

    // Desestructurar las variables de formValues
    const { fecha_registro_mat, fecha_matrimonio, lugar_registro_mat, lugar_matrimonio, hora_matrimonio } = formValues;

    const today = new Date().toISOString().split('T')[0];

    const send = () => {
        console.log(formValues, 'values');
    }

    async function search() {
        if (!actaMatrimonio) {
            setSearchError("Por favor, ingrese el número de Acta de Matrimonio.");
            return;
        }

        setIsLoading(true);
        setSearchError(null);
        setMatrimonio(null);
        setValidate(true); // Bloquear edición por defecto al cargar
        setFormValues({});

        try {
            const response = await getActaMatrimonioById(actaMatrimonio);

            if (response && response?.acta_matrimonio) {
                setMatrimonio(response);
                alert(`Acta N° ${actaMatrimonio} cargada con éxito.`);

            } else {
                setSearchError(`Acta de Matrimonio N° ${actaMatrimonio} no encontrada.`);
                setMatrimonio(null);
            }
        } catch (error) {
            console.error("Error al buscar acta de matrimonio:", error);
            setSearchError("Ocurrió un error al conectar con el servidor.");
            setMatrimonio(null);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSearchActa = (e) => {
        setActaMatrimonio(e.target.value);
        if (searchError) setSearchError(null);
    };

    function edit(e) {
        e.preventDefault();

        if (validate && matrimonio) {
            // 💡 CORRECCIÓN: Inicializar formValues con los datos del acta cargada (matrimonio)
            setFormValues({
                fecha_registro_mat: matrimonio.fecha_registro_mat || "",
                lugar_registro_mat: matrimonio.lugar_registro_mat || "",
                fecha_matrimonio: matrimonio.fecha_matrimonio || "",
                lugar_matrimonio: matrimonio.lugar_matrimonio || "",
                hora_matrimonio: matrimonio.hora_matrimonio || ""
            });

            setValidate(false); // Habilitar Edición

        } else if (!validate) {
            // Bloquear la edición
            setValidate(true);
            alert("Edición Bloqueada.");
        }
    }

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!window.confirm("¿Está seguro de que desea actualizar los datos del Acta de Matrimonio?")) {
            return;
        }

        try {
            // 🚀 CORRECCIÓN CLAVE: Pasar los 5 campos correctos a la función de utilidad
            const response = await updateActaMatrimonio(
                actaMatrimonio,
                fecha_registro_mat,
                lugar_registro_mat,
                fecha_matrimonio,
                lugar_matrimonio,
                hora_matrimonio
            )
            console.log(response, 'respuesta de actualización');
            alert("✅ Acta de Matrimonio actualizada con éxito.");

            // Reiniciar el estado después de una actualización exitosa
            setValidate(true);
            setMatrimonio(null);
            setActaMatrimonio('');
            setFormValues(initialForm);

        } catch (error) {
            console.error("Error al actualizar:", error);
            alert(`❌ Error al actualizar: ${error.message}`);
        }
    }

    // Función que decide qué valor mostrar en el input (original del acta o modificado por el usuario)
    const getInputValue = (key, apiProp) => {
        if (!matrimonio) return '';

        if (!validate) {
            // Edición habilitada: usa el valor del formulario (formValues)
            return formValues[key] || '';
        }

        // Edición bloqueada: usa el valor original del acta (matrimonio)
        return matrimonio[apiProp] || '';
    };

    return (
        <div className="container" >
            <div className="input-group-sm d-flex align-items-center justify-content-center flex-column">

                <div className='mb-3 mt-3 input-group' style={{ maxWidth: '300px' }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="N° Acta de Matrimonio"
                        onChange={handleSearchActa}
                        value={actaMatrimonio}
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-dark"
                        type="button"
                        onClick={search}
                        disabled={isLoading || !actaMatrimonio}
                    >
                        {isLoading ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-search me-1"></i>} Buscar
                    </button>
                </div>
                {searchError && <p className="text-danger">{searchError}</p>}

                {matrimonio && (
                    <>
                        < fieldset
                            // disabled={validate} // Deshabilita todos los inputs si validate es true
                            className="p-4 rounded-3 shadow"
                            style={{
                                backgroundColor: '#212529',
                                maxHeight: '95vh',
                                overflowY: 'auto'
                            }}
                        >
                            <legend className="text-light">Actualización de Datos de Matrimonio (Acta N° {matrimonio.acta_matrimonio})</legend>
                            <div className="row text-light mb-3">

                                {/* INPUTS DE DATOS DE REGISTRO */}

                                <div className="row text-light mb-3">
                                    {/* INPUTS DE DATOS DE REGISTRO */}

                                    <div className="col-md-3">
                                        <label htmlFor="fecha_registro_mat" className="form-label">Fecha de Registro Matrimonio</label>
                                        <input type="date" className="form-control" name="fecha_registro_mat"
                                            value={getInputValue('fecha_registro_mat', 'fecha_registro_mat')}
                                            onChange={handleInputChange}
                                            disabled={validate} // 👈 Agregado
                                        />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="lugar_registro_mat" className="form-label">Lugar de Registro Matrimonio</label>
                                        <input type="text" className="form-control" name="lugar_registro_mat"
                                            value={getInputValue('lugar_registro_mat', 'lugar_registro_mat')}
                                            onChange={handleInputChange}
                                            disabled={validate} // 👈 Agregado
                                        />
                                    </div>

                                    {/* INPUTS DE DATOS DE MATRIMONIO */}

                                    <div className="col-md-3">
                                        <label htmlFor="fecha_matrimonio" className="form-label">Fecha de Matrimonio</label>
                                        <input type="date" className="form-control" name="fecha_matrimonio"
                                            value={getInputValue('fecha_matrimonio', 'fecha_matrimonio')}
                                            onChange={handleInputChange}
                                            disabled={validate} // 👈 Agregado
                                        />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="lugar_matrimonio" className="form-label">Lugar de Matrimonio</label>
                                        <input type="text" className="form-control" name="lugar_matrimonio"
                                            value={getInputValue('lugar_matrimonio', 'lugar_matrimonio')}
                                            onChange={handleInputChange}
                                            disabled={validate} // 👈 Agregado
                                        />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="hora_matrimonio" className="form-label">Hora de Matrimonio</label>
                                        <input type="time" className="form-control" name="hora_matrimonio"
                                            value={getInputValue('hora_matrimonio', 'hora_matrimonio')}
                                            onChange={handleInputChange}
                                            disabled={validate} // 👈 Agregado
                                        />
                                    </div>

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
                                </div>
                            </div>
                        </fieldset>
                    </>

                )}

            </div>
        </div >
    )
}

export default MatrimoniosUpdate