import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import ChatInterface from './components/ChatInterface';
import PreviewWindow from './components/PreviewWindow';
import HoneycombBackground from './components/HoneycombBackground';
import { User, Message } from './types';
import { generateSiteCode } from './services/geminiService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentHtml, setCurrentHtml] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSendMessage = async (text: string, files: FileList | null) => {
    // 1. Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
      attachments: files ? Array.from(files).map(f => ({
        name: f.name,
        type: f.type,
        data: 'SimulatedBase64' // In real app, read file
      })) : []
    };

    setMessages(prev => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      // 2. Call Gemini API
      const generatedHtml = await generateSiteCode(text, messages, currentHtml);
      
      setCurrentHtml(generatedHtml);

      // 3. Add Model Response
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: "Atualizei o design com base no seu pedido. Confira o preview.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);

    } catch (error) {
      const errorMsg: Message = {
         id: (Date.now() + 1).toString(),
         role: 'model',
         content: "Encontrei um erro ao gerar o site. Por favor, tente novamente.",
         timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!user) {
    return <LoginScreen onLogin={setUser} />;
  }

  return (
    <div className="flex h-screen w-full bg-black text-white font-sans overflow-hidden">
      {/* Background Effect Persistence */}
      <HoneycombBackground />

      {/* Main Layout */}
      <div className="relative z-10 flex w-full h-full pointer-events-auto">
        
        {/* Sidebar / Chat (Left) */}
        <div className="w-[450px] flex-shrink-0 h-full shadow-[20px_0_50px_rgba(0,0,0,0.8)] z-30 border-r border-white/5">
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isGenerating={isGenerating}
            user={user}
          />
        </div>

        {/* Preview Area (Right) */}
        <div className="flex-1 h-full z-10 bg-[#050505]">
          <PreviewWindow htmlCode={currentHtml} />
        </div>

        {/* Floating Branding / Logo Overlay */}
        <div className="absolute bottom-6 right-6 z-50 pointer-events-none opacity-50 mix-blend-difference">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/60">Lumina AI v2.5</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default App;