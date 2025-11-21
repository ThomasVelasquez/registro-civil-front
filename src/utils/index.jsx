import axios from "axios";

export const baseUrl = 'http://127.0.0.1:5000/api/v1';

export const getCiudadanosUrl = async () => {
    const response = await fetch(baseUrl + '/ciudadanos');

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}. Verifique CORS en Flask.`);
    }

    const data = response.json();
    return data;
};

export const getCiudadanoUrl = async (cedula) => {
    const response = await fetch(baseUrl + `/ciudadanos/${cedula}`);

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}. Verifique CORS en Flask.`);
    }

    const data = response.json();
    return data;
};

export const createCiudadano = async (cedula, primer_nombre, segundo_nombre, primer_apellido,
    segundo_apellido, genero, nacionalidad, estado_civil,
    domicilio, fecha_nacimiento, profesion) => {

    const payload = {
        cedula, primer_nombre, segundo_nombre, primer_apellido,
        segundo_apellido, genero, nacionalidad, estado_civil,
        domicilio, fecha_nacimiento, profesion
    }

    const response = await axios.post(`${baseUrl}/ciudadanos`, payload);

    return response

}

export const updateCiudadano = async (cedula, primer_nombre, segundo_nombre, primer_apellido,
    segundo_apellido, genero, nacionalidad, estado_civil,
    domicilio, fecha_nacimiento, profesion) => {

    const payload = {
        cedula, primer_nombre, segundo_nombre, primer_apellido,
        segundo_apellido, genero, nacionalidad, estado_civil,
        domicilio, fecha_nacimiento, profesion
    }

    const response = await axios.put(`${baseUrl}/ciudadanos/${cedula}`, payload);

    return response

}

export const partialUpdateCiudadano = async (id, first_name, second_name, first_lastName, second_lastName, gender, address) => {
    const payload = {
        first_name, second_name, first_lastName, second_lastName, gender, address
    }

    const response = await axios.patch(`${baseUrl}/ciudadanos/${id}`, payload)
    return response?.data
}

/* NACIMIENTOS */

export const createNacimiento = async (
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
    documentos_presentandos) => {

    const payload = {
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
        documentos_presentandos
    }

    console.log(payload, 'valores de payload')

    const response = await axios.post(`${baseUrl}/nacimientos`, payload);
    return response
}

export const getNacimientosList = async () => {
    const response = await axios.get(`${baseUrl}/nacimientos/actas/ciudadanos`)
    return response?.data
}

export const getNacimientoActaDetallada = async (id) => {
    const response = await axios.get(`${baseUrl}/nacimientos/${id}/detallada`)
    return response?.data
}

export const nacimientoUpdate = async (
    id,
    acta_nacimiento,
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
    documentos_presentandos) => {

    const payload = {
        acta_nacimiento,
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
        documentos_presentandos
    }

    const response = await axios.get(`${baseUrl}/nacimientos/${id}`, payload)
    return response?.data
}

export const partialUpdateNacimiento = async (
    id, lugar_nacimiento, hora_nacimiento,
    nro_certificado_medico, fecha_expedicion_cert,
    lugar_registro_nac) => {

    const payload = {
        lugar_nacimiento, hora_nacimiento,
        nro_certificado_medico, fecha_expedicion_cert,
        lugar_registro_nac
    }

    const response = await axios.patch(`${baseUrl}/nacimientos/${id}`, payload)
    return response
}



/* MATRIMONIOS */

export const getMatrimoniosList = async () => {
    const response = await axios.get(`${baseUrl}/matrimonios/actas`)
    return response?.data
}

export const getActaMatrimonioById = async (id) => {
    const response = await axios.get(`${baseUrl}/matrimonios/${id}`)
    return response?.data
}

export const getDataCertificateMatrimonio = async (id) => {
    const response = await axios.get(`${baseUrl}/matrimonios/certificado/${id}`)
    return response?.data
}



export const createMatrimonios = async (
    numero_folio,
    numero_tomo,
    fecha_registro_mat,
    lugar_registro_mat,
    id_empleado,
    fecha_matrimonio,
    lugar_matrimonio,
    hora_matrimonio,
    id_ciudadanoC1,
    id_ciudadanoC2,
    id_ciudadanoMC1,
    id_ciudadanoPC1,
    id_ciudadanoMC2,
    id_ciudadanoPC2,
    id_ciudadanoMT1,
    id_ciudadanoMT2,) => {

    const payload = {
        numero_folio,
        numero_tomo,
        fecha_registro_mat,
        lugar_registro_mat,
        id_empleado,
        fecha_matrimonio,
        lugar_matrimonio,
        hora_matrimonio,
        id_ciudadanoC1,
        id_ciudadanoC2,
        id_ciudadanoMC1,
        id_ciudadanoPC1,
        id_ciudadanoMC2,
        id_ciudadanoPC2,
        id_ciudadanoMT1,
        id_ciudadanoMT2
    }

    const response = await axios.post(`${baseUrl}/matrimonios`, payload)
    return response?.data
}

