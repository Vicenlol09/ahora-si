import React, { useState, useEffect } from 'react';
import { User, LogOut, Plus, Edit2, Trash2, Search, TrendingUp, CreditCard, CheckCircle, Globe } from 'lucide-react';

const translations = {
  es: {
    title: "Mercado de Fichajes",
    subtitle: "Fútbol Chileno",
    login: "Iniciar Sesión",
    register: "Registrarse",
    logout: "Cerrar Sesión",
    email: "Correo Electrónico",
    password: "Contraseña",
    name: "Nombre",
    addTransfer: "Agregar Fichaje",
    editTransfer: "Editar Fichaje",
    deleteTransfer: "Eliminar Fichaje",
    player: "Jugador",
    fromTeam: "Equipo Origen",
    toTeam: "Equipo Destino",
    amount: "Monto (USD)",
    date: "Fecha",
    status: "Estado",
    save: "Guardar",
    cancel: "Cancelar",
    confirmed: "Confirmado",
    pending: "Pendiente",
    rumor: "Rumor",
    search: "Buscar jugador...",
    payment: "Realizar Pago Premium",
    premiumFeatures: "Funciones Premium",
    marketValue: "Valor de Mercado",
    subscribe: "Suscribirse - $9.99/mes",
    noTransfers: "No hay fichajes registrados",
    invalidCredentials: "Credenciales inválidas",
    paymentSuccess: "¡Pago procesado exitosamente! Ahora eres usuario Premium.",
    cardNumber: "Número de Tarjeta",
    cardName: "Nombre en la Tarjeta",
    totalAmount: "Total a pagar:",
    payNow: "Pagar Ahora",
    heroTitle: "Tu Ventana al",
    heroSubtitle: "Sigue todas las transferencias, rumores y confirmaciones del fútbol chileno en un solo lugar",
    startFree: "Empezar Gratis",
    viewDemo: "Ver Demo"
  },
  en: {
    title: "Transfer Market",
    subtitle: "Chilean Football",
    login: "Login",
    register: "Register",
    logout: "Logout",
    email: "Email",
    password: "Password",
    name: "Name",
    addTransfer: "Add Transfer",
    editTransfer: "Edit Transfer",
    deleteTransfer: "Delete Transfer",
    player: "Player",
    fromTeam: "From Team",
    toTeam: "To Team",
    amount: "Amount (USD)",
    date: "Date",
    status: "Status",
    save: "Save",
    cancel: "Cancel",
    confirmed: "Confirmed",
    pending: "Pending",
    rumor: "Rumor",
    search: "Search player...",
    payment: "Make Premium Payment",
    premiumFeatures: "Premium Features",
    marketValue: "Market Value",
    subscribe: "Subscribe - $9.99/month",
    noTransfers: "No transfers registered",
    invalidCredentials: "Invalid credentials",
    paymentSuccess: "Payment processed successfully! You are now a Premium user.",
    cardNumber: "Card Number",
    cardName: "Name on Card",
    totalAmount: "Total amount:",
    payNow: "Pay Now",
    heroTitle: "Your Window to the",
    heroSubtitle: "Follow all transfers, rumors and confirmations of Chilean football in one place",
    startFree: "Start Free",
    viewDemo: "View Demo"
  },
  pt: {
    title: "Mercado de Transferências",
    subtitle: "Futebol Chileno",
    login: "Entrar",
    register: "Registrar",
    logout: "Sair",
    email: "E-mail",
    password: "Senha",
    name: "Nome",
    addTransfer: "Adicionar Transferência",
    editTransfer: "Editar Transferência",
    deleteTransfer: "Excluir Transferência",
    player: "Jogador",
    fromTeam: "Equipe Origem",
    toTeam: "Equipe Destino",
    amount: "Valor (USD)",
    date: "Data",
    status: "Status",
    save: "Salvar",
    cancel: "Cancelar",
    confirmed: "Confirmado",
    pending: "Pendente",
    rumor: "Rumor",
    search: "Buscar jogador...",
    payment: "Fazer Pagamento Premium",
    premiumFeatures: "Recursos Premium",
    marketValue: "Valor de Mercado",
    subscribe: "Assinar - $9.99/mês",
    noTransfers: "Nenhuma transferência registrada",
    invalidCredentials: "Credenciais inválidas",
    paymentSuccess: "Pagamento processado com sucesso! Agora você é um usuário Premium.",
    cardNumber: "Número do Cartão",
    cardName: "Nome no Cartão",
    totalAmount: "Total a pagar:",
    payNow: "Pagar Agora",
    heroTitle: "Sua Janela para o",
    heroSubtitle: "Acompanhe todas as transferências, rumores e confirmações do futebol chileno em um só lugar",
    startFree: "Começar Grátis",
    viewDemo: "Ver Demo"
  }
};

const hashPassword = (password) => {
  const salt = "chile_fichajes_2024";
  return btoa(password + salt);
};

