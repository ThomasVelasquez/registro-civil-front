import { useNavigate } from "react-router-dom"

const DivorcioPage = () => {
  const navigate = useNavigate();

    const titles = [
        { title: "Registrar Divorcio", id: 1, subtitle: "Registra un nuevo divorcio en tu registro civil", path: '/registrar-divorcio' },
        { title: "Lista de Divorcios", id: 2, subtitle: "Muestra la lista de divorcios en tu registro civil", path: '/divorcios-lista' },
        { title: "Actualizar datos de Divorcio", id: 3, subtitle: "Actualiza  tu divorcio con tu sentencia de Divorcio", path: '/actualizar-divorcios' },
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

export default DivorcioPage