import React, { useState, useEffect } from 'react';
import { User, LogOut, Plus, Edit2, Trash2, Search, TrendingUp, CreditCard } from 'lucide-react';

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
    payNow: "Pagar Ahora"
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
    payNow: "Pay Now"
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
    payNow: "Pagar Agora"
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
    const savedUser = localStorage.getItem('user');
    const savedTransfers = localStorage.getItem('transfers');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setShowAuth(false);
    }
    if (savedTransfers) {
      setTransfers(JSON.parse(savedTransfers));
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
      <div className="min-h-screen bg-gradient-to-br from-red-600 to-blue-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">{t.title}</h1>
            <p className="text-gray-600 mt-2">{t.subtitle}</p>
          </div>
          
          <div className="flex justify-center gap-2 mb-6">
            {['es', 'en', 'pt'].map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  lang === l ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
              />
            )}
            
            <input
              type="email"
              placeholder={t.email}
              value={authForm.email}
              onChange={(e) => setAuthForm({...authForm, email: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
            />
            
            <input
              type="password"
              placeholder={t.password}
              value={authForm.password}
              onChange={(e) => setAuthForm({...authForm, password: e.target.value})}
              onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
            />
            
            <button
              onClick={handleAuth}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              {isRegister ? t.register : t.login}
            </button>
          </div>
          
          <p className="text-center mt-4 text-gray-600">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-red-600 hover:underline font-semibold"
            >
              {isRegister ? t.login : t.register}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-red-600 to-blue-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">{t.title}</h1>
                <p className="text-sm text-gray-200">{t.subtitle}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {['es', 'en', 'pt'].map(l => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${
                      lang === l ? 'bg-white text-red-600' : 'bg-red-700 hover:bg-red-800'
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <User className="w-5 h-5" />
                <span className="hidden md:inline">{user.name}</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-700 hover:bg-red-800 px-4 py-2 rounded-lg transition"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden md:inline">{t.logout}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{t.premiumFeatures}</h2>
              <p className="text-white/90">{t.marketValue} • Stats Avanzadas • Alertas Personalizadas</p>
            </div>
            <button
              onClick={handlePayment}
              className="flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition shadow-lg"
            >
              <CreditCard className="w-5 h-5" />
              {t.subscribe}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t.search}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={handleAddTransfer}
              className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition shadow-md w-full md:w-auto justify-center"
            >
              <Plus className="w-5 h-5" />
              {t.addTransfer}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTransfers.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl shadow-md">
              <p className="text-gray-500 text-lg">{t.noTransfers}</p>
            </div>
          ) : (
            filteredTransfers.map(transfer => (
              <div key={transfer.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
                <div className={`h-2 ${statusColors[transfer.status]}`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{transfer.player}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusColors[transfer.status]}`}>
                      {t[transfer.status]}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{t.fromTeam}:</span>
                      <span className="font-semibold text-gray-800">{transfer.fromTeam}</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span className="text-2xl">→</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{t.toTeam}:</span>
                      <span className="font-semibold text-gray-800">{transfer.toTeam}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm pt-2 border-t">
                      <span className="text-gray-600">{t.amount}:</span>
                      <span className="font-bold text-green-600">${parseInt(transfer.amount).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{t.date}:</span>
                      <span className="text-gray-800">{transfer.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditTransfer(transfer)}
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Editar</span>
                    </button>
                    <button
                      onClick={() => handleDeleteTransfer(transfer.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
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

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {editingId ? t.editTransfer : t.addTransfer}
              </h2>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={t.player}
                  value={transferForm.player}
                  onChange={(e) => setTransferForm({...transferForm, player: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                />
                
                <input
                  type="text"
                  placeholder={t.fromTeam}
                  value={transferForm.fromTeam}
                  onChange={(e) => setTransferForm({...transferForm, fromTeam: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                />
                
                <input
                  type="text"
                  placeholder={t.toTeam}
                  value={transferForm.toTeam}
                  onChange={(e) => setTransferForm({...transferForm, toTeam: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                />
                
                <input
                  type="number"
                  placeholder={t.amount}
                  value={transferForm.amount}
                  onChange={(e) => setTransferForm({...transferForm, amount: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                />
                
                <input
                  type="date"
                  value={transferForm.date}
                  onChange={(e) => setTransferForm({...transferForm, date: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                />
                
                <select
                  value={transferForm.status}
                  onChange={(e) => setTransferForm({...transferForm, status: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                >
                  <option value="confirmed">{t.confirmed}</option>
                  <option value="pending">{t.pending}</option>
                  <option value="rumor">{t.rumor}</option>
                </select>
                
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={handleSaveTransfer}
                    className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                  >
                    {t.save}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.payment}</h2>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={t.cardNumber}
                  value={paymentForm.cardNumber}
                  onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/AA"
                    value={paymentForm.expiry}
                    onChange={(e) => setPaymentForm({...paymentForm, expiry: e.target.value})}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={paymentForm.cvv}
                    onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                
                <input
                  type="text"
                  placeholder={t.cardName}
                  value={paymentForm.name}
                  onChange={(e) => setPaymentForm({...paymentForm, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 mb-2">{t.totalAmount}</p>
                  <p className="text-3xl font-bold text-orange-600">$9.99 USD</p>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowPayment(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={processPayment}
                    className="flex-1 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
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