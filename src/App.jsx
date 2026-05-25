import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Calendar, Camera, FileText, Home, Search, Plus, 
  Check, Mail, Scissors, Clock, Image as ImageIcon, X, Save,
  CalendarPlus, Sparkles, Activity
} from 'lucide-react';

// --- MOCK DATA INICIAL ---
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
    chemProcesses: 'Decoloración (hace 6 meses)',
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
  { id: 1, clientId: 1, clientName: 'María Alejandra Gómez', date: '2026-05-20', time: '14:00', service: 'Terapia de Hidratación Profunda' },
  { id: 2, clientId: 2, clientName: 'Carolina Herrera', date: '2026-05-22', time: '10:00', service: 'Detox Capilar y Corte' }
];

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('dracabellos_clients');
    return saved ? JSON.parse(saved) : mockClients;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('dracabellos_appointments');
    return saved ? JSON.parse(saved) : mockAppointments;
  });

  useEffect(() => {
    localStorage.setItem('dracabellos_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('dracabellos_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = (view, client = null) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
    if (client || client === null) setSelectedClient(client);
  };

  // --- COMPONENTES DE NAVEGACIÓN ---

  // Barra Lateral para Escritorio
  const DesktopSidebar = () => (
    <div className="hidden md:flex w-64 bg-white border-r border-slate-200 text-slate-800 min-h-screen p-4 flex-col fixed h-full">
      <div className="flex items-center gap-3 mb-10 mt-4 px-2">
        <div className="bg-rose-100 text-rose-600 p-2 rounded-xl">
          <Sparkles size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Dra. Cabellos</h1>
          <p className="text-xs text-rose-500 font-medium tracking-wide">Clínica Capilar</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        <NavButton view="dashboard" icon={<Home size={20} />} label="Inicio" />
        <NavButton view="clients" icon={<Users size={20} />} label="Pacientes" />
        <NavButton view="new-client" icon={<Plus size={20} />} label="Nuevo Registro" />
        <NavButton view="agenda" icon={<Calendar size={20} />} label="Agenda" />
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center font-bold text-rose-700">
            DC
          </div>
          <div className="text-sm">
            <p className="font-bold text-slate-900">Dra. Cabellos</p>
            <p className="text-slate-500 text-xs">Especialista Principal</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Barra Inferior para Móvil
  const MobileBottomNav = () => (
    <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-around items-center p-2 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <MobileNavBtn view="dashboard" icon={<Home size={24} />} label="Inicio" />
      <MobileNavBtn view="clients" icon={<Users size={24} />} label="Pacientes" />
      <div className="relative -top-5">
        <button 
          onClick={() => navigate('new-client')}
          className="bg-rose-600 text-white p-4 rounded-full shadow-lg shadow-rose-200 hover:bg-rose-700 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>
      <MobileNavBtn view="agenda" icon={<Calendar size={24} />} label="Agenda" />
    </div>
  );

  // Cabecera Móvil
  const MobileHeader = () => (
    <div className="md:hidden bg-white px-4 py-3 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-40">
      <div className="bg-rose-100 text-rose-600 p-1.5 rounded-lg">
        <Sparkles size={20} />
      </div>
      <h1 className="text-lg font-bold text-slate-900">Dra. Cabellos</h1>
    </div>
  );

  const NavButton = ({ view, icon, label }) => (
    <button onClick={() => navigate(view)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${currentView === view ? 'bg-rose-50 text-rose-600 shadow-sm' : 'hover:bg-slate-50 text-slate-600'}`}>
      {icon} {label}
    </button>
  );

  const MobileNavBtn = ({ view, icon, label }) => (
    <button onClick={() => navigate(view)} className={`flex flex-col items-center p-2 ${currentView === view ? 'text-rose-600' : 'text-slate-400'}`}>
      {icon}
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );

  // --- VISTAS ---

  const Dashboard = () => {
    const today = new Date().toISOString().split('T')[0];
    // Se mantiene rigurosamente el orden cronológico: el más antiguo siempre de primero
    const upcomingAppointments = appointments
      .filter(apt => apt.date >= today)
      .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))
      .slice(0, 5);

    return (
      <div className="p-4 md:p-8 max-w-6xl mx-auto animate-in fade-in">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Resumen Clínico</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-slate-50 p-4 rounded-xl text-slate-600"><Users size={28} /></div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Pacientes</p>
              <p className="text-3xl font-bold text-slate-800">{clients.length}</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-rose-50 p-4 rounded-xl text-rose-600"><Calendar size={28} /></div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Citas Activas</p>
              <p className="text-3xl font-bold text-slate-800">{appointments.length}</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 sm:col-span-2 lg:col-span-1">
            <div className="bg-teal-50 p-4 rounded-xl text-teal-600"><Activity size={28} /></div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Próximos Días</p>
              <p className="text-3xl font-bold text-slate-800">{upcomingAppointments.length}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Próximos Tratamientos</h3>
          <button onClick={() => navigate('agenda')} className="text-rose-600 hover:text-rose-800 text-sm font-medium">Ver agenda &rarr;</button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {upcomingAppointments.length > 0 ? upcomingAppointments.map(apt => (
            <div key={apt.id} className="p-4 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-rose-50 px-3 py-2 rounded-xl text-center min-w-[70px]">
                  <p className="text-[10px] text-rose-600 uppercase font-bold tracking-wider">
                    {new Date(apt.date).toLocaleString('es-ES', { month: 'short' })}
                  </p>
                  <p className="text-xl font-bold text-rose-700">{apt.date.split('-')[2]}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-800">{apt.clientName}</p>
                  <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5"><Clock size={14}/> {apt.time} • {apt.service}</p>
                </div>
              </div>
              <button 
                onClick={() => alert(`Recordatorio enviado a ${apt.clientName}`)}
                className="w-full sm:w-auto justify-center px-4 py-2.5 text-sm text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl font-medium flex items-center gap-2 transition-colors"
              >
                <Mail size={16} /> Recordatorio
              </button>
            </div>
          )) : (
            <div className="p-8 text-center text-slate-500">No hay citas programadas próximamente.</div>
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

      if (!client) return alert("Por favor selecciona un paciente");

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

    // Orden cronológico estricto: siempre el más antiguo de primero
    const sortedAppointments = [...appointments].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

    return (
      <div className="p-4 md:p-8 max-w-6xl mx-auto animate-in fade-in">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 md:mb-8 flex items-center gap-2">
          <Calendar className="text-rose-500" /> Control de Agenda
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-4 md:top-8">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                <CalendarPlus size={18} className="text-rose-500"/> Agendar Tratamiento
              </h3>
              <form onSubmit={handleAddAppointment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Paciente *</label>
                  <select name="clientId" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none">
                    <option value="">Seleccionar paciente...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Fecha *</label>
                    <input type="date" name="date" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Hora *</label>
                    <input type="time" name="time" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tratamiento Clínico *</label>
                  <input type="text" name="service" required placeholder="Ej: Plasma Rico en Plaquetas" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
                </div>
                <button type="submit" className="w-full mt-4 px-4 py-3.5 text-white bg-slate-900 hover:bg-slate-800 rounded-xl font-medium transition-colors shadow-md">
                  Confirmar Cita
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-800">Todas las Citas</h3>
                <span className="text-xs bg-rose-100 text-rose-800 px-3 py-1 rounded-full font-bold">{appointments.length} en total</span>
              </div>
              <div className="divide-y divide-slate-50">
                {sortedAppointments.length > 0 ? sortedAppointments.map(apt => (
                  <div key={apt.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50 transition-colors gap-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-white border border-slate-100 px-4 py-2 rounded-xl text-center min-w-[80px] shadow-sm">
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                           {new Date(apt.date).toLocaleString('es-ES', { month: 'short' })}
                        </p>
                        <p className="text-lg font-bold text-slate-800">{apt.date.split('-')[2]}</p>
                        <p className="text-xs text-rose-600 font-bold mt-0.5">{apt.time}</p>
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-lg">{apt.clientName}</p>
                        <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                          <Activity size={14} className="text-rose-400"/> {apt.service}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                       <button onClick={() => {
                          const c = clients.find(client => client.id === apt.clientId);
                          if(c) navigate('profile', c);
                       }} className="flex-1 sm:flex-none px-3 py-2 text-sm text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl font-medium transition-colors text-center">
                        Ficha
                      </button>
                      <button onClick={() => alert(`Simulación: Correo enviado a ${apt.clientName}`)} className="flex-1 sm:flex-none px-3 py-2 text-sm text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl font-medium transition-colors text-center">
                        Avisar
                      </button>
                    </div>
                  </div>
                )) : (
                  <div className="p-8 text-center text-slate-500">No hay citas registradas.</div>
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
      <div className="p-4 md:p-8 max-w-6xl mx-auto animate-in fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Directorio de Pacientes</h2>
          <button onClick={() => navigate('new-client')} className="w-full sm:w-auto bg-slate-900 text-white px-5 py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-slate-800 transition-colors shadow-md">
            <Plus size={18} /> Nuevo Paciente
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar por nombre..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="text-slate-500 text-sm border-b border-slate-100">
                  <th className="font-medium py-4 px-6">Nombre</th>
                  <th className="font-medium py-4 px-6">Contacto</th>
                  <th className="font-medium py-4 px-6">Patrón</th>
                  <th className="font-medium py-4 px-6 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(client => (
                  <tr key={client.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => navigate('profile', client)}>
                    <td className="py-4 px-6 font-medium text-slate-800 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm uppercase border border-rose-100">
                        {client.name.charAt(0)}
                      </div>
                      {client.name}
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-slate-800">{client.phone}</div>
                      <div className="text-xs text-slate-400">{client.lastCut || 'Nuevo'}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200">
                        {client.hairType || 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-rose-600 hover:text-rose-800 font-medium text-sm bg-rose-50 px-3 py-1.5 rounded-lg">Ficha Clínica</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-slate-500">No se encontraron pacientes.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const NewClientForm = () => {
    const handleSave = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      
      const newClient = {
        id: Date.now(),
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

      setClients([...clients, newClient]);
      alert('¡Ficha clínica guardada exitosamente!');
      navigate('clients');
    };

    return (
      <div className="p-4 md:p-8 max-w-4xl mx-auto animate-in fade-in">
        <div className="flex items-center gap-4 mb-6 md:mb-8">
          <button onClick={() => navigate('clients')} className="p-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-full transition-colors">
            <X size={20} className="text-slate-600" />
          </button>
          <h2 className="text-2xl font-bold text-slate-800">Nueva Ficha Clínica</h2>
        </div>

        <form onSubmit={handleSave} className="space-y-6 md:space-y-8">
          {/* SECCIÓN 1: Info Básica */}
          <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Users size={18} className="text-rose-500"/> Datos del Paciente
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nombre y Apellido *</label>
                <input name="name" required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Teléfono (TLF) *</label>
                <input name="phone" required type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Correo Electrónico</label>
                <input name="email" type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Medio de captación</label>
                <select name="source" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none">
                  <option value="">Seleccionar...</option>
                  <option value="instagram">Instagram</option>
                  <option value="recomendacion">Referido</option>
                  <option value="google">Búsqueda / Google</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: Perfil Clínico */}
          <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Activity size={18} className="text-rose-500"/> Evaluación Capilar
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-3">Estado del Cuero Cabelludo</label>
                <div className="flex flex-wrap gap-3">
                  {['Graso', 'Seco', 'Mixta', 'Reactiva', 'Sensible'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-rose-300 transition-colors">
                      <input type="radio" name="scalpType" value={type} className="text-rose-500 focus:ring-rose-500 w-4 h-4" />
                      <span className="text-sm font-medium text-slate-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Patrón de Cabello (1A a 4C)</label>
                <select name="hairType" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none">
                  <option value="">Seleccionar patrón...</option>
                  <optgroup label="Lacio (1)">
                    <option value="1A">1A - Fino</option><option value="1B">1B - Medio</option><option value="1C">1C - Grueso</option>
                  </optgroup>
                  <optgroup label="Ondulado (2)">
                    <option value="2A">2A</option><option value="2B">2B</option><option value="2C">2C</option>
                  </optgroup>
                  <optgroup label="Rizado (3)">
                    <option value="3A">3A</option><option value="3B">3B</option><option value="3C">3C</option>
                  </optgroup>
                  <optgroup label="Afro (4)">
                    <option value="4A">4A</option><option value="4B">4B</option><option value="4C">4C</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Frecuencia de lavado</label>
                <input name="washFreq" type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none" placeholder="Ej: 2 veces por semana" />
              </div>
            </div>
          </div>

          {/* SECCIÓN 3: Anamnesis */}
          <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText size={18} className="text-rose-500"/> Anamnesis e Historial
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Procesos Químicos Recientes</label>
                <textarea name="chemProcesses" rows="3" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none resize-none" placeholder="Tintes, decoloraciones, alisados..."></textarea>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Alergias Conocidas</label>
                <textarea name="allergies" rows="2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none resize-none" placeholder="Especifique alergias..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Rutina en Casa (Productos)</label>
                <textarea name="productsHome" rows="2" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none resize-none" placeholder="Marcas y tipos de productos..."></textarea>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
            <button type="button" onClick={() => navigate('clients')} className="order-2 sm:order-1 w-full sm:w-auto px-6 py-3.5 text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl font-medium transition-colors">
              Cancelar
            </button>
            <button type="submit" className="order-1 sm:order-2 w-full sm:w-auto px-6 py-3.5 text-white bg-slate-900 hover:bg-slate-800 rounded-xl font-medium flex justify-center items-center gap-2 transition-colors shadow-md">
              <Save size={18} /> Guardar Expediente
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
      <div className="p-4 md:p-8 max-w-5xl mx-auto animate-in fade-in">
         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('clients')} className="p-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-full transition-colors">
              <X size={20} className="text-slate-600"/>
            </button>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">{selectedClient.name}</h2>
              <p className="text-sm text-slate-500 flex flex-wrap items-center gap-2 mt-1">
                <span className="bg-slate-100 px-2 py-0.5 rounded-md">{selectedClient.phone}</span>
                {selectedClient.email && <span className="hidden sm:inline">• {selectedClient.email}</span>}
              </p>
            </div>
          </div>
          <button onClick={() => navigate('agenda')} className="w-full sm:w-auto bg-rose-600 text-white px-5 py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-rose-700 transition-colors shadow-md font-medium">
            <Calendar size={18} /> Agendar Cita
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Columna Izquierda: Datos Técnicos */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                <Activity size={16} className="text-rose-500"/> Cuadro Clínico
              </h3>
              <ul className="space-y-4 text-sm">
                <li><span className="text-slate-400 block text-xs mb-1 uppercase tracking-wider font-bold">Patrón de Cabello</span> <span className="font-medium text-slate-800 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">{selectedClient.hairType || 'No registrado'}</span></li>
                <li><span className="text-slate-400 block text-xs mb-1 uppercase tracking-wider font-bold">Cuero Cabelludo</span> <span className="font-medium text-slate-800 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">{selectedClient.scalpType || 'No registrado'}</span></li>
                <li><span className="text-slate-400 block text-xs mb-1 uppercase tracking-wider font-bold">Alergias</span> <span className="font-medium text-red-700 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">{selectedClient.allergies || 'Ninguna'}</span></li>
              </ul>
            </div>

            <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Historial Químico</h3>
              <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                {selectedClient.chemProcesses || 'Sin procesos registrados'}
              </p>
            </div>
          </div>

          {/* Columna Derecha: Fotos y Servicios */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2"><Camera size={18} className="text-rose-500"/> Evolución Fotográfica</h3>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Plus size={14} /> Subir
                </button>
                <input type="file" ref={fileInputRef} onChange={handlePhotoUpload} accept="image/*" multiple className="hidden" />
              </div>

              {photos.length === 0 ? (
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon size={40} className="mb-3 text-slate-300" />
                  <p className="font-medium text-slate-500">Aún no hay fotografías</p>
                  <p className="text-xs mt-1">Sube la evolución clínica del paciente</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {photos.map((photo, idx) => (
                    <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                      <img src={photo.url} alt={`Registro ${idx}`} className="w-full h-full object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-6 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                        {photo.date}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Procedimientos Realizados</h3>
              <div className="space-y-4">
                {appointments.filter(a => a.clientId === selectedClient.id).length > 0 ? (
                  appointments.filter(a => a.clientId === selectedClient.id).map(apt => (
                    <div key={apt.id} className="flex gap-4 items-start bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="bg-white text-rose-500 p-2 rounded-lg shadow-sm border border-slate-100 mt-0.5"><Check size={16} strokeWidth={3} /></div>
                      <div>
                        <p className="font-bold text-slate-800">{apt.service}</p>
                        <p className="text-sm text-slate-500 mt-1">{new Date(apt.date).toLocaleDateString('es-ES')} • Tratante: Dra. Cabellos</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">No hay procedimientos recientes registrados.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50 font-sans">
      <DesktopSidebar />
      <MobileHeader />
      <main className="flex-1 md:ml-64 pb-20 md:pb-0 overflow-y-auto">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'clients' && <ClientList />}
        {currentView === 'new-client' && <NewClientForm />}
        {currentView === 'profile' && <ClientProfile />}
        {currentView === 'agenda' && <Agenda />}
      </main>
      <MobileBottomNav />
    </div>
  );
}
