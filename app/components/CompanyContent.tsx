'use client';

import { useState, useEffect } from 'react';
import { apiFetch, ApiError } from '@/lib/api/client';
import useAuthStore from '@/lib/stores/auth-store';

interface Company {
  id: number;
  name: string;
  simbolMoney: string;
  userAdminId: string;
}

interface CompanyDetailsProps {
  company: Company;
  onEdit: (company: Company) => void;
}

export function CompanyDetails({ company, onEdit }: CompanyDetailsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Información de la Empresa</h2>
        <button
          onClick={() => onEdit(company)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Editar
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Nombre de la Empresa</label>
          <p className="text-gray-800 bg-gray-50 p-3 rounded-md border border-gray-200">
            {company.name || 'No asignado'}
          </p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Símbolo Monetario</label>
          <p className="text-gray-800 bg-gray-50 p-3 rounded-md border border-gray-200">
            {company.simbolMoney || 'No asignado'}
          </p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">ID de Administrador</label>
          <p className="text-gray-800 bg-gray-50 p-3 rounded-md border border-gray-200">
            {company.userAdminId || 'No asignado'}
          </p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">ID de la Empresa</label>
          <p className="text-gray-800 bg-gray-50 p-3 rounded-md border border-gray-200">
            {company.id?.toString() || 'No asignado'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CompanyActions() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Acciones Rápidas</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg text-center transition-colors">
          <div className="font-medium">Gestionar Usuarios</div>
          <div className="text-sm opacity-90 mt-1">Administrar permisos y acceso</div>
        </button>
        
        <button className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg text-center transition-colors">
          <div className="font-medium">Configuración</div>
          <div className="text-sm opacity-90 mt-1">Ajustes de la empresa</div>
        </button>
        
        <button className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg text-center transition-colors">
          <div className="font-medium">Reportes</div>
          <div className="text-sm opacity-90 mt-1">Ver reportes y estadísticas</div>
        </button>
        
        <button className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-lg text-center transition-colors">
          <div className="font-medium">Soporte</div>
          <div className="text-sm opacity-90 mt-1">Contactar soporte técnico</div>
        </button>
      </div>
    </div>
  );
}

export default function CompanyContent() {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', simbol_money: '' });
  
  const { user, token } = useAuthStore();

  // Reads company info from the API; secured with the current token.
  const fetchCompany = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiFetch<Company>('/api/company/me', {
        token,
      });

      setCompany(response);
      setEditForm({
        name: response.name || '',
        simbol_money: response.simbolMoney || '',
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        setCompany(null);
        setError('No se encontró ninguna empresa asociada a tu usuario.');
      } else {
        console.error('Error fetching company:', err);
        setError('Error al cargar los datos de la empresa');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && token) {
      void fetchCompany();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, token]);

  const handleEdit = (selectedCompany: Company) => {
    setIsEditing(true);
    setEditForm({
      name: selectedCompany.name || '',
      simbol_money: selectedCompany.simbolMoney || '',
    });
  };

  const handleSave = async () => {
    if (!token) {
      setError('No hay una sesión activa.');
      return;
    }

    try {
      setLoading(true);
      const updated = await apiFetch<Company>('/api/company/me', {
        method: 'PUT',
        token,
        body: JSON.stringify({
          name: editForm.name,
          simbolMoney: editForm.simbol_money,
        }),
      });

      setCompany(updated);
      setEditForm({
        name: updated.name || '',
        simbol_money: updated.simbolMoney || '',
      });
      setIsEditing(false);
      setError(null);
    } catch (err) {
      console.error('Error updating company:', err);
      setError('Error al actualizar la empresa');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (company) {
      setEditForm({
        name: company.name || '',
        simbol_money: company.simbolMoney || '',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !company) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <div className="text-red-500 mr-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-.01 4a9 9 0 110-18 9 9 0 010 18z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-red-700">Sin empresa asociada</h3>
            </div>
            <p className="text-red-600">
              {error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {company ? (
            <CompanyDetails company={company} onEdit={handleEdit} />
          ) : (
            <div className="bg-white rounded-lg border border-dashed border-gray-300 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Configura tu empresa</h2>
              <p className="text-gray-600">
                Aún no has configurado la información de tu empresa. Completa los datos para personalizar la experiencia.
              </p>
              <button
                onClick={() => setIsEditing(true)}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Crear información de empresa
              </button>
            </div>
          )}

          <CompanyActions />
        </div>

        {isEditing && (
          <div className="mt-6 bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {company ? 'Editar datos de la empresa' : 'Crear datos de la empresa'}
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Nombre de la Empresa
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(event) =>
                    setEditForm((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-700 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  placeholder="Ingresa el nombre de la empresa"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Símbolo Monetario
                </label>
                <input
                  type="text"
                  value={editForm.simbol_money}
                  onChange={(event) =>
                    setEditForm((prev) => ({
                      ...prev,
                      simbol_money: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-700 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej. $, €, MXN"
                />
              </div>
            </div>

            {error && (
              <p className="mt-3 text-sm font-medium text-red-600">{error}</p>
            )}

            <div className="mt-4 flex gap-3 justify-end">
              <button
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors"
              >
                Guardar cambios
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
