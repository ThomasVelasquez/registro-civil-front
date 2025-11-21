import { useState } from "react"
import { useForm } from "../../hooks/useForm"
import { getActaDivorcioById, updateActaDivorcio } from "../../utils"; 

const initialForm = {
    lugar_sentencia: "",
    poder_judicial: "",
    asunto_principal: "",
    motivo: "",
    lugar_registro_div: "",
    nombre_abogado: "",
    numero_ipsa_abogado: ""
};

const DivorciosUpdate = () => {

    const [formValues, handleInputChange, setFormValues] = useForm(initialForm)
    const [sentenciaId, setSentenciaId] = useState(''); 
    const [divorcio, setDivorcio] = useState(null); 
    const [validate, setValidate] = useState(true); 
    const [isLoading, setIsLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);

    const { 
        lugar_sentencia, poder_judicial, asunto_principal, 
        motivo, lugar_registro_div, nombre_abogado, numero_ipsa_abogado 
    } = formValues;


    async function search() {
        if (!sentenciaId) {
            setSearchError("Por favor, ingrese el número de Sentencia de Divorcio.");
            return;
        }

        setIsLoading(true);
        setSearchError(null);
        setDivorcio(null);
        setValidate(true); 
        setFormValues(initialForm); 

        try {
            const response = await getActaDivorcioById(sentenciaId);

            if (response && response?.sentencia_divorcio) {
                setDivorcio(response);
                alert(`Sentencia N° ${sentenciaId} cargada con éxito.`);
            } else {
                setSearchError(`Sentencia de Divorcio N° ${sentenciaId} no encontrada.`);
                setDivorcio(null);
            }
        } catch (error) {
            console.error("Error al buscar sentencia de divorcio:", error);
            setSearchError(`Error al buscar la Sentencia N° ${sentenciaId}. Verifique el número.`); 
            setDivorcio(null);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSearchActa = (e) => {
        setSentenciaId(e.target.value); 
        if (searchError) setSearchError(null);
    };


    function edit(e) {
        e.preventDefault();

        if (validate && divorcio) {
            setFormValues({
                lugar_sentencia: divorcio.lugar_sentencia || "",
                poder_judicial: divorcio.poder_judicial || "",
                asunto_principal: divorcio.asunto_principal || "",
                motivo: divorcio.motivo || "",
                lugar_registro_div: divorcio.lugar_registro_div || "",
                nombre_abogado: divorcio.nombre_abogado || "",
                numero_ipsa_abogado: divorcio.numero_ipsa_abogado || ""
            });

            setValidate(false); 
            alert("Edición Habilitada.");

        } else if (!validate) {
            setValidate(true);
            alert("Edición Bloqueada.");
        }
    }


    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!window.confirm("¿Está seguro de que desea actualizar los datos de la Sentencia de Divorcio?")) {
            return;
        }

        try {
            const response = await updateActaDivorcio(
                sentenciaId,
                lugar_sentencia,
                poder_judicial,
                asunto_principal,
                motivo,
                lugar_registro_div,
                nombre_abogado,
                numero_ipsa_abogado
            )
            console.log(response, 'respuesta de actualización');
            alert("✅ Sentencia de Divorcio actualizada con éxito.");

            setValidate(true);
            setDivorcio(null);
            setSentenciaId(''); 
            setFormValues(initialForm);

        } catch (error) {
            console.error("Error al actualizar:", error);
            alert(`❌ Error al actualizar: ${error.message}`);
        }
    }


    const getInputValue = (key, apiProp) => {
        if (!divorcio) return '';

        if (!validate) {
            return formValues[key] || '';
        }

        return divorcio[apiProp] || '';
    };


    return (
        <div className="container" >
            <div className="input-group-sm d-flex align-items-center justify-content-center flex-column">

                <div className='mb-3 mt-3 input-group' style={{ maxWidth: '300px' }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="N° Sentencia de Divorcio" 
                        onChange={handleSearchActa}
                        value={sentenciaId} 
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-dark"
                        type="button"
                        onClick={search}
                        disabled={isLoading || !sentenciaId} 
                    >
                        {isLoading ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-search me-1"></i>} Buscar
                    </button>
                </div>
                {searchError && <p className="text-danger">{searchError}</p>} 
                
                {divorcio && (
                    <>
                        < fieldset
                            className="p-4 rounded-3 shadow"
                            style={{
                                backgroundColor: '#212529',
                                maxHeight: '95vh',
                                overflowY: 'auto'
                            }}
                        >
                            <legend className="text-light">Actualización de Sentencia de Divorcio (N° {divorcio.sentencia_divorcio})</legend>
                            
                            <div className="row text-light mb-3">
                                
                                <div className="col-md-3">
                                    <label htmlFor="lugarSentencia" className="form-label">Lugar Sentencia</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="lugar_sentencia"
                                        id="lugarSentencia"
                                        value={getInputValue('lugar_sentencia', 'lugar_sentencia')}
                                        disabled={validate} 
                                        onChange={handleInputChange} 
                                    />
                                </div>

                                <div className="col-md-3">
                                    <label htmlFor="poderJudicial" className="form-label">Poder Judicial</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="poder_judicial"
                                        id="poderJudicial"
                                        value={getInputValue('poder_judicial', 'poder_judicial')} 
                                        disabled={validate}
                                        onChange={handleInputChange} 
                                    />
                                </div>

                                <div className="col-md-3">
                                    <label htmlFor="asuntoPrincipal" className="form-label">Asunto Principal</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="asunto_principal"
                                        id="asuntoPrincipal"
                                        value={getInputValue('asunto_principal', 'asunto_principal')} 
                                        disabled={validate}
                                        onChange={handleInputChange} 
                                    />
                                </div>
                                
                                <div className="col-md-3">
                                    <label htmlFor="lugarRegistroDiv" className="form-label">Lugar Registro Div.</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="lugar_registro_div"
                                        id="lugarRegistroDiv"
                                        value={getInputValue('lugar_registro_div', 'lugar_registro_div')} 
                                        disabled={validate}
                                        onChange={handleInputChange} 
                                    />
                                </div>
                            </div>
                            
                            <div className="row text-light mb-3 pb-3 mb-4">
                                
                                <div className="col-md-6">
                                    <label htmlFor="motivoDivorcio" className="form-label">Motivo de Divorcio</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="motivo"
                                        id="motivoDivorcio"
                                        value={getInputValue('motivo', 'motivo')} 
                                        disabled={validate}
                                        onChange={handleInputChange} 
                                    />
                                </div>
                                
                                <div className="col-md-3">
                                    <label htmlFor="nombreAbogado" className="form-label">Nombre del Abogado</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nombre_abogado"
                                        id="nombreAbogado"
                                        value={getInputValue('nombre_abogado', 'nombre_abogado')} 
                                        disabled={validate}
                                        onChange={handleInputChange} 
                                    />
                                </div>

                                <div className="col-md-3">
                                    <label htmlFor="numeroIPSA" className="form-label">N° IPSA Abogado</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="numero_ipsa_abogado"
                                        id="numeroIPSA"
                                        value={getInputValue('numero_ipsa_abogado', 'numero_ipsa_abogado')} 
                                        disabled={validate}
                                        onChange={handleInputChange} 
                                    />
                                </div>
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
                        </fieldset>
                    </>
                )}
            </div>
        </div >
    )
}

export default DivorciosUpdate