import { useRef } from 'react';
import { useBillFormStore } from '../store/BillFormStore';
import { useNavigate } from 'react-router';

export default function Bill() {
  const billRef = useRef<HTMLDivElement>(null);

  const {
    accountNumber,
    issueDate,
    period,
    fullName,
    idNumber,
    address,
    phone,
    email,
    companyName,
    companyNIT,
    companyAddress,
    services,
    bank,
    accountType,
    bankAccountNumber,
    accountHolder,
    getSubtotal,
    getTotalValue,
  } = useBillFormStore();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const navigate = useNavigate();

  const handleDownloadPDF = async () => {
    if (!billRef.current) return;

    try {
      // Importar las librerías dinámicamente solo cuando se necesitan
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      // Ocultar el botón temporalmente
      const button = document.querySelector('.download-button') as HTMLElement;
      if (button) button.style.display = 'none';

      const canvas = await html2canvas(billRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;

      pdf.addImage(
        imgData,
        'PNG',
        imgX,
        imgY,
        imgWidth * ratio,
        imgHeight * ratio,
      );

      const fileName = `Cuenta_Cobro_${accountNumber || 'CC-2024-001'}_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);

      // Mostrar el botón nuevamente
      if (button) button.style.display = 'flex';
    } catch (error) {
      console.error('Error al generar el PDF:', error);
      alert('Hubo un error al generar el PDF. Por favor, intenta nuevamente.');
    }
  };

  const subtotal = getSubtotal();
  const total = getTotalValue();

  return (
    <div style={{ position: 'relative' }}>
      <button onClick={handleDownloadPDF} className="download-button">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Descargar PDF
      </button>
      <button
        style={{ top: '80px' }}
        onClick={() => navigate('/')}
        className="download-button"
      >
        Atras
      </button>

      <div className="container" ref={billRef}>
        <div className="header">
          <h1>CUENTA DE COBRO</h1>
          <p>Servicios Profesionales de Desarrollo de Software</p>
        </div>

        <div className="info-section">
          <div className="info-row">
            <div className="info-label">Número de Cuenta:</div>
            <div className="info-value">{accountNumber || 'CC-2024-001'}</div>
          </div>
          <div className="info-row">
            <div className="info-label">Fecha de Emisión:</div>
            <div className="info-value" id="currentDate">
              {issueDate || new Date().toLocaleDateString('es-CO')}
            </div>
          </div>
          <div className="info-row">
            <div className="info-label">Período:</div>
            <div className="info-value">{period || 'Diciembre 2024'}</div>
          </div>
        </div>

        <div className="section-title">DATOS DEL PRESTADOR DE SERVICIOS</div>
        <div className="info-section">
          <div className="info-row">
            <div className="info-label">Nombre Completo:</div>
            <div className="info-value">
              {fullName || '[Tu Nombre Completo]'}
            </div>
          </div>
          <div className="info-row">
            <div className="info-label">Cédula de Ciudadanía:</div>
            <div className="info-value">
              {idNumber || '[Tu Número de Cédula]'}
            </div>
          </div>
          <div className="info-row">
            <div className="info-label">Dirección:</div>
            <div className="info-value">{address || '[Tu Dirección]'}</div>
          </div>
          <div className="info-row">
            <div className="info-label">Teléfono:</div>
            <div className="info-value">{phone || '[Tu Teléfono]'}</div>
          </div>
          <div className="info-row">
            <div className="info-label">Correo Electrónico:</div>
            <div className="info-value">{email || '[Tu Email]'}</div>
          </div>
        </div>

        <div className="section-title">DATOS DEL CONTRATANTE</div>
        <div className="info-section">
          <div className="info-row">
            <div className="info-label">Razón Social:</div>
            <div className="info-value">
              {companyName || '[Nombre de la Empresa]'}
            </div>
          </div>
          <div className="info-row">
            <div className="info-label">NIT:</div>
            <div className="info-value">
              {companyNIT || '[NIT de la Empresa]'}
            </div>
          </div>
          <div className="info-row">
            <div className="info-label">Dirección:</div>
            <div className="info-value">
              {companyAddress || '[Dirección de la Empresa]'}
            </div>
          </div>
        </div>

        <div className="section-title">DETALLE DE SERVICIOS PRESTADOS</div>
        <table className="detail-table">
          <thead>
            <tr>
              <th>Descripción del Servicio</th>
              <th style={{ textAlign: 'center' }}>Horas</th>
              <th style={{ textAlign: 'right' }}>Valor por Hora</th>
              <th style={{ textAlign: 'right' }}>Valor Total</th>
            </tr>
          </thead>
          <tbody style={{ color: '#2c3e50' }}>
            {services.map((service) => {
              const serviceTotal =
                (parseFloat(service.hours) || 0) *
                (parseFloat(service.ratePerHour) || 0);
              return (
                <tr key={service.id}>
                  <td>
                    {service.description ||
                      'Servicios Profesionales como Analista de Desarrollo de Software'}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {service.hours || '0'}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {service.ratePerHour
                      ? formatCurrency(parseFloat(service.ratePerHour))
                      : '$0'}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {formatCurrency(serviceTotal)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="info-section">
          <p style={{ color: '#7f8c8d', fontSize: '14px', lineHeight: '1.6' }}>
            <strong>Descripción de actividades realizadas:</strong>
            <br />
            Análisis, diseño, desarrollo, pruebas e implementación de soluciones
            de software según requerimientos del proyecto. Incluye desarrollo de
            funcionalidades, corrección de errores, optimización de código,
            documentación técnica, y participación en reuniones de seguimiento
            durante el período especificado.
          </p>
        </div>

        <div className="total-section">
          <div className="total-row">
            <span style={{ color: '#2c3e50' }}>Subtotal:</span>
            <span style={{ color: '#2c3e50' }}>
              {subtotal > 0 ? formatCurrency(subtotal) : '$0'}
            </span>
          </div>
          <div className="total-row final">
            <span>VALOR TOTAL A PAGAR:</span>
            <span>{total > 0 ? formatCurrency(total) : '$0'}</span>
          </div>
        </div>

        <div className="info-section" style={{ marginTop: '30px' }}>
          <p style={{ color: '#2c3e50', fontSize: '14px', lineHeight: '1.6' }}>
            <strong>Forma de Pago:</strong>
            <br />
            Transferencia bancaria a la siguiente cuenta:
            <br />
            <span style={{ marginLeft: '20px' }}>
              Banco: {bank || '[Nombre del Banco]'}
            </span>
            <br />
            <span style={{ marginLeft: '20px' }}>
              Tipo de Cuenta: {accountType || '[Ahorros/Corriente]'}
            </span>
            <br />
            <span style={{ marginLeft: '20px' }}>
              Número de Cuenta: {bankAccountNumber || '[Número de Cuenta]'}
            </span>
            <br />
            <span style={{ marginLeft: '20px' }}>
              Titular: {accountHolder || fullName || '[Tu Nombre Completo]'}
            </span>
          </p>
        </div>

        <div className="signatures">
          <div className="signature-box">
            <div className="signature-line">
              <div className="signature-label">Firma del Prestador</div>
              <div className="signature-info">
                {fullName || '[Tu Nombre]'}
                <br />
                C.C. {idNumber || '[Tu Cédula]'}
              </div>
            </div>
          </div>
          <div className="signature-box">
            <div className="signature-line">
              <div className="signature-label">Recibido por</div>
              <div className="signature-info">
                Nombre y Firma
                <br />
                Cargo - Empresa
              </div>
            </div>
          </div>
        </div>

        <div className="footer">
          <p>
            Este documento constituye una cuenta de cobro por servicios
            profesionales prestados
          </p>
          <p>
            Generado el{' '}
            <span id="footerDate">
              {new Date().toLocaleDateString('es-CO', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
