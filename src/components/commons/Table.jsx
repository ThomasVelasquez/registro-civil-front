import { useState, useEffect } from 'react';

const Table = ({ title, searchLabel, headers, data, searchKeys }) => { 
    
    const [searchText, setSearchText] = useState('');
    // Inicializamos filteredData con los datos completos
    const [filteredData, setFilteredData] = useState(data); 

    const colSpanCount = headers.length;

    useEffect(() => {
        // Asegura que data y searchKeys estén presentes
        if (!data || !searchKeys || searchKeys.length === 0) {
            setFilteredData(data || []);
            return;
        }

        const lowerTerm = searchText.trim().toLowerCase();

        if (!lowerTerm) {
            setFilteredData(data);
            return;
        }

        const filtered = data.filter(row => {
            // ⭐️ Lógica de filtrado DINÁMICO ⭐️
            // Itera sobre las claves proporcionadas en la prop 'searchKeys'
            return searchKeys.some(key => {
                // Obtenemos el valor de la fila para la clave actual (ej: row["cedula_c1"])
                const value = String(row[key] || '').toLowerCase();
                // Retorna true si el término de búsqueda está incluido en el valor
                return value.includes(lowerTerm);
            });
        });

        setFilteredData(filtered);

    }, [searchText, data, headers, searchKeys]); // 'searchKeys' debe ir en las dependencias

    const handleSearchChange = (e) => {
        setSearchText(e.target.value);
    };


    return (
        <div className="container-fluid mt-4">
            <h3 className='text-center mt-5 mb-4'>{title}</h3>

            <div className="p-3 mb-4 w-50 d-flex mx-auto text-center">
                <div className="mb-3 d-flex flex-column align-items-center w-100">
                    <label htmlFor={`search-input-${title}`} className="form-label fw-bold text-muted mb-2">
                        {searchLabel}
                    </label>
                    <div className="input-group-sm d-flex align-items-center justify-content-center">
                        <input
                            type="text"
                            className="form-control-sm"
                            id={`search-input-${title}`}
                            placeholder="Buscar..."
                            aria-label={searchLabel}
                            value={searchText}
                            onChange={handleSearchChange}
                        />
                        <button
                            className="btn btn-dark"
                            type="button"
                        >
                            <i className="bi bi-search me-1"></i> Buscar
                        </button>
                    </div>
                </div>
            </div>

            <div className="table-responsive">
                <table className="table table-striped table-hover shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            {headers.map((header, index) => (
                                <th scope="col" key={index}>{header.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData && filteredData.length > 0 ? (
                            filteredData.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {headers.map((header, cellIndex) => (
                                        <td key={cellIndex}>
                                            {row[header.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={colSpanCount} className="text-center text-muted">
                                    No hay resultados disponibles.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;