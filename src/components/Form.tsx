import { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useBillFormStore } from '../store/BillFormStore';
import './Form.css';

export default function Form() {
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
    updateField,
    addService,
    removeService,
    updateService,
  } = useBillFormStore();

  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate('/bill');
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2 className="section-header">Información de la Cuenta</h2>
      <div>
        <label>Numero de Cuenta*</label>
        <input
          required
          type="text"
          name="accountNumber"
          value={accountNumber}
          onChange={(e) => updateField('accountNumber', e.target.value)}
        />
      </div>
      <div>
        <label>Fecha de Emision*</label>
        <input
          required
          type="date"
          name="issueDate"
          value={issueDate}
          onChange={(e) => updateField('issueDate', e.target.value)}
        />
      </div>
      <div>
        <label>Periodo*</label>
        <input
          required
          type="text"
          name="period"
          value={period}
          onChange={(e) => updateField('period', e.target.value)}
        />
      </div>

      <h2 className="section-header">Datos del Prestador</h2>
      <div>
        <label>Nombre Completo*</label>
        <input
          required
          type="text"
          name="fullName"
          value={fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
        />
      </div>
      <div>
        <label>Cedula de Ciudadania*</label>
        <input
          required
          type="text"
          name="idNumber"
          value={idNumber}
          onChange={(e) => updateField('idNumber', e.target.value)}
        />
      </div>
      <div>
        <label>Direccion</label>
        <input
          type="text"
          name="address"
          value={address}
          onChange={(e) => updateField('address', e.target.value)}
        />
      </div>
      <div>
        <label>Telefono*</label>
        <input
          required
          type="text"
          name="phone"
          value={phone}
          onChange={(e) => updateField('phone', e.target.value)}
        />
      </div>
      <div>
        <label>Correo Electronico*</label>
        <input
          required
          type="email"
          name="email"
          value={email}
          onChange={(e) => updateField('email', e.target.value)}
        />
      </div>

      <h2 className="section-header">Datos del Contratante</h2>
      <div>
        <label>Razon Social*</label>
        <input
          required
          type="text"
          name="companyName"
          value={companyName}
          onChange={(e) => updateField('companyName', e.target.value)}
        />
      </div>
      <div>
        <label>NIT*</label>
        <input
          required
          type="text"
          name="companyNIT"
          value={companyNIT}
          onChange={(e) => updateField('companyNIT', e.target.value)}
        />
      </div>
      <div>
        <label>Direccion de la Empresa</label>
        <input
          type="text"
          name="companyAddress"
          value={companyAddress}
          onChange={(e) => updateField('companyAddress', e.target.value)}
        />
      </div>

      <h2 className="section-header">Servicios Prestados</h2>
      {services.map((service, index) => (
        <div key={service.id} className="service-item">
          <div className="service-header">
            <h3>Servicio {index + 1}</h3>
            {services.length > 1 && (
              <button
                type="button"
                className="remove-service-btn"
                onClick={() => removeService(service.id)}
              >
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
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                Eliminar
              </button>
            )}
          </div>
          <div>
            <label>Descripción del Servicio*</label>
            <input
              required
              type="text"
              value={service.description}
              onChange={(e) =>
                updateService(service.id, 'description', e.target.value)
              }
              placeholder="Ej: Desarrollo de aplicación web"
            />
          </div>
          <div className="service-row">
            <div>
              <label>Horas*</label>
              <input
                required
                type="number"
                value={service.hours}
                onChange={(e) =>
                  updateService(service.id, 'hours', e.target.value)
                }
                placeholder="0"
              />
            </div>
            <div>
              <label>Tarifa por Hora*</label>
              <input
                required
                type="number"
                value={service.ratePerHour}
                onChange={(e) =>
                  updateService(service.id, 'ratePerHour', e.target.value)
                }
                placeholder="0"
              />
            </div>
          </div>
        </div>
      ))}

      <button type="button" className="add-service-btn" onClick={addService}>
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
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
        Agregar Servicio
      </button>

      <h2 className="section-header">Información Bancaria</h2>
      <div>
        <label>Banco*</label>
        <input
          required
          type="text"
          name="bank"
          value={bank}
          onChange={(e) => updateField('bank', e.target.value)}
        />
      </div>
      <div>
        <label>Tipo de Cuenta*</label>
        <input
          required
          type="text"
          name="accountType"
          value={accountType}
          onChange={(e) => updateField('accountType', e.target.value)}
        />
      </div>
      <div>
        <label>Numero de Cuenta Bancaria*</label>
        <input
          required
          type="text"
          name="bankAccountNumber"
          value={bankAccountNumber}
          onChange={(e) => updateField('bankAccountNumber', e.target.value)}
        />
      </div>
      <div>
        <label>Titular*</label>
        <input
          required
          type="text"
          name="accountHolder"
          value={accountHolder}
          onChange={(e) => updateField('accountHolder', e.target.value)}
        />
      </div>

      <div>
        <button type="submit" className="submit-btn">
          Generar Factura
        </button>
      </div>
    </form>
  );
}
