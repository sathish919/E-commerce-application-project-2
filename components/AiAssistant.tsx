
import React from 'react';
import { Sparkles, Send, X, Bot, Loader2 } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Product } from '../types';

interface AiAssistantProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ products, onAddToCart }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [chat, setChat] = React.useState<{type: 'user'|'bot', content: string, items?: any[]}[]>([]);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat]);

  const handleSend = async () => {
    if (!query.trim() || loading) return;

    const userMsg = query;
    setQuery('');
    setChat(prev => [...prev, { type: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const result = await geminiService.getRecommendations(userMsg, products);
      
      const botItems = result.recommendations.map((rec: any) => {
        const p = products.find(prod => prod.id === rec.productId);
        return p ? { ...p, reasoning: rec.reasoning } : null;
      }).filter(Boolean);

      setChat(prev => [...prev, { 
        type: 'bot', 
        content: result.assistantMessage,
        items: botItems
      }]);
    } catch (err) {
      setChat(prev => [...prev, { type: 'bot', content: "Sorry, I'm having trouble thinking right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center gap-2 group"
        >
          <Sparkles className="group-hover:animate-pulse" />
          <span className="hidden group-hover:block font-medium pr-2">AI Assistant</span>
        </button>
      )}

      {/* Assistant Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col border border-gray-200 animate-slideUp overflow-hidden">
          {/* Header */}
          <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Bot size={24} />
              <div>
                <h3 className="font-bold">Nexus AI</h3>
                <p className="text-[10px] opacity-80">Shopping Expert • Active</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
              <X size={20} />
            </button>
          </div>

          {/* Chat area */}
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50">
            {chat.length === 0 && (
              <div className="text-center py-10 space-y-4">
                <div className="bg-indigo-100 text-indigo-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                  <Bot />
                </div>
                <h4 className="font-semibold text-gray-900">How can I help you today?</h4>
                <p className="text-sm text-gray-500 px-8">"I'm looking for high-quality audio gear for my home office..."</p>
              </div>
            )}

            {chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  msg.type === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-none' 
                  : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
                }`}>
                  <p>{msg.content}</p>
                  
                  {msg.items && msg.items.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {msg.items.map((item, idx) => (
                        <div key={idx} className="bg-indigo-50/50 p-2 rounded-lg border border-indigo-100 flex flex-col gap-2">
                          <div className="flex gap-2">
                            <img src={item.image} className="w-12 h-12 rounded object-cover" />
                            <div>
                              <p className="font-bold text-xs text-gray-900">{item.name}</p>
                              <p className="text-[10px] text-indigo-600 font-bold">${item.price}</p>
                            </div>
                          </div>
                          <p className="text-[10px] text-gray-600 leading-tight italic">"{item.reasoning}"</p>
                          <button 
                            onClick={() => onAddToCart(item)}
                            className="bg-indigo-600 text-white text-[10px] py-1 rounded font-bold uppercase tracking-wider"
                          >
                            Add to Bag
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none p-3 shadow-sm">
                  <Loader2 className="animate-spin text-indigo-600" size={18} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask for recommendations..."
                className="flex-grow bg-gray-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-indigo-500"
              />
              <button 
                onClick={handleSend}
                disabled={loading || !query.trim()}
                className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistant;
