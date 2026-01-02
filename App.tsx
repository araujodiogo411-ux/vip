
import React, { useState, useCallback } from 'react';
import { SERVICES } from './constants';
import { Service, GeneratedAccount, AIRating } from './types';
import PlatformCard from './components/PlatformCard';
import AccountDisplay from './components/AccountDisplay';
import { getVIPInsights } from './geminiService';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [account, setAccount] = useState<GeneratedAccount | null>(null);
  const [insights, setInsights] = useState<AIRating | null>(null);

  const generateAccount = async () => {
    if (!selectedService) return;

    setLoading(true);
    setAccount(null);
    setInsights(null);

    const steps = [
      'Establishing secure connection...',
      'Accessing premium database...',
      'Injecting VIP credentials...',
      'Finalizing session authentication...',
      'AI Analysis in progress...'
    ];

    for (const step of steps) {
      setLoadingStep(step);
      await new Promise(r => setTimeout(r, 600));
    }

    // Mock generated account logic
    const randomHash = Math.random().toString(36).substring(2, 8);
    const mockAccount: GeneratedAccount = {
      email: `${selectedService.id}_vip_${randomHash}@premium-hub.net`,
      password: `VIP_Pass_${Math.floor(1000 + Math.random() * 9000)}!`,
      serviceId: selectedService.id,
      tier: 'ULTRA PREMIUM VIP',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()
    };

    try {
      const aiData = await getVIPInsights(selectedService.name);
      setInsights(aiData);
    } catch (e) {
      console.error("Gemini Insight Error", e);
    }

    setAccount(mockAccount);
    setLoading(false);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg vip-gradient flex items-center justify-center">
              <i className="fa-solid fa-crown text-slate-900 text-sm"></i>
            </div>
            <span className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              STREAMVIP <span className="text-amber-500 italic">HUB</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-400 uppercase">
            <a href="#" className="hover:text-white transition-colors">Dashboard</a>
            <a href="#" className="hover:text-white transition-colors">Network</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <div className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-green-500 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              SERVER: ONLINE
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-4 pt-16 pb-8 text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
          Sua Central de <span className="text-amber-500">Contas VIP</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Gere acessos exclusivos para as melhores plataformas de streaming e IA do mundo. 
          Segurança garantida e monitoramento em tempo real por Gemini AI.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
        {/* Platforms Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <i className="fa-solid fa-layer-group text-amber-500"></i>
              Selecione a Plataforma
            </h2>
            <div className="text-xs text-slate-500">
              {SERVICES.length} serviços disponíveis
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {SERVICES.map(service => (
              <PlatformCard
                key={service.id}
                service={service}
                isSelected={selectedService?.id === service.id}
                onClick={() => {
                  if (loading) return;
                  setSelectedService(service);
                  setAccount(null);
                }}
              />
            ))}
          </div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="p-6 rounded-3xl glass border border-slate-700 shadow-xl overflow-hidden relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"></div>
              
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <i className="fa-solid fa-bolt text-amber-500"></i>
                Painel de Controle
              </h3>

              {!selectedService ? (
                <div className="text-center py-12 px-4 border-2 border-dashed border-slate-800 rounded-2xl">
                  <i className="fa-solid fa-hand-pointer text-slate-700 text-4xl mb-4"></i>
                  <p className="text-slate-500 text-sm italic">
                    Escolha um serviço à esquerda para começar a geração...
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center gap-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-lg"
                      style={{ backgroundColor: selectedService.color }}
                    >
                      <i className={selectedService.icon}></i>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase">Selecionado</div>
                      <div className="font-bold">{selectedService.name}</div>
                    </div>
                  </div>

                  <button
                    onClick={generateAccount}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl vip-gradient text-slate-900 font-black text-lg shadow-xl shadow-amber-500/20 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden relative"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <i className="fa-solid fa-circle-notch animate-spin"></i>
                          PROCESSANDO...
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-gear group-hover:rotate-180 transition-transform duration-1000"></i>
                          GERAR ACESSO VIP
                        </>
                      )}
                    </span>
                    <div className="absolute inset-0 animate-shimmer"></div>
                  </button>

                  <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Recursos Inclusos</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {['Assinatura Vitalícia', 'Multi-dispositivo', 'Garantia Gemini AI', 'Suporte 24/7'].map((f, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                          <i className="fa-solid fa-circle-check text-green-500"></i>
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-400 font-medium leading-tight">
              <i className="fa-solid fa-shield-halved mr-1"></i>
              AVISO: Este dashboard simula o gerenciamento de contas premium de demonstração para fins educacionais e de visualização. 
              O acesso a serviços pagos deve ser feito através de seus canais oficiais.
            </div>
          </div>
        </div>
      </main>

      {/* Generated Content Area */}
      {(loading || account) && (
        <section className="max-w-7xl mx-auto px-4 mt-12 pb-20">
          <div className="border-t border-slate-800 pt-12">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full border-4 border-slate-800"></div>
                  <div className="absolute inset-0 w-24 h-24 rounded-full border-t-4 border-amber-500 animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="fa-solid fa-lock text-2xl text-amber-500 animate-pulse"></i>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-black mb-2 animate-pulse">{loadingStep}</h3>
                  <p className="text-slate-500 text-sm">Criptografia de 256 bits ativada...</p>
                </div>
              </div>
            ) : account && selectedService ? (
              <AccountDisplay 
                account={account} 
                insights={insights} 
                service={selectedService} 
              />
            ) : null}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 py-12 glass">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-4 mb-6">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all">
              <i className="fa-brands fa-discord"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all">
              <i className="fa-brands fa-telegram"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all">
              <i className="fa-brands fa-twitter"></i>
            </a>
          </div>
          <p className="text-slate-500 text-sm">
            &copy; 2024 STREAMVIP HUB. Desenvolvido com Gemini 3 Flash e Tecnologia React de ponta.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
