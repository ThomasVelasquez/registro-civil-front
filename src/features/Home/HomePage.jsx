const HomePage = () => {

    const titles = [
        { title: "Registrar Empleado", id: 1, subtitle: "Puedes registrar empleados para la creacion de registros" },
        { title: "Registrar Ciudadano", id: 2, subtitle: "Registra personas que aun no forman parte de tu BDD" },
        { title: "Registrar Nacimiento", id: 3, subtitle: "Registra los nacimientos ocurridos en tu localidad" },
        { title: "Registrar Matrimonio", id: 4, subtitle: "Registra los matrimonios ocurridos en tu localidad" },
        { title: "Registrar Divorcio", id: 5, subtitle: "Registra los divorcios ocurridos en tu localidad" },
        { title: "Registrar Defuncion", id: 6, subtitle: "Registra las defunciones ocurridas en tu localidad" },
        { title: "Solicitar Certificado", id: 7, subtitle: "Solicita certificados de nacimiento, matrimonio o defuncion" },
        { title: "Configuracion", subtitle: "Cambia y modifica las visualizaciones o datos estaticos", id: 8 },
    ]


    return (
        <div className="container">
            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
                {titles.map(({ title, id, subtitle }) => (
                    <div className="card" style={{ width: "18rem" }} key={id}>
                        <div className="card-body">
                            <h5 className="card-title">{title}</h5>
                            <h6 className="card-subtitle mb-2 text-body-secondary">{subtitle}</h6>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HomePage;