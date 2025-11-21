
import React, { useState, useRef } from 'react'; 
import { getDataCertificateMatrimonio} from '../../utils'; 
import CertificadoMatrimonio from './CertificadoMatrimonio';

import { useReactToPrint } from 'react-to-print'; 

const MatrimonioCertificadoScreen = () => {

    const [actaId, setActaId] = useState('');
    const [matrimonioData, setMatrimonioData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);
    
    const componentRef = useRef(); 

    const handlePrint = useReactToPrint({
        content: () => componentRef.current, 
        documentTitle: `Acta_Matrimonio_${actaId}`, 
        pageStyle: "@page { size: A4; margin: 1cm; }" 
    });


    const handleSearch = async () => {
        if (!actaId) {
            setSearchError("Por favor, ingrese el número de Acta de Matrimonio.");
            return;
        }

        setIsLoading(true);
        setSearchError(null);
        setMatrimonioData(null); 

        try {
            const data = await getDataCertificateMatrimonio(actaId);

            if (data && data?.acta_matrimonio) {
                setMatrimonioData(data);
                alert(`Acta N° ${actaId} cargada con éxito para generar el certificado.`);
            } else {
                setSearchError(`Acta de Matrimonio N° ${actaId} no encontrada.`);
            }
        } catch (error) {
            console.error("Error al buscar el acta:", error);
            setSearchError(`Error al buscar el Acta N° ${actaId}. Verifique el número o la conexión.`);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleInputChange = (e) => {
        setActaId(e.target.value);
        if (searchError) setSearchError(null);
    };

    return (
        <div className="container p-4">
            <h2 className="text-center mb-4">Generación de Certificado de Matrimonio</h2>

            <div className='mb-5 d-flex justify-content-center'>
                <div className='input-group' style={{ maxWidth: '350px' }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="N° de Acta de Matrimonio"
                        onChange={handleInputChange}
                        value={actaId}
                        disabled={isLoading}
                    />
                    <button
                        className="btn btn-dark"
                        type="button"
                        onClick={handleSearch}
                        disabled={isLoading || !actaId}
                    >
                        {isLoading ? <span className="spinner-border spinner-border-sm"></span> : 'Buscar'}
                    </button>
                </div>
            </div>
            {searchError && <p className="text-danger text-center">{searchError}</p>} 
            
            {matrimonioData && (
                <div className='text-center mb-4'>
                    <button 
                        className='btn btn-success btn-lg' 
                        onClick={handlePrint}
                    >
                        <i className="bi bi-file-earmark-pdf"></i> Descargar/Imprimir Certificado
                    </button>
                </div>
            )}
            
            <div className='d-flex justify-content-center'>
                
                <CertificadoMatrimonio 
                    ref={componentRef} 
                    matrimonioData={matrimonioData} 
                    style={{ display: matrimonioData ? 'block' : 'none' }} 
                /> 
            </div>
        </div>
    );
}

export default MatrimonioCertificadoScreen;