const App = () => {
  const [lang, setLang] = useState('es');
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(true);
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({ email: '', password: '', name: '' });
  const [transfers, setTransfers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentForm, setPaymentForm] = useState({ cardNumber: '', expiry: '', cvv: '', name: '' });
  const [transferForm, setTransferForm] = useState({
    player: '',
    fromTeam: '',
    toTeam: '',
    amount: '',
    date: '',
    status: 'pending'
  });

  const t = translations[lang];

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
    const savedTransfers = JSON.parse(localStorage.getItem('transfers') || '[]');
    
    if (savedUser) {
      setUser(savedUser);
      setShowAuth(false);
    }
    if (savedTransfers) {
      setTransfers(savedTransfers);
    }
  }, []);

  const handleAuth = () => {
    if (!authForm.email || !authForm.password || (isRegister && !authForm.name)) {
      return;
    }
    
    if (isRegister) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const newUser = {
        id: Date.now(),
        name: authForm.name,
        email: authForm.email,
        password: hashPassword(authForm.password)
      };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      const userSession = { id: newUser.id, name: newUser.name, email: newUser.email };
      setUser(userSession);
      localStorage.setItem('user', JSON.stringify(userSession));
      setShowAuth(false);
    } else {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const foundUser = users.find(u => 
        u.email === authForm.email && 
        u.password === hashPassword(authForm.password)
      );
      
      if (foundUser) {
        const userSession = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
        setUser(userSession);
        localStorage.setItem('user', JSON.stringify(userSession));
        setShowAuth(false);
      } else {
        alert(t.invalidCredentials);
      }
    }
    
    setAuthForm({ email: '', password: '', name: '' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setShowAuth(true);
  };

  const handleAddTransfer = () => {
    setEditingId(null);
    setTransferForm({
      player: '',
      fromTeam: '',
      toTeam: '',
      amount: '',
      date: '',
      status: 'pending'
    });
    setShowModal(true);
  };

  const handleEditTransfer = (transfer) => {
    setEditingId(transfer.id);
    setTransferForm(transfer);
    setShowModal(true);
  };

  const handleSaveTransfer = () => {
    if (!transferForm.player || !transferForm.fromTeam || !transferForm.toTeam || 
        !transferForm.amount || !transferForm.date) {
      return;
    }
    
    let updatedTransfers;
    if (editingId) {
      updatedTransfers = transfers.map(t => 
        t.id === editingId ? { ...transferForm, id: editingId } : t
      );
    } else {
      const newTransfer = { ...transferForm, id: Date.now() };
      updatedTransfers = [...transfers, newTransfer];
    }
    
    setTransfers(updatedTransfers);
    localStorage.setItem('transfers', JSON.stringify(updatedTransfers));
    setShowModal(false);
  };

  const handleDeleteTransfer = (id) => {
    if (window.confirm(t.deleteTransfer + '?')) {
      const updatedTransfers = transfers.filter(t => t.id !== id);
      setTransfers(updatedTransfers);
      localStorage.setItem('transfers', JSON.stringify(updatedTransfers));
    }
  };

  const filteredTransfers = transfers.filter(t => 
    t.player.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.fromTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.toTeam.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePayment = () => {
    setShowPayment(true);
    setPaymentForm({ cardNumber: '', expiry: '', cvv: '', name: '' });
  };

  const processPayment = () => {
    if (!paymentForm.cardNumber || !paymentForm.expiry || !paymentForm.cvv || !paymentForm.name) {
      return;
    }
    alert(t.paymentSuccess);
    setShowPayment(false);
  };

  const statusColors = {
    confirmed: 'bg-green-500',
    pending: 'bg-yellow-500',
    rumor: 'bg-blue-500'
  };

  if (showAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-700 to-blue-900 text-white overflow-hidden relative">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <div className="w-full max-w-md">
            {/* Hero Text */}
            <div className="text-center mb-8">
              <div className="inline-block bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <span className="text-sm font-semibold">🔥 La plataforma más completa del fútbol chileno</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {t.heroTitle}
                <span className="block bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  {t.title}
                </span>
              </h1>
              <p className="text-lg text-gray-100 mb-6">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Auth Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <TrendingUp className="w-8 h-8 text-red-600" />
                  <h2 className="text-2xl font-bold text-gray-800">{isRegister ? t.register : t.login}</h2>
                </div>
              </div>
              
              <div className="flex justify-center gap-2 mb-6">
                {['es', 'en', 'pt'].map(l => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      lang === l 
                        ? 'bg-red-600 text-white shadow-lg transform scale-105' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              
              <div className="space-y-4">
                {isRegister && (
                  <input
                    type="text"
                    placeholder={t.name}
                    value={authForm.name}
                    onChange={(e) => setAuthForm({...authForm, name: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                  />
                )}
                
                <input
                  type="email"
                  placeholder={t.email}
                  value={authForm.email}
                  onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <input
                  type="password"
                  placeholder={t.password}
                  value={authForm.password}
                  onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
                  onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <button
                  onClick={handleAuth}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  {isRegister ? t.register : t.login}
                </button>
              </div>
              
              <p className="text-center mt-6 text-gray-600">
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-red-600 hover:text-red-700 font-semibold hover:underline transition"
                >
                  {isRegister ? t.login : t.register}
                </button>
              </p>

              <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Sin tarjeta</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Tiempo real</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.1"/>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-red-600 via-red-700 to-blue-900 text-white shadow-2xl sticky top-0 z-40">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-xl backdrop-blur-sm">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t.title}</h1>
                <p className="text-sm text-gray-200">{t.subtitle}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                {['es', 'en', 'pt'].map(l => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      lang === l 
                        ? 'bg-white text-red-600 shadow-lg' 
                        : 'bg-red-700 hover:bg-red-800'
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-xl">
                <User className="w-5 h-5" />
                <span className="hidden md:inline font-semibold">{user.name}</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-700 hover:bg-red-800 px-4 py-2 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden md:inline">{t.logout}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Premium Banner */}
        <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-8 mb-8 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-white opacity-10"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                {t.premiumFeatures}
              </h2>
              <p className="text-white text-lg">{t.marketValue} • Stats Avanzadas • Alertas Personalizadas</p>
            </div>
            <button
              onClick={handlePayment}
              className="flex items-center gap-3 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-xl transform hover:scale-105"
            >
              <CreditCard className="w-6 h-6" />
              {t.subscribe}
            </button>
          </div>
        </div>

        {/* Search and Add */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t.search}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
              />
            </div>
            
            <button
              onClick={handleAddTransfer}
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 w-full md:w-auto justify-center shadow-lg"
            >
              <Plus className="w-5 h-5" />
              {t.addTransfer}
            </button>
          </div>
        </div>

        {/* Transfers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTransfers.length === 0 ? (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl shadow-lg">
              <div className="text-gray-300 mb-4">
                <TrendingUp className="w-20 h-20 mx-auto" />
              </div>
              <p className="text-gray-500 text-xl font-semibold">{t.noTransfers}</p>
            </div>
          ) : (
            filteredTransfers.map(transfer => (
              <div 
                key={transfer.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className={`h-3 ${statusColors[transfer.status]}`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-800 tracking-tight">{transfer.player}</h3>
                    <span className={`px-4 py-2 rounded-full text-xs font-bold text-white shadow-md ${statusColors[transfer.status]}`}>
                      {t[transfer.status]}
                    </span>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 font-medium">{t.fromTeam}:</span>
                        <span className="font-bold text-gray-800">{transfer.fromTeam}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-center">
                      <span className="text-3xl text-red-500">→</span>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 font-medium">{t.toTeam}:</span>
                        <span className="font-bold text-gray-800">{transfer.toTeam}</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700 font-medium text-sm">{t.amount}:</span>
                        <span className="font-bold text-green-700 text-lg">${parseInt(transfer.amount).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="font-medium">{t.date}:</span>
                      <span className="text-gray-800">{transfer.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEditTransfer(transfer)}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold transform hover:scale-105"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Editar</span>
                    </button>
                    <button
                      onClick={() => handleDeleteTransfer(transfer.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold transform hover:scale-105"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Eliminar</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Transfer Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                {editingId ? t.editTransfer : t.addTransfer}
              </h2>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={t.player}
                  value={transferForm.player}
                  onChange={(e) => setTransferForm({...transferForm, player: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <input
                  type="text"
                  placeholder={t.fromTeam}
                  value={transferForm.fromTeam}
                  onChange={(e) => setTransferForm({...transferForm, fromTeam: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                <input
                  type="text"
                  placeholder={t.toTeam}
                  value={transferForm.toTeam}
                  onChange={(e) => setTransferForm({...transferForm, toTeam: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <input
                  type="number"
                  placeholder={t.amount}
                  value={transferForm.amount}
                  onChange={(e) => setTransferForm({...transferForm, amount: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <input
                  type="date"
                  value={transferForm.date}
                  onChange={(e) => setTransferForm({...transferForm, date: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <select
                  value={transferForm.status}
                  onChange={(e) => setTransferForm({...transferForm, status: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-800"
                >
                  <option value="confirmed">{t.confirmed}</option>
                  <option value="pending">{t.pending}</option>
                  <option value="rumor">{t.rumor}</option>
                </select>
                
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={handleSaveTransfer}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    {t.save}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md">
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">{t.payment}</h2>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={t.cardNumber}
                  value={paymentForm.cardNumber}
                  onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/AA"
                    value={paymentForm.expiry}
                    onChange={(e) => setPaymentForm({...paymentForm, expiry: e.target.value})}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-800"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={paymentForm.cvv}
                    onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-800"
                  />
                </div>
                
                <input
                  type="text"
                  placeholder={t.cardName}
                  value={paymentForm.name}
                  onChange={(e) => setPaymentForm({...paymentForm, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-800"
                />
                
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-xl border-2 border-orange-200">
                  <p className="text-sm text-gray-700 mb-2 font-medium">{t.totalAmount}</p>
                  <p className="text-4xl font-bold text-orange-600">$9.99 USD</p>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowPayment(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={processPayment}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    {t.payNow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;