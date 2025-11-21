import { useState, useEffect } from 'react'
import { useForm } from '../../hooks/useForm'
import { createMatrimonios, getCiudadanoUrl } from '../../utils'

const MatrimoniosRegister = () => {

    const [formValues, handleInputChange] = useForm({
        numero_folio: "",
        numero_tomo: "",
        fecha_registro_mat: "",
        lugar_registro_mat: "",
        id_empleado: "",
        fecha_matrimonio: "",
        lugar_matrimonio: "",
        hora_matrimonio: ""
    })

    const { numero_folio, numero_tomo, fecha_registro_mat,
        lugar_registro_mat, id_empleado, fecha_matrimonio,
        lugar_matrimonio, hora_matrimonio } = formValues;

    const today = new Date().toISOString().split('T')[0];

    const [id_ciudadanoC1, setId_CiudadanoC1] = useState();
    const [id_ciudadanoC2, setId_CiudadanoC2] = useState();
    const [id_ciudadanoMC1, setId_ciudadanoMC1] = useState();
    const [id_ciudadanoPC1, setId_ciudadanoPC1] = useState();
    const [id_ciudadanoMC2, setId_CiudadanoMC2] = useState();
    const [id_ciudadanoPC2, setId_CiudadanoPC2] = useState();
    const [id_ciudadanoMT1, setId_ciudadanoMT1] = useState();
    const [id_ciudadanoMT2, setId_ciudadanoMT2] = useState();

    const [validation, setValidation] = useState(false);



    const [id_1, setId_1] = useState();
    const [id_2, setId_2] = useState();
    const [id_3, setId_3] = useState();
    const [id_4, setId_4] = useState();
    const [id_5, setId_5] = useState();
    const [id_6, setId_6] = useState();
    const [id_7, setId_7] = useState();
    const [id_8, setId_8] = useState();


    const data_ciudadanoC1 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_1)
            setId_CiudadanoC1(response)
        } catch (error) {
            console.error(error, 'error');
            setValidation(false)
        }
    }

    const data_ciudadanoC2 = async (e) => {
        e.preventDefault()

        try {
            const response = await getCiudadanoUrl(id_2)
            setId_CiudadanoC2(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const data_ciudadanoMC1 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_3)
            setId_ciudadanoMC1(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const data_ciudadanoPC1 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_4)
            setId_ciudadanoPC1(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const data_ciudadanoMC2 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_5)
            setId_CiudadanoMC2(response)

        } catch (error) {
            console.error(error, 'error');
        }
    }
    const data_ciudadanoPC2 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_6)
            setId_CiudadanoPC2(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }
    const data_ciudadanoMT1 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_7)
            setId_ciudadanoMT1(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }
    const data_ciudadanoMT2 = async (e) => {
        e.preventDefault()
        try {
            const response = await getCiudadanoUrl(id_8)
            setId_ciudadanoMT2(response)
        } catch (error) {
            console.error(error, 'error');
        }
    }

    const receive = async (e) => {
        e.preventDefault()
        try {
            const response = await createMatrimonios(
                numero_folio, numero_tomo, fecha_registro_mat, lugar_registro_mat,
                id_empleado, fecha_matrimonio, lugar_matrimonio, hora_matrimonio,
                id_ciudadanoC1?.id_ciudadano,
                id_ciudadanoC2?.id_ciudadano, id_ciudadanoMC1?.id_ciudadano,
                id_ciudadanoPC1?.id_ciudadano, id_ciudadanoMC2?.id_ciudadano, id_ciudadanoPC2?.id_ciudadano,
                id_ciudadanoMT1?.id_ciudadano, id_ciudadanoMT2?.id_ciudadano)

            setValidation(true)

        } catch (error) {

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
                <form>

                    <div className="row text-light mb-3">
                        <label className='fs-3 text-light text-center mt-3 mb-3'>Registro de Matrimonio</label>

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
                                <label htmlFor="segundoNombreInput" className="form-label">Fecha de Registro Matrimonio</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="fecha_registro_mat"
                                    id="segundoNombreInput"
                                    value={fecha_registro_mat}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Lugar de Registro Matrimonio</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="lugar_registro_mat"
                                    id="segundoNombreInput"
                                    value={lugar_registro_mat}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row text-light mb-3">
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Numero de Empleado</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="id_empleado"
                                    id="segundoNombreInput"
                                    value={id_empleado}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Fecha Matrimonio</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="fecha_matrimonio"
                                    id="segundoNombreInput"
                                    value={fecha_matrimonio}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Lugar Matrimonio</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="lugar_matrimonio"
                                    id="segundoNombreInput"
                                    value={lugar_matrimonio}
                                    onChange={handleInputChange}
                                    max={today}
                                />
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="mb-3">
                                <label htmlFor="segundoNombreInput" className="form-label">Hora del Matrimonio</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="hora_matrimonio"
                                    id="segundoNombreInput"
                                    value={hora_matrimonio}
                                    onChange={handleInputChange}
                                    max={today}
                                    placeholder='00"00"00'
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row text-light mb-3">

                        <label className='fs-3 text-center'>Datos de los esposos</label>

                        <div className="col-md-6 d-flex align-items-start mt-3">
                            <div className="row w-100">
                                <div className="col-md-5">
                                    <div className="mb-3">
                                        <label htmlFor="cedulaC1" className="form-label">
                                            Cédula del Esposo 1
                                        </label>
                                        <input
                                            className="form-control"
                                            name="cedulaBuscadaC1"
                                            id="cedulaC1"
                                            value={id_1}
                                            onChange={(e) => setId_1(e.target.value)}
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
                                                id_ciudadanoC1
                                                    ? `${id_ciudadanoC1?.primer_nombre || ''} ${id_ciudadanoC1?.primer_apellido || ''}`
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoC1}>
                                            Buscar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 d-flex align-items-start mt-3">
                            <div className="row w-100 ">
                                <div className="col-md-5">
                                    <div className="mb-3">
                                        <label htmlFor="cedulaC2" className="form-label">
                                            Cédula del Esposo 2
                                        </label>
                                        <input
                                            className="form-control"
                                            name="cedulaBuscadaC2"
                                            id="cedulaC2"
                                            value={id_2}
                                            onChange={(e) => setId_2(e.target.value)}
                                            placeholder="XXXXXXXXX"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-5">
                                    <div className="mb-3">
                                        <label htmlFor="nombreC2" className="form-label">Nombre y Apellido</label>
                                        <input
                                            className="form-control"
                                            name="nombre_esposoC2"
                                            id="nombreC2"
                                            value={
                                                id_ciudadanoC2
                                                    ? `${id_ciudadanoC2?.primer_nombre || ''} ${id_ciudadanoC2?.primer_apellido || ''}` // Y ESTO
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoC2}>
                                            Buscar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="row text-light mb-3">

                        <label className='fs-3 text-center'>Datos de los papas Esposo 1</label>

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
                                            value={id_3}
                                            onChange={(e) => setId_3(e.target.value)}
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
                                                id_ciudadanoMC1
                                                    ? `${id_ciudadanoMC1?.primer_nombre || ''} ${id_ciudadanoMC1?.primer_apellido || ''}`
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoMC1}>
                                            Buscar
                                        </button>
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
                                            value={id_4}
                                            onChange={(e) => setId_4(e.target.value)}
                                            placeholder="XXXXXXXXX"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-5">
                                    <div className="mb-3">
                                        <label htmlFor="nombreC2" className="form-label">Nombre y Apellido</label>
                                        <input
                                            className="form-control"
                                            name="nombre_esposoC2"
                                            id="nombreC2"
                                            value={
                                                id_ciudadanoPC1
                                                    ? `${id_ciudadanoPC1?.primer_nombre || ''} ${id_ciudadanoPC1?.primer_apellido || ''}`
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoPC1} >
                                            Buscar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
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
                                                id_ciudadanoMC2
                                                    ? `${id_ciudadanoMC2?.primer_nombre || ''} ${id_ciudadanoMC2?.primer_apellido || ''}`
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoMC2}>
                                            Buscar
                                        </button>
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
                                                id_ciudadanoPC2
                                                    ? `${id_ciudadanoPC2?.primer_nombre || ''} ${id_ciudadanoPC2?.primer_apellido || ''}` // Y ESTO
                                                    : ''
                                            }
                                            disabled={true}
                                            placeholder="Nombre cargado"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <div className="mb-3">
                                        <button className="btn btn-info text-light" onClick={data_ciudadanoPC2} >
                                            Buscar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="row text-light mb-3">

                        <label className="fs-3 text-light text-center" >Datos de los testigos</label>
                        <div className="row text-light mb-3">
                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="cedulaPapa" className="form-label">
                                        Cedula del Primer Testigo
                                    </label>
                                    <input
                                        className="form-control"
                                        name="setCedulaTestigo1Busqueda"
                                        id="cedulaMama"
                                        value={id_7}
                                        onChange={(e) => setId_7(e.target.value)}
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
                                            id_ciudadanoMT1
                                                ? `${id_ciudadanoMT1.primer_nombre || ''} ${id_ciudadanoMT1.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={data_ciudadanoMT1}>
                                        Ingresar
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="row text-light mb-3">
                            <div className="col-md-3">
                                <div className="mb-3">
                                    <label htmlFor="cedulaPapa" className="form-label">
                                        Cedula del Segundo Testigo
                                    </label>
                                    <input
                                        className="form-control"
                                        name="cedula_mama_busqueda"
                                        id="cedulaMama"
                                        value={id_8}
                                        onChange={(e) => setId_8(e.target.value)}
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
                                            id_ciudadanoMT2
                                                ? `${id_ciudadanoMT2.primer_nombre || ''} ${id_ciudadanoMT2.primer_apellido || ''}`
                                                : ''
                                        }
                                        disabled={true}
                                        placeholder="Nombre cargado"
                                    />
                                </div>
                            </div>
                            <div className="col-md-3 d-flex align-items-end">
                                <div className="mb-3">
                                    <button className="btn btn-info text-light" onClick={data_ciudadanoMT2}>
                                        Ingresar
                                    </button>
                                </div>
                            </div>
                        </div>


                    </div>
                    <div className='d-flex justify-content-center' >
                        <button className='btn btn-info text-light' onClick={receive} >
                            Registrar
                        </button>
                    </div>
                </form>
            </fieldset>

            {validation &&
                <div className="alert alert-light bg-green" role="alert">
                    <div className="alert alert alert-info" role="alert">
                        <label className="fs-3" > Felicidades a los Nuevos esposos acta de matrimonio creada.</label>
                        <br />
                        {"Pareja: " + id_ciudadanoC1?.primer_nombre + " " + id_ciudadanoC1?.primer_apellido + " Y " + id_ciudadanoC2?.primer_nombre + " " + id_ciudadanoC2?.primer_apellido}<br />
                        {"Fecha Matrimonio: " + fecha_matrimonio}<br />
                        {"Lugar Matrimonio: " + lugar_matrimonio}<br />
                    </div>
                </div>
            }


        </div>
    )
}

export default MatrimoniosRegister