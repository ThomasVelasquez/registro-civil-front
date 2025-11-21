import { useNavigate } from 'react-router-dom';


const MatrimoniosPage = () => {
    const navigate = useNavigate();

    const titles = [
        { title: "Registrar Matrimonio", id: 1, subtitle: "Registra un nuevo matrimonio en tu registro civil", path: '/registrar-matrimonios' },
        { title: "Lista de Matrimonio", id: 2, subtitle: "Muestra la lista de matrimonios en tu registro civil", path: '/matrimonios-lista' },
        { title: "Actualizar datos de Matrimonio", id: 3, subtitle: "Actualiza los datos de matrimonio", path: '/actualizar-matrimonios' },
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

export default MatrimoniosPage