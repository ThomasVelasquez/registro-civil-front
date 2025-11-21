const Message = ({ message, values , nacimiento}) => {
    console.log(values)
    return (
        <div className="w-50">
            <div tabindex="-1">
                <div class="modal-dialog alert alert-info">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">{message || "Ciudadano creado"}</h5>
                        </div>
                        <div class="modal-body">
                            {"Nombres: " + values.first_name + " " + values.second_name}<br />
                            {"Apellidos: " + values.first_lastName + " " + values.second_lastName}<br />
                            {"Cedula: " + values.id_number}<br />
                            {"Genero: " + values.gender}<br />
                            {"Fecha Nacimiento: " + values.birthDate}<br />
                            {"Nacionalidad: " + values.nacionalidad}<br />
                            {"Estado Civil: " + values.civilStatus}<br />
                            {"Ocupacion: " + values.profession}<br />
                            {"Direccion: " + values.address}<br />
                        </div>
                        <div class="modal-footer">
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Message