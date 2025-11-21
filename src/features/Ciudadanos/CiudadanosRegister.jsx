import { useState } from "react";
import { useForm } from "../../hooks/useForm";
import "react-datepicker/dist/react-datepicker.css";
import { baseUrl } from "../../utils";
import Message from "../../components/commons/message";

const CiudadanosRegister = () => {
    const [formValues, handleInputChange] = useForm({
        id_number: '',
        first_name: '',
        second_name: '',
        first_lastName: '',
        second_lastName: '',
        gender: '',
        nacionalidad: '',
        civilStatus: '',
        birthDate: new Date().toISOString().split('T')[0],
        profession: '',
        address: ''
    });

    const today = new Date().toISOString().split('T')[0];

    const {
        id_number,
        first_name,
        second_name,
        first_lastName,
        second_lastName,
        gender,
        nacionalidad,
        civilStatus,
        birthDate,
        profession,
        address
    } = formValues;

    const [message, setMessage] = useState()
    const [condition, setCondition] = useState(false)


    async function receive(e) {
        e.preventDefault();

        try {

            const payload = {
                cedula: id_number,
                primer_nombre: first_name,
                segundo_nombre: second_name,
                primer_apellido: first_lastName,
                segundo_apellido: second_lastName,
                genero: gender,
                nacionalidad: nacionalidad,
                estado_civil: civilStatus,
                domicilio: address,
                fecha_nacimiento: birthDate,
                profesion: profession
            };

            const response = await axios.post(`${baseUrl}/ciudadanos`, payload);
            setMessage(response?.data?.message);
            setCondition(true);

        } catch (error) {
            if (error.response) {
                console.error('Error en respuesta del servidor:', error.response.status, error.response.data);
            } else if (error.request) {
                console.error('No hubo respuesta del servidor (posible CORS o network):', error.request);
            } else {
                console.error('Error al crear la request:', error.message);
            }
        }
    }

    return (
        <div className="container-fluid">


            <fieldset
                className="p-4 rounded-3 shadow"
                style={{
                    backgroundColor: '#212529',
                    maxHeight: '95vh',
                    overflowY: 'auto'
                }}
            >
                <form onSubmit={receive} className="w-100">
                    <div className="row text-light mb-3">
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="idNumberInput" className="form-label">Cédula</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="id_number"
                                    id="idNumberInput"
                                    value={id_number}
                                    onChange={handleInputChange}
                                    placeholder="123456789"
                                />
                            </div>
                        </div>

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
                    </div>

                    <div className="row text-light mb-3">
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
                                <label htmlFor="civilStatusSelect" className="form-label">Estado Civil</label>
                                <select
                                    className="form-select"
                                    name="civilStatus"
                                    id="civilStatusSelect"
                                    value={civilStatus}
                                    onChange={handleInputChange}
                                >
                                    <option value="">--Estado Civil--</option>
                                    <option value="Soltero">Soltero</option>
                                    <option value="Casado">Casado</option>
                                    <option value="Divorciado">Divorciado</option>
                                    <option value="Viudo">Viudo</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">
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

                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="professionSelect" className="form-label">Profesión</label>
                                <select
                                    className="form-select"
                                    name="profession"
                                    id="professionSelect"
                                    value={profession}
                                    onChange={handleInputChange}
                                >
                                    <option value="">--Elija la profesión--</option>
                                    <option value="Programador">Programador</option>
                                    <option value="Diseñador">Diseñador</option>
                                    <option value="Arquitecto">Arquitecto</option>
                                </select>
                            </div>
                        </div>

                        <div className="col-md-3"></div>
                    </div>

                    <button type="submit" className="btn btn-info text-light">Registrar</button>
                </form>
            </fieldset>

            {condition && (
                <div className="alert alert-light" role="alert">
                    <Message message={message} values={formValue} />
                </div>
            )}
        </div>
    )
}

export default CiudadanosRegister