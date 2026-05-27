import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Calendar, Camera, FileText, Home, Search, Plus, 
  Check, Mail, Scissors, Clock, Image as ImageIcon, X, Save,
  CalendarPlus, Menu, ChevronRight
} from 'lucide-react';
import alertify from 'alertifyjs';
import 'alertifyjs/build/css/alertify.css';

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
  const [currentView, setCurrentView] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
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

  // Configuración inicial de AlertifyJS
  useEffect(() => {
    alertify.set('notifier','position', 'top-right');
  }, []);

  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // --- NAVEGACIÓN ---
  const navigate = (view, client = null) => {
    setCurrentView(view);
    if (client || client === null) setSelectedClient(client);
    setIsMobileMenuOpen(false); // Ocultar menú en móvil al navegar
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- COMPONENTES DE VISTAS ---

  const Sidebar = () => (
    <>
      {/* Overlay para móviles */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Menú Lateral */}
      <div className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-zinc-950 text-white min-h-screen p-6 flex flex-col transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="flex items-center justify-between mb-12 mt-2">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-amber-500 to-amber-200 text-zinc-950 p-2.5 rounded-full shadow-lg shadow-amber-500/20">
              <Scissors size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-serif tracking-widest font-bold text-white">GENESIS</h1>
              <p className="text-[10px] text-amber-400 tracking-[0.4em] uppercase font-light">Hair Studio</p>
            </div>
          </div>
          <button className="md:hidden text-zinc-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 space-y-3">
          {[
            { id: 'dashboard', icon: Home, label: 'Inicio' },
            { id: 'clients', icon: Users, label: 'Mis Clientes' },
            { id: 'new-client', icon: Plus, label: 'Nuevo Registro' },
            { id: 'agenda', icon: Calendar, label: 'Agenda' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => navigate(item.id)} 
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 ${
                currentView === item.id 
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm' 
                  : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={currentView === item.id ? "text-amber-500" : ""} />
                <span className="font-medium">{item.label}</span>
              </div>
              {currentView === item.id && <ChevronRight size={16} className="text-amber-500 opacity-50" />}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-zinc-800">
          <div className="flex items-center gap-4 px-2">
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-amber-500 shadow-inner">
              GH
            </div>
            <div className="text-sm">
              <p className="font-medium text-white">Génesis H.</p>
              <p className="text-zinc-500 text-xs">Estilista Principal</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const Dashboard = () => {
    const today = new Date().toISOString().split('T')[0];
    const upcomingAppointments = appointments
      .filter(apt => apt.date >= today)
      .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))
      .slice(0, 5); 

    return (
      <div className="p-4 md:p-8 max-w-7xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 mb-6 md:mb-8">Resumen del Día</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-center gap-5 transition-transform hover:-translate-y-1 duration-300">
            <div className="bg-blue-50/50 p-4 rounded-2xl text-blue-600 ring-1 ring-blue-100"><Users size={28} /></div>
            <div>
              <p className="text-zinc-500 text-sm font-medium mb-1">Total Clientes</p>
              <p className="text-3xl font-bold text-zinc-800">{clients.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-center gap-5 transition-transform hover:-translate-y-1 duration-300">
            <div className="bg-amber-50/50 p-4 rounded-2xl text-amber-600 ring-1 ring-amber-100"><Calendar size={28} /></div>
            <div>
              <p className="text-zinc-500 text-sm font-medium mb-1">Citas Agendadas</p>
              <p className="text-3xl font-bold text-zinc-800">{appointments.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-center gap-5 transition-transform hover:-translate-y-1 duration-300 sm:col-span-2 lg:col-span-1">
            <div className="bg-emerald-50/50 p-4 rounded-2xl text-emerald-600 ring-1 ring-emerald-100"><Mail size={28} /></div>
            <div>
              <p className="text-zinc-500 text-sm font-medium mb-1">Recordatorios Pendientes</p>
              <p className="text-3xl font-bold text-zinc-800">{upcomingAppointments.length}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg md:text-xl font-bold text-zinc-800">Próximas Citas</h3>
          <button onClick={() => navigate('agenda')} className="text-amber-600 hover:text-amber-700 text-sm font-medium transition-colors">Ver agenda completa &rarr;</button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          {upcomingAppointments.length > 0 ? upcomingAppointments.map(apt => (
            <div key={apt.id} className="p-4 md:p-5 border-b border-zinc-50 last:border-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-zinc-100/50 px-4 py-2.5 rounded-xl text-center min-w-[75px] border border-zinc-100">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
                    {new Date(apt.date).toLocaleString('es-ES', { month: 'short' })}
                  </p>
                  <p className="text-xl font-bold text-zinc-800 leading-tight">{apt.date.split('-')[2]}</p>
                </div>
                <div>
                  <p className="font-bold text-zinc-800 text-lg">{apt.clientName}</p>
                  <p className="text-sm text-zinc-500 flex items-center gap-1.5 mt-0.5"><Clock size={14} className="text-amber-500"/> {apt.time} <span className="mx-1">•</span> {apt.service}</p>
                </div>
              </div>
              <button 
                onClick={() => alertify.success(`Recordatorio enviado con éxito a ${apt.clientName}`)}
                className="w-full sm:w-auto px-5 py-2.5 text-sm text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors border border-amber-200/50"
              >
                <Mail size={16} /> Enviar Recordatorio
              </button>
            </div>
          )) : (
            <div className="p-12 text-center flex flex-col items-center">
              <Calendar size={48} className="text-zinc-200 mb-4" />
              <p className="text-zinc-500 font-medium">No hay citas programadas próximamente.</p>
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
        alertify.error("Por favor selecciona un cliente válido.");
        return;
      }

      // Validar si la fecha/hora es en el pasado (opcional, pero buena práctica)
      const selectedDateTime = new Date(`${formData.get('date')}T${formData.get('time')}`);
      if (selectedDateTime < new Date()) {
         alertify.warning("Estás agendando una cita en una fecha pasada.");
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
      alertify.success('¡Cita agendada exitosamente!');
    };

    const sortedAppointments = [...appointments].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

    return (
      <div className="p-4 md:p-8 max-w-7xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 mb-6 md:mb-8 flex items-center gap-3">
          <Calendar className="text-amber-500" size={32} /> Gestión de Citas
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {/* Columna Izquierda: Formulario */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-zinc-100 lg:sticky lg:top-8">
              <h3 className="font-bold text-zinc-800 border-b border-zinc-100 pb-3 mb-5 flex items-center gap-2">
                <CalendarPlus size={18} className="text-amber-500"/> Nueva Cita
              </h3>
              <form onSubmit={handleAddAppointment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Cliente *</label>
                  <select name="clientId" required className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow appearance-none">
                    <option value="">Seleccionar cliente...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Fecha *</label>
                    <input type="date" name="date" required className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Hora *</label>
                    <input type="time" name="time" required className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Servicio a realizar *</label>
                  <input type="text" name="service" required placeholder="Ej: Corte y secado" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
                </div>
                <button type="submit" className="w-full mt-4 px-4 py-3.5 text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl font-medium transition-all duration-200 shadow-md shadow-zinc-900/20 active:scale-[0.98]">
                  Guardar Cita
                </button>
              </form>
            </div>
          </div>

          {/* Columna Derecha: Lista de Citas */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden h-full">
              <div className="p-5 md:p-6 bg-white border-b border-zinc-100 flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-bold text-zinc-800 text-lg">Todas las Citas</h3>
                <span className="text-xs bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg font-bold border border-amber-100 shadow-sm">{appointments.length} registradas</span>
              </div>
              <div className="divide-y divide-zinc-50">
                {sortedAppointments.length > 0 ? sortedAppointments.map(apt => (
                  <div key={apt.id} className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-zinc-50/80 transition-colors gap-4 group">
                    <div className="flex items-start sm:items-center gap-4 md:gap-5">
                      <div className="bg-zinc-50 px-4 py-2.5 rounded-xl text-center min-w-[85px] border border-zinc-100 shadow-sm group-hover:border-amber-200 transition-colors">
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
                           {new Date(apt.date).toLocaleString('es-ES', { month: 'short' })}
                        </p>
                        <p className="text-xl font-bold text-zinc-800 leading-tight my-0.5">{apt.date.split('-')[2]}</p>
                        <p className="text-[11px] text-amber-600 font-bold">{apt.time}</p>
                      </div>
                      <div>
                        <p className="font-bold text-zinc-800 text-lg">{apt.clientName}</p>
                        <p className="text-sm text-zinc-500 flex items-center gap-1.5 mt-1">
                          <Scissors size={14} className="text-zinc-400"/> {apt.service}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full sm:w-auto">
                       <button onClick={() => {
                          const c = clients.find(client => client.id === apt.clientId);
                          if(c) navigate('profile', c);
                       }} className="flex-1 sm:flex-none px-4 py-2 text-sm text-zinc-600 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-xl font-medium transition-all shadow-sm">
                        Ver Ficha
                      </button>
                      <button 
                        onClick={() => alertify.success(`Recordatorio enviado a ${apt.clientName}`)} 
                        className="flex-1 sm:flex-none px-4 py-2 text-sm text-amber-700 bg-amber-50 border border-amber-100 hover:bg-amber-100 rounded-xl font-medium transition-all shadow-sm"
                      >
                        Recordar
                      </button>
                    </div>
                  </div>
                )) : (
                  <div className="p-16 text-center text-zinc-500 flex flex-col items-center">
                    <CalendarPlus size={48} className="text-zinc-200 mb-4" />
                    <p>No hay citas registradas en el sistema.</p>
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
      <div className="p-4 md:p-8 max-w-7xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-800">Directorio de Clientes</h2>
          <button onClick={() => navigate('new-client')} className="w-full sm:w-auto bg-zinc-900 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all shadow-md shadow-zinc-900/20 active:scale-[0.98]">
            <Plus size={18} /> Nuevo Cliente
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <div className="p-4 md:p-5 border-b border-zinc-100 bg-white">
            <div className="relative max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar por nombre..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-zinc-50/50 transition-shadow"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="text-zinc-500 text-sm border-b border-zinc-100 bg-zinc-50/30">
                  <th className="font-medium py-4 px-6">Nombre</th>
                  <th className="font-medium py-4 px-6">Teléfono</th>
                  <th className="font-medium py-4 px-6">Tipo Cabello</th>
                  <th className="font-medium py-4 px-6">Última Visita</th>
                  <th className="font-medium py-4 px-6 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {filtered.map(client => (
                  <tr key={client.id} className="hover:bg-zinc-50/80 transition-colors group cursor-pointer" onClick={() => navigate('profile', client)}>
                    <td className="py-4 px-6 font-medium text-zinc-800 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-100 to-amber-50 text-amber-700 flex items-center justify-center font-bold text-sm border border-amber-200/50 shadow-sm">
                        {client.name.charAt(0)}
                      </div>
                      {client.name}
                    </td>
                    <td className="py-4 px-6 text-zinc-600">{client.phone}</td>
                    <td className="py-4 px-6">
                      <span className="bg-zinc-100 text-zinc-600 px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200">
                        {client.hairType || 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-zinc-600">{client.lastCut || 'Nuevo'}</td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-amber-600 hover:text-amber-700 font-medium text-sm px-3 py-1.5 rounded-lg hover:bg-amber-50 transition-colors">Ver Ficha</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-zinc-500">
                      No se encontraron clientes que coincidan con la búsqueda.
                    </td>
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
      alertify.success('¡Ficha de cliente guardada exitosamente!');
      navigate('clients');
    };

    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
        <div className="flex items-center gap-4 mb-6 md:mb-8">
          <button onClick={() => navigate('clients')} className="p-2 hover:bg-white bg-zinc-100 rounded-full transition-colors border border-zinc-200">
            <X size={20} className="text-zinc-600" />
          </button>
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-800">Nueva Ficha de Cliente</h2>
        </div>

        <form onSubmit={handleSave} className="space-y-6 md:space-y-8">
          {/* SECCIÓN 1: Info Básica */}
          <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-zinc-100">
            <h3 className="text-lg font-bold text-zinc-800 mb-6 flex items-center gap-2 border-b border-zinc-100 pb-3">
              <Users size={20} className="text-amber-500"/> Información Personal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nombre y Apellido *</label>
                <input name="name" required type="text" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Teléfono (TLF) *</label>
                <input name="phone" required type="tel" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Correo Electrónico</label>
                <input name="email" type="email" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Origen (¿Cómo nos conoció?)</label>
                <select name="source" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow appearance-none">
                  <option value="">Seleccionar...</option>
                  <option value="instagram">Instagram (@genesishaiir)</option>
                  <option value="recomendacion">Recomendación</option>
                  <option value="google">Búsqueda / Google</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Dirección</label>
                <input name="address" type="text" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" />
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: Perfil Capilar */}
          <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-zinc-100">
            <h3 className="text-lg font-bold text-zinc-800 mb-6 flex items-center gap-2 border-b border-zinc-100 pb-3">
              <Scissors size={20} className="text-amber-500"/> Perfil Capilar
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-zinc-700 mb-3">Tipo de Cuero Cabelludo</label>
                <div className="flex flex-wrap gap-3">
                  {['Graso', 'Seco', 'Mixto', 'Reactivo', 'Sensible'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer bg-zinc-50 px-4 py-2.5 rounded-xl border border-zinc-200 hover:bg-amber-50 hover:border-amber-200 transition-colors group has-[:checked]:bg-amber-50 has-[:checked]:border-amber-500">
                      <input type="radio" name="scalpType" value={type} className="text-amber-500 focus:ring-amber-500 border-zinc-300 w-4 h-4" />
                      <span className="text-sm font-medium text-zinc-700 group-has-[:checked]:text-amber-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Tipo de Cabello (1A a 4C)</label>
                <select name="hairType" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow appearance-none">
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
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Porcentaje de Elasticidad</label>
                <div className="flex items-center gap-4 bg-zinc-50/50 p-2 rounded-xl border border-zinc-200 px-4">
                  <input name="elasticity" type="range" min="0" max="100" defaultValue="50" className="w-full accent-amber-500 h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer" />
                  <span className="text-sm font-bold text-zinc-700 w-12 text-right bg-white px-2 py-1 rounded shadow-sm">50%</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Frecuencia de lavado</label>
                <input name="washFreq" type="text" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" placeholder="Ej: 2 veces por semana" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Frecuencia de uso de plancha/secador</label>
                <input name="ironFreq" type="text" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow" placeholder="Ej: Solo fines de semana" />
              </div>
            </div>
          </div>

          {/* SECCIÓN 3: Historial y Salud */}
          <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-zinc-100">
            <h3 className="text-lg font-bold text-zinc-800 mb-6 flex items-center gap-2 border-b border-zinc-100 pb-3">
              <FileText size={20} className="text-amber-500"/> Historial y Salud Quirúrgica
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Últimos 3 Procesos Químicos</label>
                <textarea name="chemProcesses" rows="3" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow resize-none" placeholder="1. ...&#10;2. ...&#10;3. ..."></textarea>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Productos usados en casa</label>
                <textarea name="productsHome" rows="2" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow resize-none" placeholder="Marcas de shampoo, mascarillas, termoprotector..."></textarea>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Alergias / Intolerancias</label>
                <textarea name="allergies" rows="2" className="w-full p-3 bg-red-50/30 border border-red-100 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-shadow resize-none placeholder-red-300" placeholder="Alergias a componentes químicos..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Medicamentos (Frecuencia)</label>
                <textarea name="medications" rows="2" className="w-full p-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-shadow resize-none" placeholder="Medicamentos actuales que puedan afectar el cabello..."></textarea>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 md:gap-4 mt-8">
            <button type="button" onClick={() => navigate('clients')} className="w-full sm:w-auto px-6 py-3.5 text-zinc-600 bg-zinc-100 hover:bg-zinc-200 rounded-xl font-medium transition-colors">
              Cancelar
            </button>
            <button type="submit" className="w-full sm:w-auto px-6 py-3.5 text-white bg-zinc-900 hover:bg-zinc-800 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-md shadow-zinc-900/20 active:scale-[0.98]">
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
          alertify.success('Imagen cargada al historial');
        };
        reader.readAsDataURL(file);
      });
    };

    return (
      <div className="p-4 md:p-8 max-w-7xl mx-auto w-full animate-in fade-in zoom-in-95 duration-300">
         <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex items-start md:items-center gap-4">
            <button onClick={() => navigate('clients')} className="p-2 hover:bg-white bg-zinc-100 rounded-full transition-colors border border-zinc-200 mt-1 md:mt-0 flex-shrink-0">
              <X size={20} className="text-zinc-600" />
            </button>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-800">{selectedClient.name}</h2>
              <p className="text-zinc-500 flex items-center gap-2 mt-1 text-sm md:text-base">
                {selectedClient.phone} <span className="hidden md:inline">•</span> <br className="md:hidden"/> {selectedClient.email || 'Sin correo registrado'}
              </p>
            </div>
          </div>
          <button onClick={() => navigate('agenda')} className="w-full md:w-auto bg-amber-500 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-amber-600 transition-all shadow-md shadow-amber-500/20 font-medium active:scale-[0.98]">
            <Calendar size={18} /> Agendar Nueva Cita
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {/* Columna Izquierda: Datos Técnicos */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
              <h3 className="font-bold text-zinc-800 border-b border-zinc-100 pb-3 mb-4">Perfil Clínico</h3>
              <ul className="space-y-4 text-sm">
                <li className="bg-zinc-50 p-3 rounded-xl"><span className="text-zinc-500 block text-[11px] uppercase tracking-wider font-bold mb-1">Tipo de Cabello</span> <span className="font-medium text-zinc-800 text-base">{selectedClient.hairType || 'No registrado'}</span></li>
                <li className="bg-zinc-50 p-3 rounded-xl"><span className="text-zinc-500 block text-[11px] uppercase tracking-wider font-bold mb-1">Cuero Cabelludo</span> <span className="font-medium text-zinc-800 text-base">{selectedClient.scalpType || 'No registrado'}</span></li>
                <li className="bg-red-50/50 p-3 rounded-xl border border-red-100"><span className="text-red-400 block text-[11px] uppercase tracking-wider font-bold mb-1">Alergias</span> <span className="font-bold text-red-600 text-base">{selectedClient.allergies || 'Ninguna'}</span></li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
              <h3 className="font-bold text-zinc-800 border-b border-zinc-100 pb-3 mb-4">Historial Químico</h3>
              <p className="text-sm text-zinc-700 whitespace-pre-line leading-relaxed bg-amber-50/30 p-4 rounded-xl border border-amber-100/50">
                {selectedClient.chemProcesses || 'Sin procesos registrados en la ficha.'}
              </p>
            </div>
          </div>

          {/* Columna Derecha: Fotos y Servicios */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Sección de Registro Fotográfico */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-100 pb-3 mb-5 gap-3">
                <h3 className="font-bold text-zinc-800 flex items-center gap-2"><Camera size={20} className="text-amber-500"/> Registro Fotográfico</h3>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full sm:w-auto text-sm bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Plus size={16} /> Subir Foto de Progreso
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
                <div className="bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-2xl p-10 text-center flex flex-col items-center justify-center text-zinc-400">
                  <ImageIcon size={48} className="mb-3 text-zinc-300" />
                  <p className="font-medium text-zinc-500">No hay fotos en el historial</p>
                  <p className="text-sm mt-1">Sube el antes y después de tu cliente para visualizar su evolución.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {photos.map((photo, idx) => (
                    <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-zinc-100 shadow-sm border border-zinc-200">
                      <img src={photo.url} alt={`Registro ${idx}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <span className="text-white text-xs font-medium">{photo.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Historial de Servicios */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
              <h3 className="font-bold text-zinc-800 border-b border-zinc-100 pb-3 mb-5">Últimos Servicios Realizados</h3>
              <div className="space-y-4">
                {appointments.filter(a => a.clientId === selectedClient.id).length > 0 ? (
                  appointments.filter(a => a.clientId === selectedClient.id).map(apt => (
                    <div key={apt.id} className="flex gap-4 items-start bg-zinc-50/50 p-4 rounded-xl border border-zinc-100">
                      <div className="bg-amber-100 text-amber-700 p-2.5 rounded-xl shadow-sm"><Check size={18} /></div>
                      <div>
                        <p className="font-bold text-zinc-800">{apt.service}</p>
                        <p className="text-sm text-zinc-500 mt-0.5">{new Date(apt.date).toLocaleDateString('es-ES')} • Atendido por Génesis H.</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center bg-zinc-50 rounded-xl border border-dashed border-zinc-200">
                    <p className="text-sm text-zinc-500 font-medium">No hay servicios recientes registrados.</p>
                  </div>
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
    <div className="flex h-screen bg-zinc-50 font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header móvil */}
        <div className="md:hidden flex items-center justify-between bg-zinc-950 text-white p-4 shadow-md z-30">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-amber-500 to-amber-200 text-zinc-950 p-1.5 rounded-full">
              <Scissors size={18} />
            </div>
            <h1 className="text-lg font-serif tracking-widest font-bold">GENESIS</h1>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-1 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <Menu size={26} />
          </button>
        </div>

        {/* Área principal de contenido */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
          <div className="min-h-full pb-12">
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'clients' && <ClientList />}
            {currentView === 'new-client' && <NewClientForm />}
            {currentView === 'profile' && <ClientProfile />}
            {currentView === 'agenda' && <Agenda />}
          </div>
        </main>
      </div>
    </div>
  );
}