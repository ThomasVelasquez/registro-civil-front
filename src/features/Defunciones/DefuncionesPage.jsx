import { useNavigate } from "react-router-dom";

const DefuncionesPage = () => {
 const navigate = useNavigate();

    const titles = [
        { title: "Registrar Defunciones", id: 1, subtitle: "Registra una nueva Defuncion en tu registro civil", path: '/registrar-defunciones' },
        { title: "Lista de Matrimonio", id: 2, subtitle: "Muestra la lista de Defunciones en tu registro civil", path: '/defunciones-lista' },
        { title: "Actualizar datos de Matrimonio", id: 3, subtitle: "Actualiza los datos de la Defuncion", path: '/actualizar-defunciones' },
    ]

    return (
        <div className="container">
            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4" >
                {titles.map(({ title, id, subtitle, path }) => (
                    <div
                        className="card"
                        style={{ width: "18rem", cursor: 'pointer' }}
                        key={id}
                        onClick={() => navigate(path)}
                    >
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

export default DefuncionesPage