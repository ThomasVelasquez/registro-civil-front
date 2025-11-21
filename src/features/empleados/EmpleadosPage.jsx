import { useNavigate } from "react-router-dom";

const EmpleadosPage = () => {
    const navigate = useNavigate();

    const titles = [
        { title: "Registrar Empleado", id: 1, subtitle: "Registra un nuevo empleado en tu registro civil", path: '/registrar-empleado' },
        { title: "Lista de Empleados", id: 2, subtitle: "Muestra la lista de empleados en tu registro civil", path: '/empleados-lista' },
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



export default EmpleadosPage