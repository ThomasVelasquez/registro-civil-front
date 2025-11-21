import { useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { getCiudadanoUrl, updateCiudadano } from '../../utils';
import Message from '../../components/commons/message';

const CiudadanosUpdate = () => {

    const [formValues, handleInputChange, setFormValues] = useForm({
        first_name: '',
        second_name: '',
        first_lastName: '',
        second_lastName: '',
        gender: '',
        nacionalidad: '',
        civilStatus: '',
        birthDate: '',
        profession: '',
        address: ''
    });



    const [cedulaBusqueda, setCedulaBusqueda] = useState('');
    const [ciudadano, setCiudadano] = useState(null);
    const [validate, setValidate] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);
    const [condition, setCondition] = useState(false)

    async function search() {
        if (!cedulaBusqueda) {
            setSearchError("Por favor, ingrese un número de cédula.");
            return;
        }

        setIsLoading(true);
        setSearchError(null);
        setCiudadano(null);
        setValidate(true);
        setFormValues({});

        try {
            const response = await getCiudadanoUrl(cedulaBusqueda);

            if (response && response.cedula) {

                setCiudadano(response);

            } else {
                setSearchError(`Ciudadano con cédula ${cedulaBusqueda} no encontrado.`);
                setCiudadano(null);
            }
        } catch (error) {
            console.error("Error al buscar ciudadano:", error);
            setSearchError("Ocurrió un error al conectar con el servidor.");
            setCiudadano(null);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSearchCiudadano = (e) => {
        setCedulaBusqueda(e.target.value);
        if (searchError) setSearchError(null);
    };

    function edit(e) {
        e.preventDefault();

        if (validate && ciudadano) {

            const {
                primer_nombre, segundo_nombre, primer_apellido,
                segundo_apellido, genero, nacionalidad, estado_civil,
                fecha_nacimiento, profesion, domicilio
            } = ciudadano;

            setFormValues({
                first_name: primer_nombre || '',
                second_name: segundo_nombre || '',
                first_lastName: primer_apellido || '',
                second_lastName: segundo_apellido || '',
                gender: genero || '',
                nacionalidad: nacionalidad || '',
                civilStatus: estado_civil || '',
                birthDate: fecha_nacimiento ? fecha_nacimiento.split('T')[0] : '',
                profession: profesion || '',
                address: domicilio || ''
            });

            setValidate(false);

        } else if (!validate) {
            setValidate(true);
        }
    }


    const [message, setMessage] = useState([])

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!window.confirm("¿Está seguro de que desea actualizar los datos del ciudadano?")) {
            return;
        }

        const {
            first_name, second_name, first_lastName, second_lastName, gender,
            nacionalidad, civilStatus, birthDate, profession, address
        } = formValues;

        const response = await updateCiudadano(ciudadano?.cedula, first_name, second_name, first_lastName, second_lastName, gender, nacionalidad, civilStatus, address, birthDate, profession);
        console.log(response?.data, 'respuesta')
        setMessage(response?.data?.message);
        setCondition(true);

        setValidate(true);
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

                <h3> Ingrese la cédula del ciudadano</h3>
                {searchError && <p className="text-danger mt-2">{searchError}</p>}

                <div className='mb-3 mt-3 input-group' style={{ maxWidth: '300px' }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Cédula..."
                        onChange={handleSearchCiudadano}
                        value={cedulaBusqueda}
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-dark"
                        type="button"
                        onClick={search}
                        disabled={isLoading || !cedulaBusqueda}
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
                            disabled={validate}
                        >
                            <form className="w-100">
                                <h4 className="text-light mb-4 text-center">Datos del Ciudadano (Cédula: {ciudadano.cedula})</h4>

                                <div className="row text-light mb-3">
                                    <div className="col-md-3">
                                        <label htmlFor="first_name" className="form-label">Primer Nombre</label>
                                        <input type="text" className="form-control" name="first_name" id="first_name"
                                            value={getInputValue('first_name', 'primer_nombre')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="second_name" className="form-label">Segundo Nombre</label>
                                        <input type="text" className="form-control" name="second_name" id="second_name"
                                            value={getInputValue('second_name', 'segundo_nombre')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="first_lastName" className="form-label">Primer Apellido</label>
                                        <input type="text" className="form-control" name="first_lastName" id="first_lastName"
                                            value={getInputValue('first_lastName', 'primer_apellido')}
                                            onChange={handleInputChange} />
                                    </div>
                                    <div className="col-md-3">
                                        <label htmlFor="second_lastName" className="form-label">Segundo Apellido</label>
                                        <input type="text" className="form-control" name="second_lastName" id="second_lastName"
                                            value={getInputValue('second_lastName', 'segundo_apellido')}
                                            onChange={handleInputChange} />
                                    </div>
                                </div>

                                <div className="row text-light mb-3">
                                    <div className="col-md-3">
                                        <label htmlFor="genderSelect" className="form-label">Género</label>
                                        <input type="text" className="form-control" name="gender" id="genderSelect"
                                            value={getInputValue('gender', 'genero')}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="nacionalidadSelect" className="form-label">Nacionalidad</label>
                                        <input type="text" className="form-control" name="nacionalidad" id="nacionalidadSelect"
                                            value={getInputValue('nacionalidad', 'nacionalidad')}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="civilStatusSelect" className="form-label">Estado Civil</label>
                                        <input type="text" className="form-control" name="civilStatus" id="civilStatusSelect"
                                            value={getInputValue('civilStatus', 'estado_civil')}
                                            onChange={handleInputChange} />
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="addressInput" className="form-label">Domicilio</label>
                                        <input type="text" className="form-control" name="address" id="addressInput"
                                            value={getInputValue('address', 'domicilio')}
                                            onChange={handleInputChange} />
                                    </div>
                                </div>

                                <div className="row text-light mb-3">
                                    <div className="col-md-3">
                                        <div className="mb-3">
                                            <label htmlFor="birthDateInput" className="form-label">Fecha de Nacimiento</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                name="birthDate"
                                                id="birthDateInput"
                                                onChange={handleInputChange}
                                                value={getInputValue('birthDate', 'fecha_nacimiento', true)}
                                            />
                                        </div>
                                    </div>

                                    <div className="col-md-3">
                                        <label htmlFor="professionSelect" className="form-label">Profesión</label>
                                        <input type='text' className='form-control' name="profession" id="professionSelect"
                                            value={getInputValue('profession', 'profesion')}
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
            {condition && (
                <div className="alert alert-light" role="alert">
                    <Message message={message} values={formValues} />
                </div>
            )}
        </div>
    )
}

export default CiudadanosUpdate;