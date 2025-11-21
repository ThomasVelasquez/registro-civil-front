import React, { forwardRef } from 'react';

const CertificadoMatrimonio = forwardRef(({ matrimonioData, style }, ref) => { 

    const dataLoaded = matrimonioData && matrimonioData.acta_matrimonio;

    const {
        acta_matrimonio,
        lugar_registro_mat,
        fecha_registro_mat,
        id_empleado,
        id_ciudadanoC1, 
        id_ciudadanoPC1, 
        id_ciudadanoMC1, 
        id_ciudadanoC2, 
        id_ciudadanoPC2, 
        id_ciudadanoMC2, 
        fecha_matrimonio,
        lugar_matrimonio,
        id_ciudadanoMT1, 
        id_ciudadanoMT2, 
    } = dataLoaded ? matrimonioData : {};
    
    const getFullName = (ciudadano) => {
        if (!ciudadano || (!ciudadano.primer_nombre && !ciudadano.primer_apellido)) {
             return "__________________";
        }
        return `${ciudadano.primer_nombre || ''} ${ciudadano.primer_apellido || ''}`.trim() || "__________________"; 
    };
    
    const formatDate = (dateString) => {
        if (!dateString) return "____/____/____";
        try {
            const [year, month, day] = dateString.split('-');
            if (year && month && day) {
                return `${day}/${month}/${year}`;
            }
            return dateString;
        } catch (e) {
            return dateString;
        }
    };


    return (
        <div 
            ref={ref} 
            className="certificado-container p-5 bg-white border border-dark" 
            style={{ 
                ...style, 
                maxWidth: '800px', 
                margin: '0 auto', 
                fontSize: '12pt', 
                fontFamily: 'serif',
                minHeight: '1100px'
            }}
        >
            
            {dataLoaded ? (
                <>
                    <header className="text-center mb-5">
                        <h1 style={{ fontSize: '16pt' }}>ACTA DE MATRIMONIO</h1>
                        <h3 className="mt-4" style={{ fontSize: '14pt' }}>REPÚBLICA BOLIVARIANA DE VENEZUELA</h3>
                        <h3 style={{ fontSize: '14pt' }}>MARACAIBO, ESTADO ZULIA</h3>
                        <h3 style={{ fontSize: '14pt' }}>UNIDAD DE REGISTRO CIVIL</h3>
                        
                        <p className="mt-4" style={{ fontSize: '12pt' }}>
                            N° **{acta_matrimonio}** </p>
                    </header>

                    <section className="cuerpo-acta text-justify" style={{ lineHeight: '1.8' }}>
                        <p>
                            En la ciudad de **{lugar_registro_mat}**, a **{formatDate(fecha_registro_mat)}**, comparecen ante mí, 
                            **{getFullName(id_empleado)}** (Registrador Civil), los ciudadanos **{getFullName(id_ciudadanoC1)}** (hijo/a de 
                            **{getFullName(id_ciudadanoPC1)}** y **{getFullName(id_ciudadanoMC1)}**) y **{getFullName(id_ciudadanoC2)}** (hijo/a de 
                            **{getFullName(id_ciudadanoPC2)}** y **{getFullName(id_ciudadanoMC2)}**) quienes manifestaron su voluntad de contraer 
                            matrimonio.
                        </p>
                        
                        <p>
                            El presente acto de matrimonio tuvo lugar en **{lugar_matrimonio}**, el día **{formatDate(fecha_matrimonio)}**. Los contrayentes 
                            son mayores de edad y declararon estar en pleno uso de sus facultades mentales para contraer matrimonio.
                        </p>

                        <p>
                            Como testigos de este enlace matrimonial, estuvieron presentes los señores **{getFullName(id_ciudadanoMT1)}** y 
                            **{getFullName(id_ciudadanoMT2)}**, que dieron fe de la celebración del matrimonio entre los ciudadanos portadores. 
                            Por tanto, yo, en calidad de Registrador Civil, certifico el matrimonio a través de la presente acta número **{acta_matrimonio}**.
                        </p>
                    </section>
                    
                    <footer className="mt-5 pt-5">
                        <div className="d-flex justify-content-center text-center">
                            <div style={{ flex: 1 }}>
                                <p className="mb-0">**{getFullName(id_empleado)}**</p>
                                <hr className="w-50 mx-auto" style={{ borderTop: '1px solid black' }} />
                                <p className="mt-1" style={{ fontSize: '10pt' }}>Registrador Civil</p>
                            </div>
                        </div>

                        <div className="row mt-5 text-center">
                            <div className="col-6">
                                <p className="mb-0">**{getFullName(id_ciudadanoC1)}**</p>
                                <hr className="w-75 mx-auto" style={{ borderTop: '1px solid black' }} />
                                <p className="mt-1" style={{ fontSize: '10pt' }}>Cónyuge</p>
                            </div>
                            <div className="col-6">
                                <p className="mb-0">**{getFullName(id_ciudadanoC2)}**</p>
                                <hr className="w-75 mx-auto" style={{ borderTop: '1px solid black' }} />
                                <p className="mt-1" style={{ fontSize: '10pt' }}>Cónyuge</p>
                            </div>
                        </div>

                        <div className="row mt-5 text-center">
                            <div className="col-6">
                                <p className="mb-0">**{getFullName(id_ciudadanoMT1)}**</p>
                                <hr className="w-75 mx-auto" style={{ borderTop: '1px solid black' }} />
                                <p className="mt-1" style={{ fontSize: '10pt' }}>Testigo</p>
                            </div>
                            <div className="col-6">
                                <p className="mb-0">**{getFullName(id_ciudadanoMT2)}**</p>
                                <hr className="w-75 mx-auto" style={{ borderTop: '1px solid black' }} />
                                <p className="mt-1" style={{ fontSize: '10pt' }}>Testigo</p>
                            </div>
                        </div>
                        
                        <div className="mt-5 text-center">
                            <p className="mb-1">Lugar de Registro: **{lugar_registro_mat}**</p>
                            <p>Fecha de Registro: **{formatDate(fecha_registro_mat)}**</p>
                        </div>

                    </footer>
                </>
            ) : (
                <div style={{ padding: '200px', textAlign: 'center' }}></div>
            )}

        </div>
    );
}); 

export default CertificadoMatrimonio;