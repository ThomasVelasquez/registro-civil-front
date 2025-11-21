import { useNavigate } from 'react-router-dom';

const NacimientoPage = () => {

    const navigate = useNavigate();

    const titles = [
        { title: "Registrar Nacimiento", id: 1, subtitle: "Registra un nuevo ciudadano con su partida de nacimiento en tu registro civil", path: '/registrar-nacimientos' },
        { title: "Lista de Nacimientos", id: 2, subtitle: "Muestra la lista de ciudadanos en tu registro civil", path: '/nacimientos-lista' },
        { title: "Actualizar datos de Ciudadano", id: 3, subtitle: "Actualiza la lista de ciudadanos con su cedula de Identidad", path: '/actualizar-nacimientos' },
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

export default NacimientoPage;