export const updateActaMatrimonio = async (
    id,
    fecha_registro_mat,
    lugar_registro_mat,
    fecha_matrimonio,
    lugar_matrimonio,
    hora_matrimonio
) => {

    const payload = {
        fecha_registro_mat,
        lugar_registro_mat,
        fecha_matrimonio,
        lugar_matrimonio,
        hora_matrimonio,
    }

    const response = await axios.patch(`${baseUrl}/matrimonios/${id}`, payload)
    return response?.data
}

/* EMPLEADOS */

export const getEmpleadosList = async () => {
    const response = await axios.get(`${baseUrl}/empleados/detalles`)
    return response?.data
}

export const getEmpleadoId = async (id) => {
    const response = await axios.get(`${baseUrl}/empleados/buscar_id?numero=${id}`)
    return response
}

export const createEmpleado = async (numero_empleado, id_ciudadano, oficina_registro, numero_resolucion, fecha_resolucion, numero_gaceta, fecha_gaceta) => {

    const payload = {
        numero_empleado, id_ciudadano, oficina_registro, numero_resolucion, fecha_resolucion, numero_gaceta, fecha_gaceta
    }

    const response = await axios.post(`${baseUrl}/empleados`, payload)
    return response?.data
}



/* DIVORCIOS */

export const getDivorciosList = async () => {
    const response = await axios.get(`${baseUrl}/divorcios/detalles`)
    return response?.data
}

export const createDivorcio = async (
    numero_expediente, asunto_principal, numero_folio, numero_tomo,
    fecha_registro_div, lugar_registro_div,
    id_empleado,
    fecha_sentencia, lugar_sentencia,
    poder_judicial, nombre_abogado, numero_ipsa_abogado,
    acta_matrimonio, motivo
) => {

    const payload = {
        numero_expediente, asunto_principal, numero_folio, numero_tomo,
        fecha_registro_div, lugar_registro_div,
        id_empleado,
        fecha_sentencia, lugar_sentencia,
        poder_judicial, nombre_abogado, numero_ipsa_abogado,
        acta_matrimonio, motivo
    }

    const response = await axios.post(`${baseUrl}/divorcios`, payload)
    return response

}

export const getActaDivorcioById = async (sentencia_id) => {
    const response = await axios.get(`${baseUrl}/divorcios/${sentencia_id}`);
    return response.data;
}

export const updateActaDivorcio = async (
    sentencia_id, 
    lugar_sentencia, poder_judicial, asunto_principal, motivo, 
    lugar_registro_div, nombre_abogado, numero_ipsa_abogado
) => {
    const payload = {
        lugar_sentencia, 
        poder_judicial, 
        asunto_principal, 
        motivo, 
        lugar_registro_div, 
        nombre_abogado, 
        numero_ipsa_abogado,
    };

    const response = await axios.patch(`${baseUrl}/divorcios/${sentencia_id}`, payload);
    return response.data;
};

/* DEFUNCIONES */

export const getDefuncionesList = async () => {
    const response = await axios.get(`${baseUrl}/defunciones/detalles`)
    return response?.data
}

export const getActaDefuncionById = async (id) => {
    const response = await axios.get(`${baseUrl}/defunciones/${id}`)
    return response?.data
}
export const updateDefuncion = async (id, fecha_fallecimiento, lugar_fallecimiento, hora_fallecimiento, causa, forma,
    nro_certificado_def, fecha_expedicion_def, autoridad_expide_def,
    numero_mpps_autoridad_def, denominacion_dependencia_salud) => {

    const payload = {
        fecha_fallecimiento, lugar_fallecimiento, hora_fallecimiento, causa, forma,
        nro_certificado_def, fecha_expedicion_def, autoridad_expide_def,
        numero_mpps_autoridad_def, denominacion_dependencia_salud
    }

    const response = await axios.patch(`${baseUrl}/defunciones/${id}`, payload)
    return response?.data
}

export const createDefuncion = async (
    numero_folio,
    numero_tomo,
    fecha_registro_def,
    lugar_registro_def,
    id_empleado,
    id_ciudadano,
    fecha_fallecimiento,
    lugar_fallecimiento,
    hora_fallecimiento,
    causa,
    forma,
    nro_certificado_def,
    fecha_expedicion_def,
    autoridad_expide_def,
    numero_mpps_autoridad_def,
    denominacion_dependencia_salud,
    id_ciudadano_declarante,
    relacion_con_fallecido,
    id_ciudadanoC,
    id_ciudadano_FM,
    id_ciudadano_FP
) => {

    const payload = {
        numero_folio,
        numero_tomo,
        fecha_registro_def,
        lugar_registro_def,
        id_empleado,
        id_ciudadano,
        fecha_fallecimiento,
        lugar_fallecimiento,
        hora_fallecimiento,
        causa,
        forma,
        nro_certificado_def,
        fecha_expedicion_def,
        autoridad_expide_def,
        numero_mpps_autoridad_def,
        denominacion_dependencia_salud,
        id_ciudadano_declarante,
        relacion_con_fallecido,
        id_ciudadanoC,
        id_ciudadano_FM,
        id_ciudadano_FP
    }

    const response = await axios.post(`${baseUrl}/defunciones`, payload)
    return response?.data
}


export const allReportes = async () => {
    const response = await axios.get(`${baseUrl}/reportes/volumen`)
    return response?.data
}