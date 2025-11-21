import React, { useEffect, useState } from 'react'
import { allReportes } from '../../utils';

const ListaReportes = () => {

    const [reportes, setReportes] = useState([]);

    useEffect(() => {
        async function getReportes() {
            try {
                const response = await allReportes(); 
                
                // Asumiendo que Flask responde { "data": [...] }
                // Si la respuesta directa es el array, usa response?.data
                // Si es un objeto JSON que envuelve el array, usa response?.data?.data
                // Por ahora, usaremos response?.data como lo tenías:
                setReportes(response?.data || []); 
                
                console.log(response?.data, 'Datos recibidos');
            } catch (error) {
                console.error("Error al cargar reportes:", error);
            }
        }
    
        getReportes();
    }, []) 


    return (
        <div className="container">
            <div className="d-flex flex-wrap gap-3 justify-content-center mt-4" >
                {reportes.length > 0 ? (
                    reportes.map((data, index) => (
                        <div
                            className="card"
                            style={{ width: "18rem", cursor: 'pointer' }}
                            key={index} 
                        >
                            <div className="card-body">
                                {/* 🚨 LÍNEA CORREGIDA: Usar data.tipo en lugar de data */}
                                <h5 className="card-title">{data.tipo}</h5> 
                                <h6 className="card-subtitle mb-2 text-body-secondary">{data.total}</h6>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>Cargando reportes o no hay datos registrados...</p>
                )}
            </div>
        </div>
    )
}

export default ListaReportes