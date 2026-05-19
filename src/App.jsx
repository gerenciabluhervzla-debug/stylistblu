import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Calendar, Camera, FileText, Home, Search, Plus, 
  Check, Mail, Scissors, Clock, Image as ImageIcon, X, Save,
  CalendarPlus
} from 'lucide-react';

// --- MOCK DATA INICIAL (Solo se usa la primera vez) ---
const mockClients = [
  {
    id: 1,
    name: 'María Alejandra Gómez',
    phone: '0414-1234567',
    email: 'maria.gomez@email.com',
    address: 'Urb. El Bosque, Calle 4',
    hairType: '3B',
    scalpType: 'Mixta',
    allergies: 'Ninguna',
    lastCut: '2023-11-15',
    chemProcesses: 'Decoloración (hace 6 meses), Keratina (hace 3 meses)',
    photos: []
  },
  {
    id: 2,
    name: 'Carolina Herrera',
    phone: '0424-9876543',
    email: 'caro.h@email.com',
    address: 'Av. Principal, Edif. Los Pinos',
    hairType: '1A',
    scalpType: 'Graso',
    allergies: 'Sensible al amoníaco',
    lastCut: '2024-01-10',
    chemProcesses: 'Tinte raíz mensual',
    photos: []
  }
];

const mockAppointments = [
  { id: 1, clientId: 1, clientName: 'María Alejandra Gómez', date: '2026-05-20', time: '14:00', service: 'Balayage y Corte' },
  { id: 2, clientId: 2, clientName: 'Carolina Herrera', date: '2026-05-22', time: '10:00', service: 'Retoque de raíz y secado' }
];

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, clients, new-client, profile, agenda
  
  // --- INTEGRACIÓN CON LOCALSTORAGE ---
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('genesis_clients');
    return saved ? JSON.parse(saved) : mockClients;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('genesis_appointments');
    return saved ? JSON.parse(saved) : mockAppointments;
  });

  useEffect(() => {
    localStorage.setItem('genesis_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('genesis_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // --- NAVEGACIÓN ---
  const navigate = (view, client = null) => {
    setCurrentView(view);
    if (client || client === null) setSelectedClient(client);
  };

  // --- COMPONENTES DE VISTAS ---

  const Sidebar = () => (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4 flex flex-col">
      <div className="flex items-center gap-3 mb-10 mt-4 px-2">
        <div className="bg-amber-100 text-gray-900 p-2 rounded-full">
          <Scissors size={24} />
        </div>
        <div>
          <h1 className="text-xl font-serif tracking-widest font-bold">GENESIS</h1>
          <p className="text-xs text-amber-200 tracking-[0.3em] uppercase">Hair Studio</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        <button onClick={() => navigate('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === 'dashboard' ? 'bg-amber-600/20 text-amber-500' : 'hover:bg-gray-800 text-gray-300'}`}>
          <Home size={20} /> Inicio
        </button>
        <button onClick={() => navigate('clients')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === 'clients' ? 'bg-amber-600/20 text-amber-500' : 'hover:bg-gray-800 text-gray-300'}`}>
          <Users size={20} /> Mis Clientes
        </button>
        <button onClick={() => navigate('new-client')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === 'new-client' ? 'bg-amber-600/20 text-amber-500' : 'hover:bg-gray-800 text-gray-300'}`}>
          <Plus size={20} /> Nuevo Registro
        </button>
        <button onClick={() => navigate('agenda')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${currentView === 'agenda' ? 'bg-amber-600/20 text-amber-500' : 'hover:bg-gray-800 text-gray-300'}`}>
          <Calendar size={20} /> Agenda
        </button>
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-bold">
            GH
          </div>
          <div className="text-sm">
            <p className="font-medium text-white">Génesis H.</p>
            <p className="text-gray-400 text-xs">Estilista Principal</p>
          </div>
        </div>
      </div>
    </div>
  );

  const Dashboard = () => {
    // Obtener citas futuras
    const today = new Date().toISOString().split('T')[0];
    const upcomingAppointments = appointments
      .filter(apt => apt.date >= today)
      .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))
      .slice(0, 5); // Mostrar solo las próximas 5

    return (
      <div className="p-8 max-w-6xl mx-auto animate-in fade-in">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Resumen del Día</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-blue-50 p-4 rounded-xl text-blue-600"><Users size={28} /></div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Clientes</p>
              <p className="text-3xl font-bold text-gray-800">{clients.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-amber-50 p-4 rounded-xl text-amber-600"><Calendar size={28} /></div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Citas</p>
              <p className="text-3xl font-bold text-gray-800">{appointments.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-green-50 p-4 rounded-xl text-green-600"><Mail size={28} /></div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Recordatorios Listos</p>
              <p className="text-3xl font-bold text-gray-800">{upcomingAppointments.length}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Próximas Citas</h3>
          <button onClick={() => navigate('agenda')} className="text-amber-600 hover:text-amber-800 text-sm font-medium">Ver toda la agenda &rarr;</button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {upcomingAppointments.length > 0 ? upcomingAppointments.map(apt => (
            <div key={apt.id} className="p-4 border-b border-gray-50 last:border-0 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-center min-w-[70px]">
                  <p className="text-xs text-gray-500 uppercase font-medium">
                    {new Date(apt.date).toLocaleString('es-ES', { month: 'short' })}
                  </p>
                  <p className="text-lg font-bold text-gray-800">{apt.date.split('-')[2]}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{apt.clientName}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1"><Clock size={14}/> {apt.time} • {apt.service}</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  alert(`Simulación: Correo de recordatorio enviado a ${apt.clientName}`);
                }}
                className="px-4 py-2 text-sm text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                <Mail size={16} /> Enviar Recordatorio
              </button>
            </div>
          )) : (
            <div className="p-8 text-center text-gray-500">
              No hay citas programadas próximamente.
            </div>
          )}
        </div>
      </div>
    );
  };

  const Agenda = () => {
    const handleAddAppointment = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const clientId = Number(formData.get('clientId'));
      const client = clients.find(c => c.id === clientId);

      if (!client) {
        alert("Por favor selecciona un cliente");
        return;
      }

      const newAppointment = {
        id: Date.now(),
        clientId: client.id,
        clientName: client.name,
        date: formData.get('date'),
        time: formData.get('time'),
        service: formData.get('service')
      };

      setAppointments([...appointments, newAppointment]);
      e.target.reset();
      alert('¡Cita agendada exitosamente!');
    };

    const sortedAppointments = [...appointments].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

    return (
      <div className="p-8 max-w-6xl mx-auto animate-in fade-in">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
          <Calendar className="text-amber-500" /> Gestión de Citas
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Izquierda: Formulario de Nueva Cita */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-8">
              <h3 className="font-bold text-gray-800 border-b pb-2 mb-4 flex items-center gap-2">
                <CalendarPlus size={18} className="text-amber-500"/> Nueva Cita
              </h3>
              <form onSubmit={handleAddAppointment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cliente *</label>
                  <select name="clientId" required className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none">
                    <option value="">Seleccionar cliente...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha *</label>
                    <input type="date" name="date" required className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hora *</label>
                    <input type="time" name="time" required className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Servicio a realizar *</label>
                  <input type="text" name="service" required placeholder="Ej: Corte y secado" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <button type="submit" className="w-full mt-2 px-4 py-3 text-white bg-gray-900 hover:bg-gray-800 rounded-xl font-medium transition-colors">
                  Guardar Cita
                </button>
              </form>
            </div>
          </div>

          {/* Columna Derecha: Lista de Citas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-800">Todas las Citas</h3>
                <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full font-bold">{appointments.length} en total</span>
              </div>
              <div className="divide-y divide-gray-50">
                {sortedAppointments.length > 0 ? sortedAppointments.map(apt => (
                  <div key={apt.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-gray-50 transition-colors gap-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-gray-100 px-4 py-2 rounded-lg text-center min-w-[80px]">
                        <p className="text-xs text-gray-500 uppercase font-medium">
                           {new Date(apt.date).toLocaleString('es-ES', { month: 'short' })}
                        </p>
                        <p className="text-lg font-bold text-gray-800">{apt.date.split('-')[2]}</p>
                        <p className="text-xs text-amber-600 font-bold mt-1">{apt.time}</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 text-lg">{apt.clientName}</p>
                        <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                          <Scissors size={14}/> {apt.service}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => {
                          const c = clients.find(client => client.id === apt.clientId);
                          if(c) navigate('profile', c);
                       }} className="px-3 py-1.5 text-sm text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg font-medium transition-colors">
                        Ver Ficha
                      </button>
                      <button onClick={() => alert(`Simulación: Correo enviado a ${apt.clientName}`)} className="px-3 py-1.5 text-sm text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg font-medium transition-colors">
                        Recordatorio
                      </button>
                    </div>
                  </div>
                )) : (
                  <div className="p-8 text-center text-gray-500">
                    No hay citas registradas en el sistema.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ClientList = () => {
    const filtered = clients.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
    return (
      <div className="p-8 max-w-6xl mx-auto animate-in fade-in">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Directorio de Clientes</h2>
          <button onClick={() => navigate('new-client')} className="bg-gray-900 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
            <Plus size={18} /> Nuevo Cliente
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar por nombre..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm border-b border-gray-100">
                <th className="font-medium py-3 px-6">Nombre</th>
                <th className="font-medium py-3 px-6">Teléfono</th>
                <th className="font-medium py-3 px-6">Tipo Cabello</th>
                <th className="font-medium py-3 px-6">Última Visita</th>
                <th className="font-medium py-3 px-6 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(client => (
                <tr key={client.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => navigate('profile', client)}>
                  <td className="py-4 px-6 font-medium text-gray-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs uppercase">
                      {client.name.charAt(0)}
                    </div>
                    {client.name}
                  </td>
                  <td className="py-4 px-6 text-gray-600">{client.phone}</td>
                  <td className="py-4 px-6">
                    <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs font-medium border border-gray-200">
                      {client.hairType || 'N/A'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{client.lastCut || 'Nuevo'}</td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-amber-600 hover:text-amber-800 font-medium text-sm">Ver Ficha</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-gray-500">No se encontraron clientes.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const NewClientForm = () => {
    const handleSave = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      
      const newClient = {
        id: Date.now(), // Generamos un ID único simple
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        address: formData.get('address'),
        hairType: formData.get('hairType'),
        scalpType: formData.get('scalpType') || 'No definido',
        allergies: formData.get('allergies') || 'Ninguna',
        lastCut: 'Reciente',
        chemProcesses: formData.get('chemProcesses') || 'Ninguno',
        photos: []
      };

      // Agregamos al estado (esto activará el useEffect y lo guardará en localStorage)
      setClients([...clients, newClient]);
      
      alert('¡Ficha guardada exitosamente!');
      navigate('clients');
    };

    return (
      <div className="p-8 max-w-4xl mx-auto animate-in fade-in">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('clients')} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold text-gray-800">Nueva Ficha de Cliente</h2>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          {/* SECCIÓN 1: Info Básica */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-b pb-2">
              <Users size={18} className="text-amber-500"/> Información Personal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre y Apellido *</label>
                <input name="name" required type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono (TLF) *</label>
                <input name="phone" required type="tel" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico (Para recordatorios)</label>
                <input name="email" type="email" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">¿Qué medio te ayudó a llegar?</label>
                <select name="source" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="">Seleccionar...</option>
                  <option value="instagram">Instagram</option>
                  <option value="recomendacion">Recomendación</option>
                  <option value="google">Búsqueda / Google</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                <input name="address" type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: Perfil Capilar */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-b pb-2">
              <Scissors size={18} className="text-amber-500"/> Perfil Capilar
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Cuero Cabelludo</label>
                <div className="flex flex-wrap gap-2">
                  {['Graso', 'Seco', 'Mixta', 'Reactiva', 'Sensible'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-100">
                      <input type="radio" name="scalpType" value={type} className="text-amber-500 focus:ring-amber-500" />
                      <span className="text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Cabello (1A a 4C)</label>
                <select name="hairType" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="">Seleccionar en la tabla...</option>
                  <optgroup label="Lacio (1)">
                    <option value="1A">1A - Fino</option><option value="1B">1B - Medio</option><option value="1C">1C - Grueso</option>
                  </optgroup>
                  <optgroup label="Ondulado (2)">
                    <option value="2A">2A</option><option value="2B">2B</option><option value="2C">2C</option>
                  </optgroup>
                  <optgroup label="Rizado (3)">
                    <option value="3A">3A</option><option value="3B">3B</option><option value="3C">3C</option>
                  </optgroup>
                  <optgroup label="Muy Rizado/Afro (4)">
                    <option value="4A">4A</option><option value="4B">4B</option><option value="4C">4C</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Porcentaje de Elasticidad</label>
                <div className="flex items-center gap-2">
                  <input name="elasticity" type="range" min="0" max="100" defaultValue="50" className="w-full accent-amber-500" />
                  <span className="text-sm font-bold text-gray-600 w-12 text-right">50%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">¿Con qué frecuencia te lavas el cabello?</label>
                <input name="washFreq" type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Ej: 2 veces por semana" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">¿Con qué frecuencia te planchas?</label>
                <input name="ironFreq" type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Ej: Solo fines de semana" />
              </div>
            </div>
          </div>

          {/* SECCIÓN 3: Historial y Salud */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-b pb-2">
              <FileText size={18} className="text-amber-500"/> Historial y Salud
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Últimos 3 Procesos Químicos</label>
                <textarea name="chemProcesses" rows="3" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="1. ...&#10;2. ...&#10;3. ..."></textarea>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">¿Qué productos usas en casa?</label>
                <textarea name="productsHome" rows="2" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Marcas de shampoo, acondicionador, mascarillas..."></textarea>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Alergias / Intolerancias</label>
                <textarea name="allergies" rows="2" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Mencionar alergias a productos o químicos..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Medicamentos (Frecuencia)</label>
                <textarea name="medications" rows="2" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Medicamentos actuales..."></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-8">
            <button type="button" onClick={() => navigate('clients')} className="px-6 py-3 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition-colors">
              Cancelar
            </button>
            <button type="submit" className="px-6 py-3 text-white bg-gray-900 hover:bg-gray-800 rounded-xl font-medium flex items-center gap-2 transition-colors">
              <Save size={18} /> Guardar Ficha Completa
            </button>
          </div>
        </form>
      </div>
    );
  };

  const ClientProfile = () => {
    if (!selectedClient) return null;
    const [photos, setPhotos] = useState([]);
    const fileInputRef = useRef(null);

    const handlePhotoUpload = (e) => {
      const files = Array.from(e.target.files);
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPhotos(prev => [...prev, { url: reader.result, date: new Date().toLocaleDateString() }]);
        };
        reader.readAsDataURL(file);
      });
    };

    return (
      <div className="p-8 max-w-5xl mx-auto animate-in fade-in">
         <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('clients')} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
              <X size={20} />
            </button>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{selectedClient.name}</h2>
              <p className="text-gray-500 flex items-center gap-2">
                {selectedClient.phone} • {selectedClient.email || 'Sin correo'}
              </p>
            </div>
          </div>
          <button onClick={() => navigate('agenda')} className="bg-amber-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 hover:bg-amber-700 transition-colors shadow-sm font-medium">
            <Calendar size={18} /> Agendar Cita
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Izquierda: Datos Técnicos */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 border-b pb-2 mb-4">Perfil Clínico</h3>
              <ul className="space-y-3 text-sm">
                <li><span className="text-gray-500 block text-xs">Tipo de Cabello</span> <span className="font-medium text-gray-800">{selectedClient.hairType || 'No registrado'}</span></li>
                <li><span className="text-gray-500 block text-xs">Cuero Cabelludo</span> <span className="font-medium text-gray-800">{selectedClient.scalpType || 'No registrado'}</span></li>
                <li><span className="text-gray-500 block text-xs">Alergias</span> <span className="font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded">{selectedClient.allergies || 'Ninguna'}</span></li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 border-b pb-2 mb-4">Historial Químico</h3>
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {selectedClient.chemProcesses || 'Sin procesos registrados'}
              </p>
            </div>
          </div>

          {/* Columna Derecha: Fotos y Servicios */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Sección de Registro Fotográfico */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><Camera size={18} className="text-amber-500"/> Registro Fotográfico</h3>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Plus size={14} /> Subir Foto
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handlePhotoUpload} 
                  accept="image/*" 
                  multiple 
                  className="hidden" 
                />
              </div>

              {photos.length === 0 ? (
                <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center flex flex-col items-center justify-center text-gray-400">
                  <ImageIcon size={40} className="mb-2 text-gray-300" />
                  <p>No hay fotos en el historial</p>
                  <p className="text-xs mt-1">Sube el antes y después de tu cliente</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo, idx) => (
                    <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                      <img src={photo.url} alt={`Registro ${idx}`} className="w-full h-full object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        {photo.date}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Historial de Servicios */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 border-b pb-2 mb-4">Últimos Servicios Realizados</h3>
              <div className="space-y-4">
                {appointments.filter(a => a.clientId === selectedClient.id).length > 0 ? (
                  appointments.filter(a => a.clientId === selectedClient.id).map(apt => (
                    <div key={apt.id} className="flex gap-4 items-start">
                      <div className="bg-amber-100 text-amber-700 p-2 rounded-lg mt-1"><Check size={16} /></div>
                      <div>
                        <p className="font-bold text-gray-800">{apt.service}</p>
                        <p className="text-sm text-gray-500">{new Date(apt.date).toLocaleDateString('es-ES')} • Atendido por Génesis H.</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No hay servicios recientes registrados.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  };

  // --- RENDER PRINCIPAL ---
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'clients' && <ClientList />}
        {currentView === 'new-client' && <NewClientForm />}
        {currentView === 'profile' && <ClientProfile />}
        {currentView === 'agenda' && <Agenda />}
      </main>
    </div>
  );
}