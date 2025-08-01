import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface Message {
  type: 'user' | 'assistant';
  content: string;
}

interface CentralChatAssistantProps {
  isChildMode?: boolean;
}

export default function CentralChatAssistant({ isChildMode = false }: CentralChatAssistantProps) {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState('');

  const chatMutation = useMutation({
    mutationFn: async (data: { message: string; mode: string; context?: any }) => {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return response.json();
    },
    onSuccess: (response: any) => {
      if (response.message) {
        setMessages(prev => [...prev, { type: 'assistant', content: response.message }]);
      }
    },
    onError: (error) => {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        type: 'assistant', 
        content: 'عذراً، حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.' 
      }]);
    }
  });

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const userMessage = message.trim();
    
    // Add user message to chat
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    
    // Send to API
    chatMutation.mutate({
      message: userMessage,
      mode: isChildMode ? 'child' : 'adult',
      context: {}
    });
    
    // Clear input
    setMessage('');
  };

  const buttonStyle = isChildMode 
    ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600" 
    : "bg-gradient-to-r from-[#F5E6D3] to-[#D4AF37] hover:from-[#E5D3B3] hover:to-[#B8941F] text-[#8B4513]";

  return (
    <div className="relative mx-auto w-fit z-50">
      <div 
        className="bg-gradient-to-r from-[#F5E6D3] to-[#D4AF37] hover:from-[#E5D3B3] hover:to-[#B8941F] text-white rounded-full px-6 py-3 cursor-pointer transition-all duration-300 shadow-2xl flex items-center gap-2 hover:scale-105 active:scale-95 sweezy-custom-cursor-hover pt-[12px] pb-[12px] mt-[-26px] mb-[-26px] pl-[14px] pr-[14px]"
        onClick={() => setIsAssistantOpen(!isAssistantOpen)}
      >
        <Bot className="h-5 w-5" />
        <span className="text-sm font-medium">{isChildMode ? 'مساعد 🤖' : 'المساعد المالي'}</span>
      </div>
      {isAssistantOpen && (
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-80 max-w-[90vw] bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
              <Bot className="h-5 w-5 text-purple-500" />
              {isChildMode ? 'مساعدي الذكي 🌟' : 'المساعد المالي'}
            </h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsAssistantOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </Button>
          </div>
          
          <div className="space-y-3 max-h-60 overflow-y-auto mb-3">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 text-sm py-4">
                {isChildMode ? 
                  'مرحباً! اسألني عن أي شيء يخص المال والادخار 😊' : 
                  'مرحباً! كيف يمكنني مساعدتك في أمورك المالية اليوم؟'
                }
              </div>
            )}
            {messages.map((msg, index) => (
              <div 
                key={index}
                className={`p-3 rounded-xl text-sm ${
                  msg.type === 'user' 
                    ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-800 dark:text-purple-200 ml-4' 
                    : 'bg-gradient-to-r from-blue-100 to-green-100 dark:from-blue-900/30 dark:to-green-900/30 text-gray-800 dark:text-gray-200 mr-4'
                }`}
              >
                {msg.content}
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isChildMode ? "اسأل سؤالك هنا... 💭" : "اسأل عن أي مساعدة مالية..."}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200"
              dir="rtl"
            />
            <Button 
              onClick={handleSendMessage}
              size="sm"
              disabled={!message.trim() || chatMutation.isPending}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl"
            >
              {chatMutation.isPending ? '...' : '💌'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}