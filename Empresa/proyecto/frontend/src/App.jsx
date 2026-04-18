import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Book, Users, ArrowRightLeft, LayoutDashboard, 
  Search, Bell, Menu, Plus, CheckCircle2, AlertCircle, Clock, 
  BookOpen, GraduationCap, UserCheck, MoreVertical, Pencil, Trash2, X,
  User, LogOut, Settings
} from 'lucide-react';

const API_BASE = `${window.location.origin}/api/`;

// Usuario mock para demostración - en producción vendría del backend
const MOCK_USER = {
  username: 'admin',
  first_name: 'Administrador',
  last_name: 'Sistema',
  email: 'admin@biblioteca.edu',
  is_staff: true,
  date_joined: '2024-01-15'
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentUser] = useState(MOCK_USER);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Cargar notificaciones (préstamos atrasados)
  useEffect(() => {
    axios.get(`${API_BASE}prestamos/?estado=atrasado`)
      .then(res => {
        const prestamosAtrasados = res.data.map(p => ({
          id: p.id,
          tipo: 'atrasado',
          titulo: 'Préstamo atrasado',
          mensaje: `El libro "${p.libro.titulo}" está atrasado`,
          fecha: p.fecha_prestamo,
          leido: false
        }));
        setNotifications(prestamosAtrasados);
      })
      .catch(err => console.error(err));
  }, []);

  // Cerrar menús al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showUserMenu && !e.target.closest('.user-menu')) {
        setShowUserMenu(false);
      }
      if (showNotifications && !e.target.closest('.notifications-menu')) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showUserMenu, showNotifications]);

  // Menú puramente administrativo
  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'catalogo', name: 'Catálogo de Libros', icon: BookOpen },
    { id: 'alumnos', name: 'Alumnos', icon: GraduationCap },
    { id: 'prestamos', name: 'Préstamos', icon: ArrowRightLeft },
    { id: 'docentes', name: 'Docentes', icon: UserCheck },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-slate-300 flex-col transition-all">
        <div className="p-6 flex items-center gap-3 text-white">
          <Book className="text-blue-400 w-8 h-8" />
          <span className="text-lg font-bold tracking-wide">B. M. Belgrano</span>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === tab.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.name}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 m-4 bg-slate-800 rounded-xl border border-slate-700 text-xs text-slate-400">
          <p className="font-semibold text-slate-200 mb-1">Panel de Administración</p>
          <p>Sistema v1.0.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-500" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            {activeTab !== 'dashboard' && (
              <div className="relative hidden sm:block w-72 lg:w-96">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Buscar por legajo, código, título..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg text-sm transition-all outline-none"
                />
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="relative notifications-menu">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {notifications.filter(n => !n.leido).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                )}
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden z-50 notifications-menu">
                  <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Notificaciones</h3>
                    <span className="text-xs text-slate-500">{notifications.length} total</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-slate-500 text-sm">
                        No hay notificaciones
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div 
                          key={notif.id} 
                          className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer ${!notif.leido ? 'bg-blue-50' : ''}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${notif.tipo === 'atrasado' ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600'}`}>
                              <AlertCircle className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-sm text-slate-800">{notif.titulo}</p>
                              <p className="text-xs text-slate-500 mt-1">{notif.mensaje}</p>
                              <p className="text-xs text-slate-400 mt-1">{notif.fecha}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {notifications.length > 0 && (
                    <div className="p-2 border-t border-slate-100">
                      <button 
                        onClick={() => {
                          setNotifications(notifications.map(n => ({ ...n, leido: true })));
                          setShowNotifications(false);
                        }}
                        className="w-full text-center text-sm text-blue-600 hover:text-blue-800 py-2"
                      >
                        Marcar todo como leído
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="relative user-menu">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-pointer hover:scale-105 transition-transform"
              >
                {currentUser.first_name[0]}{currentUser.last_name[0]}
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden z-50 user-menu">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                    <p className="font-bold text-lg">{currentUser.first_name} {currentUser.last_name}</p>
                    <p className="text-sm text-blue-100">@{currentUser.username}</p>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">{currentUser.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">Administrador</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600">Miembro desde: {currentUser.date_joined}</span>
                    </div>
                  </div>
                  <div className="border-t border-slate-100 p-2">
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                      <LogOut className="w-4 h-4" />
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {activeTab === 'dashboard' && <DashboardView setActiveTab={setActiveTab} />}
          {activeTab === 'catalogo' && <CatalogoView searchQuery={searchQuery} />}
          {activeTab === 'prestamos' && <PrestamosView searchQuery={searchQuery} />}
          {activeTab === 'alumnos' && <AlumnosView searchQuery={searchQuery} />}
          {activeTab === 'docentes' && <DocentesView searchQuery={searchQuery} />}
        </div>
      </main>
    </div>
  );
}

// --- VISTAS DEL SISTEMA ---

function DashboardView({ setActiveTab }) {
  const [stats, setStats] = useState({ libros: 0, prestamos: 0, alumnos: 0, atrasados: 0 });

  useEffect(() => {
    Promise.all([
      axios.get(`${API_BASE}libros/`),
      axios.get(`${API_BASE}prestamos/?estado=activo`),
      axios.get(`${API_BASE}alumnos/`),
      axios.get(`${API_BASE}prestamos/?estado=atrasado`)
    ]).then(([librosRes, prestamosRes, alumnosRes, atrasadosRes]) => {
      setStats({
        libros: librosRes.data.length,
        prestamos: prestamosRes.data.length,
        alumnos: alumnosRes.data.length,
        atrasados: atrasadosRes.data.length
      });
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Resumen General</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Libros" value={stats.libros} icon={Book} color="blue" />
        <StatCard title="Préstamos Activos" value={stats.prestamos} icon={ArrowRightLeft} color="emerald" />
        <StatCard title="Alumnos" value={stats.alumnos} icon={Users} color="indigo" />
        <StatCard title="Atrasados" value={stats.atrasados} icon={AlertCircle} color="rose" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Accesos Rápidos</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => setActiveTab('prestamos')}
            className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl transition-all group"
          >
            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6 text-blue-600" />
            </div>
            <span className="font-semibold text-slate-700">Nuevo Préstamo</span>
          </button>
          <button 
            onClick={() => setActiveTab('catalogo')}
            className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 rounded-xl transition-all group"
          >
            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6 text-indigo-600" />
            </div>
            <span className="font-semibold text-slate-700">Registrar Libro</span>
          </button>
          <button 
            onClick={() => setActiveTab('prestamos')}
            className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-200 rounded-xl transition-all group"
          >
            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="font-semibold text-slate-700">Registrar Devolución</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function CatalogoView({ searchQuery = '' }) {
  const [libros, setLibros] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    codigo_interno: '',
    titulo: '',
    autor: '',
    editorial: '',
    anio_publicacion: '',
    categoria_id: '',
    ejemplares: 1
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    axios.get(`${API_BASE}libros/`).then(res => setLibros(res.data)).catch(err => console.error(err));
    axios.get(`${API_BASE}categorias/`).then(res => setCategorias(res.data)).catch(err => console.error(err));
  }, []);

  // Filtrar libros según búsqueda
  const librosFiltrados = libros.filter(libro => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      libro.titulo?.toLowerCase().includes(query) ||
      libro.autor?.toLowerCase().includes(query) ||
      libro.codigo_interno?.toLowerCase().includes(query) ||
      libro.editorial?.toLowerCase().includes(query) ||
      libro.categoria?.nombre?.toLowerCase().includes(query)
    );
  });

  const resetForm = () => {
    setFormData({ codigo_interno: '', titulo: '', autor: '', editorial: '', anio_publicacion: '', categoria_id: '', ejemplares: 1 });
    setFormError('');
    setFormSuccess('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    
    const payload = { ...formData, categoria_id: formData.categoria_id || null };
    
    const request = editingId 
      ? axios.put(`${API_BASE}libros/${editingId}/`, payload)
      : axios.post(`${API_BASE}libros/`, payload);
    
    request.then(() => {
      axios.get(`${API_BASE}libros/`).then(res => setLibros(res.data));
      setFormSuccess(editingId ? 'Libro actualizado correctamente.' : 'Libro guardado correctamente.');
      setTimeout(resetForm, 1500);
    }).catch(err => {
      const msg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      setFormError(`Error: ${msg}`);
    });
  };

  const handleEdit = (libro) => {
    setEditingId(libro.id);
    setFormData({
      codigo_interno: libro.codigo_interno,
      titulo: libro.titulo,
      autor: libro.autor,
      editorial: libro.editorial || '',
      anio_publicacion: libro.anio_publicacion || '',
      categoria_id: libro.categoria?.id || '',
      ejemplares: libro.ejemplares
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!confirm('¿Está seguro de eliminar este libro?')) return;
    axios.delete(`${API_BASE}libros/${id}/`).then(() => {
      axios.get(`${API_BASE}libros/`).then(res => setLibros(res.data));
    }).catch(err => alert('No se pudo eliminar: ' + err.message));
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Catálogo de Libros</h2>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Libro
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">{editingId ? 'Editar Libro' : 'Registrar Nuevo Libro'}</h3>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && <div className="rounded-md bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">{formError}</div>}
            {formSuccess && <div className="rounded-md bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm">{formSuccess}</div>}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Cód. Interno</label>
                <input type="text" value={formData.codigo_interno} onChange={(e) => setFormData({...formData, codigo_interno: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="L-0001" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Categoría</label>
                <select value={formData.categoria_id} onChange={(e) => setFormData({...formData, categoria_id: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                  <option value="">Seleccionar categoría</option>
                  {categorias.map(cat => <option key={cat.id} value={cat.id}>{cat.nombre}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Título del Libro</label>
              <input type="text" value={formData.titulo} onChange={(e) => setFormData({...formData, titulo: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Ej: Rayuela" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Autor</label>
              <input type="text" value={formData.autor} onChange={(e) => setFormData({...formData, autor: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Editorial</label>
                <input type="text" value={formData.editorial} onChange={(e) => setFormData({...formData, editorial: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Año Pub.</label>
                <input type="number" value={formData.anio_publicacion} onChange={(e) => setFormData({...formData, anio_publicacion: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="YYYY" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Ejemplares</label>
                <input type="number" value={formData.ejemplares} onChange={(e) => setFormData({...formData, ejemplares: parseInt(e.target.value) || 1})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" min="1" />
              </div>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 flex gap-3">
              <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-700 transition shadow-sm">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button type="button" onClick={resetForm} className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-400">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                <th className="px-4 py-3">Código</th>
                <th className="px-4 py-3">Título / Autor</th>
                <th className="px-4 py-3">Categoría</th>
                <th className="px-4 py-3 text-right">Ejemplares</th>
                <th className="px-4 py-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {librosFiltrados.map((libro) => (
                <tr key={libro.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{libro.codigo_interno}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-800">{libro.titulo}</p>
                    <p className="text-xs text-slate-500">{libro.autor}</p>
                  </td>
                  <td className="px-4 py-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">{libro.categoria ? libro.categoria.nombre : 'Sin categoría'}</span></td>
                  <td className="px-4 py-3 text-right font-semibold">{libro.ejemplares}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleEdit(libro)} className="text-indigo-600 hover:text-indigo-800 p-1"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(libro.id)} className="text-rose-600 hover:text-rose-800 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PrestamosView({ searchQuery = '' }) {
  const [prestamos, setPrestamos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [libros, setLibros] = useState([]);
  const [alumnos, setAlumnos] = useState([]);
  const [docentes, setDocentes] = useState([]);
  const [formData, setFormData] = useState({
    libro_id: '',
    alumno_id: '',
    docente_autorizador_id: '',
    fecha_prestamo: new Date().toISOString().split('T')[0],
    estado: 'activo'
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    axios.get(`${API_BASE}prestamos/`).then(res => setPrestamos(res.data)).catch(err => console.error(err));
    axios.get(`${API_BASE}libros/`).then(res => setLibros(res.data)).catch(err => console.error(err));
    axios.get(`${API_BASE}alumnos/`).then(res => setAlumnos(res.data)).catch(err => console.error(err));
    axios.get(`${API_BASE}docentes/`).then(res => setDocentes(res.data)).catch(err => console.error(err));
  }, []);

  // Filtrar préstamos según búsqueda
  const prestamosFiltrados = prestamos.filter(prestamo => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      prestamo.libro?.titulo?.toLowerCase().includes(query) ||
      prestamo.libro?.codigo_interno?.toLowerCase().includes(query) ||
      prestamo.alumno?.nombre?.toLowerCase().includes(query) ||
      prestamo.alumno?.apellido?.toLowerCase().includes(query) ||
      prestamo.alumno?.legajo?.toLowerCase().includes(query) ||
      prestamo.docente_autorizador?.nombre?.toLowerCase().includes(query) ||
      prestamo.docente_autorizador?.apellido?.toLowerCase().includes(query) ||
      prestamo.estado?.toLowerCase().includes(query) ||
      prestamo.fecha_prestamo?.includes(query)
    );
  });

  const resetForm = () => {
    setFormData({ libro_id: '', alumno_id: '', docente_autorizador_id: '', fecha_prestamo: new Date().toISOString().split('T')[0], estado: 'activo' });
    setFormError('');
    setFormSuccess('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    
    const payload = { 
      ...formData, 
      libro_id: formData.libro_id || null,
      alumno_id: formData.alumno_id || null,
      docente_autorizador_id: formData.docente_autorizador_id || null
    };
    
    const request = editingId 
      ? axios.put(`${API_BASE}prestamos/${editingId}/`, payload)
      : axios.post(`${API_BASE}prestamos/`, payload);
    
    request.then(() => {
      axios.get(`${API_BASE}prestamos/`).then(res => setPrestamos(res.data));
      setFormSuccess(editingId ? 'Préstamo actualizado correctamente.' : 'Préstamo guardado correctamente.');
      setTimeout(resetForm, 1500);
    }).catch(err => {
      const msg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      setFormError(`Error: ${msg}`);
    });
  };

  const handleEdit = (prestamo) => {
    setEditingId(prestamo.id);
    setFormData({
      libro_id: prestamo.libro?.id || '',
      alumno_id: prestamo.alumno?.id || '',
      docente_autorizador_id: prestamo.docente_autorizador?.id || '',
      fecha_prestamo: prestamo.fecha_prestamo,
      estado: prestamo.estado
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!confirm('¿Está seguro de eliminar este préstamo?')) return;
    axios.delete(`${API_BASE}prestamos/${id}/`).then(() => {
      axios.get(`${API_BASE}prestamos/`).then(res => setPrestamos(res.data));
    }).catch(err => alert('No se pudo eliminar: ' + err.message));
  };

  const handleDevolver = (id) => {
    axios.patch(`${API_BASE}prestamos/${id}/`, { estado: 'devuelto' }).then(() => {
      axios.get(`${API_BASE}prestamos/`).then(res => setPrestamos(res.data));
    }).catch(err => console.error(err));
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Préstamos</h2>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Préstamo
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">{editingId ? 'Editar Préstamo' : 'Registrar Nuevo Préstamo'}</h3>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && <div className="rounded-md bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">{formError}</div>}
            {formSuccess && <div className="rounded-md bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm">{formSuccess}</div>}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Libro</label>
                <select value={formData.libro_id} onChange={(e) => setFormData({...formData, libro_id: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none" required>
                  <option value="">Seleccionar libro</option>
                  {libros.map(libro => <option key={libro.id} value={libro.id}>{libro.titulo}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Alumno</label>
                <select value={formData.alumno_id} onChange={(e) => setFormData({...formData, alumno_id: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none" required>
                  <option value="">Seleccionar alumno</option>
                  {alumnos.map(alumno => <option key={alumno.id} value={alumno.id}>{alumno.nombre} {alumno.apellido}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Docente Autorizador</label>
                <select value={formData.docente_autorizador_id} onChange={(e) => setFormData({...formData, docente_autorizador_id: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="">Seleccionar docente</option>
                  {docentes.map(docente => <option key={docente.id} value={docente.id}>{docente.nombre} {docente.apellido}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Fecha de Préstamo</label>
                <input type="date" value={formData.fecha_prestamo} onChange={(e) => setFormData({...formData, fecha_prestamo: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Estado</label>
                <select value={formData.estado} onChange={(e) => setFormData({...formData, estado: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="activo">Activo</option>
                  <option value="devuelto">Devuelto</option>
                  <option value="atrasado">Atrasado</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-700 transition shadow-sm">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button type="button" onClick={resetForm} className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-400">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                <th className="px-6 py-4">Libro / Ejemplar</th>
                <th className="px-6 py-4">Alumno</th>
                <th className="px-6 py-4">F. Préstamo</th>
                <th className="px-6 py-4">Autorizado por</th>
                <th className="px-6 py-4 text-center">Estado</th>
                <th className="px-6 py-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {prestamosFiltrados.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800">{p.libro.titulo}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Cód: {p.libro.codigo_interno}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-700">{p.alumno.nombre} {p.alumno.apellido}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Legajo: {p.alumno.legajo}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {p.fecha_prestamo}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{p.docente_autorizador ? `${p.docente_autorizador.nombre} ${p.docente_autorizador.apellido}` : '-'}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      p.estado === 'atrasado' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 
                      p.estado === 'devuelto' ? 'bg-slate-100 text-slate-600 border border-slate-200' :
                      'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    }`}>
                      {p.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      {p.estado !== 'devuelto' && (
                        <button onClick={() => handleDevolver(p.id)} className="text-emerald-600 hover:text-emerald-800 text-xs font-semibold">
                          Devolver
                        </button>
                      )}
                      <button onClick={() => handleEdit(p)} className="text-indigo-600 hover:text-indigo-800 p-1"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(p.id)} className="text-rose-600 hover:text-rose-800 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AlumnosView({ searchQuery = '' }) {
  const [alumnos, setAlumnos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    legajo: '',
    curso: '',
    turno: 'mañana'
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    axios.get(`${API_BASE}alumnos/`).then(res => setAlumnos(res.data)).catch(err => console.error(err));
  }, []);

  // Filtrar alumnos según búsqueda
  const alumnosFiltrados = alumnos.filter(alumno => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      alumno.nombre?.toLowerCase().includes(query) ||
      alumno.apellido?.toLowerCase().includes(query) ||
      alumno.legajo?.toLowerCase().includes(query) ||
      alumno.curso?.toLowerCase().includes(query) ||
      alumno.turno?.toLowerCase().includes(query)
    );
  });

  const resetForm = () => {
    setFormData({ nombre: '', apellido: '', legajo: '', curso: '', turno: 'mañana' });
    setFormError('');
    setFormSuccess('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    
    const request = editingId 
      ? axios.put(`${API_BASE}alumnos/${editingId}/`, formData)
      : axios.post(`${API_BASE}alumnos/`, formData);
    
    request.then(() => {
      axios.get(`${API_BASE}alumnos/`).then(res => setAlumnos(res.data));
      setFormSuccess(editingId ? 'Alumno actualizado correctamente.' : 'Alumno guardado correctamente.');
      setTimeout(resetForm, 1500);
    }).catch(err => {
      const msg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      setFormError(`Error: ${msg}`);
    });
  };

  const handleEdit = (alumno) => {
    setEditingId(alumno.id);
    setFormData({
      nombre: alumno.nombre,
      apellido: alumno.apellido,
      legajo: alumno.legajo,
      curso: alumno.curso || '',
      turno: alumno.turno || 'mañana'
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!confirm('¿Está seguro de eliminar este alumno?')) return;
    axios.delete(`${API_BASE}alumnos/${id}/`).then(() => {
      axios.get(`${API_BASE}alumnos/`).then(res => setAlumnos(res.data));
    }).catch(err => alert('No se pudo eliminar: ' + err.message));
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Directorio de Alumnos</h2>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Alumno
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">{editingId ? 'Editar Alumno' : 'Registrar Nuevo Alumno'}</h3>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && <div className="rounded-md bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">{formError}</div>}
            {formSuccess && <div className="rounded-md bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm">{formSuccess}</div>}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Nombre</label>
              <input type="text" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Apellido</label>
              <input type="text" value={formData.apellido} onChange={(e) => setFormData({...formData, apellido: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Legajo</label>
              <input type="text" value={formData.legajo} onChange={(e) => setFormData({...formData, legajo: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Curso</label>
                <input type="text" value={formData.curso} onChange={(e) => setFormData({...formData, curso: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Turno</label>
                <select value={formData.turno} onChange={(e) => setFormData({...formData, turno: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option value="mañana">Mañana</option>
                  <option value="tarde">Tarde</option>
                  <option value="vespertino">Vespertino</option>
                </select>
              </div>
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 flex gap-3">
              <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-700 transition shadow-sm">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button type="button" onClick={resetForm} className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-400">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                <th className="px-4 py-3">Legajo</th>
                <th className="px-4 py-3">Nombre / Apellido</th>
                <th className="px-4 py-3">Curso</th>
                <th className="px-4 py-3">Turno</th>
                <th className="px-4 py-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {alumnosFiltrados.map((alumno) => (
                <tr key={alumno.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{alumno.legajo}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-800">{alumno.nombre} {alumno.apellido}</p>
                  </td>
                  <td className="px-4 py-3">{alumno.curso}</td>
                  <td className="px-4 py-3">{alumno.turno}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleEdit(alumno)} className="text-indigo-600 hover:text-indigo-800 p-1"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(alumno.id)} className="text-rose-600 hover:text-rose-800 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DocentesView({ searchQuery = '' }) {
  const [docentes, setDocentes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    legajo: '',
    especialidad: ''
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  useEffect(() => {
    axios.get(`${API_BASE}docentes/`).then(res => setDocentes(res.data)).catch(err => console.error(err));
  }, []);

  // Filtrar docentes según búsqueda
  const docentesFiltrados = docentes.filter(docente => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      docente.nombre?.toLowerCase().includes(query) ||
      docente.apellido?.toLowerCase().includes(query) ||
      docente.legajo?.toLowerCase().includes(query) ||
      docente.especialidad?.toLowerCase().includes(query)
    );
  });

  const resetForm = () => {
    setFormData({ nombre: '', apellido: '', legajo: '', especialidad: '' });
    setFormError('');
    setFormSuccess('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    const request = editingId 
      ? axios.put(`${API_BASE}docentes/${editingId}/`, formData)
      : axios.post(`${API_BASE}docentes/`, formData);
    
    request.then(() => {
      axios.get(`${API_BASE}docentes/`).then(res => setDocentes(res.data));
      setFormSuccess(editingId ? 'Docente actualizado correctamente.' : 'Docente guardado correctamente.');
      setTimeout(resetForm, 1500);
    }).catch(err => {
      const msg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      setFormError(`Error: ${msg}`);
    });
  };

  const handleEdit = (docente) => {
    setEditingId(docente.id);
    setFormData({
      nombre: docente.nombre,
      apellido: docente.apellido,
      legajo: docente.legajo,
      especialidad: docente.especialidad || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!confirm('¿Está seguro de eliminar este docente?')) return;
    axios.delete(`${API_BASE}docentes/${id}/`).then(() => {
      axios.get(`${API_BASE}docentes/`).then(res => setDocentes(res.data));
    }).catch(err => alert('No se pudo eliminar: ' + err.message));
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Personal Docente</h2>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Docente
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">{editingId ? 'Editar Docente' : 'Registrar Nuevo Docente'}</h3>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && <div className="rounded-md bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">{formError}</div>}
            {formSuccess && <div className="rounded-md bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm">{formSuccess}</div>}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Nombre</label>
              <input type="text" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Apellido</label>
              <input type="text" value={formData.apellido} onChange={(e) => setFormData({...formData, apellido: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Legajo</label>
              <input type="text" value={formData.legajo} onChange={(e) => setFormData({...formData, legajo: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Especialidad</label>
              <input type="text" value={formData.especialidad} onChange={(e) => setFormData({...formData, especialidad: e.target.value})} className="w-full p-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div className="pt-4 mt-2 border-t border-slate-100 flex gap-3">
              <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-700 transition shadow-sm">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button type="button" onClick={resetForm} className="bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-400">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                <th className="px-4 py-3">Legajo</th>
                <th className="px-4 py-3">Nombre / Apellido</th>
                <th className="px-4 py-3">Especialidad</th>
                <th className="px-4 py-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {docentesFiltrados.map((docente) => (
                <tr key={docente.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{docente.legajo}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-800">{docente.nombre} {docente.apellido}</p>
                  </td>
                  <td className="px-4 py-3">{docente.especialidad}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleEdit(docente)} className="text-indigo-600 hover:text-indigo-800 p-1"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(docente.id)} className="text-rose-600 hover:text-rose-800 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTES ---

function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100'
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-slate-300 transition-colors">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${colors[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-0.5">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{value}</h3>
      </div>
    </div>
  );
}