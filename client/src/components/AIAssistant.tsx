import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Bot, 
  MessageCircle, 
  Send, 
  Shield, 
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  Target,
  Sparkles,
  X,
  Minimize2,
  Maximize2
} from "lucide-react";

interface AIMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  category?: 'recommendation' | 'warning' | 'general' | 'suspicious';
}

interface AIAssistantProps {
  mode?: 'adult' | 'child';
  isOpen: boolean;
  onToggle: () => void;
}

export default function AIAssistant({ mode = 'adult', isOpen, onToggle }: AIAssistantProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isMinimized, setIsMinimized] = useState(false);

  // Fetch AI insights and warnings
  const { data: aiInsights = [] } = useQuery({
    queryKey: ["/api/ai-insights"],
    enabled: !!user,
  });

  // Check for suspicious activities
  const { data: suspiciousActivities = [] } = useQuery({
    queryKey: ["/api/ai-suspicious"],
    enabled: !!user,
    refetchInterval: 30000, // Check every 30 seconds
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      return apiRequest(`/api/ai-chat`, {
        method: 'POST',
        body: JSON.stringify({ 
          message, 
          mode,
          context: mode === 'child' ? 'children_safe' : 'full_features'
        })
      });
    },
    onSuccess: (response) => {
      const assistantMessage: AIMessage = {
        id: Date.now().toString() + '_assistant',
        type: 'assistant',
        content: response.message,
        timestamp: new Date(),
        category: response.category || 'general'
      };
      setMessages(prev => [...prev, assistantMessage]);
    },
  });

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = mode === 'child' ? 
        "مرحباً! أنا مساعدك الذكي الآمن 🤖 يمكنني مساعدتك في تعلم الادخار وإدارة نقودك بطريقة ممتعة وآمنة!" :
        "مرحباً! أنا مساعدك المالي الذكي. يمكنني مساعدتك في إدارة أموالك، تقديم توصيات مالية، وتنبيهك من الأنشطة المشبوهة.";
      
      setMessages([{
        id: 'welcome',
        type: 'assistant',
        content: welcomeMessage,
        timestamp: new Date(),
        category: 'general'
      }]);
    }
  }, [isOpen, mode, messages.length]);

  // Check for new suspicious activities
  useEffect(() => {
    if (suspiciousActivities.length > 0) {
      const latestActivity = suspiciousActivities[0];
      const warningMessage: AIMessage = {
        id: 'suspicious_' + Date.now(),
        type: 'assistant',
        content: mode === 'child' ? 
          "تنبيه أمان: لاحظت نشاطاً غير معتاد في حسابك. يرجى إخبار والديك فوراً! 🛡️" :
          `تحذير أمني: تم رصد نشاط مشبوه - ${latestActivity.description}. يرجى مراجعة حسابك فوراً.`,
        timestamp: new Date(),
        category: 'warning'
      };
      
      setMessages(prev => {
        const existingWarning = prev.find(m => m.id.startsWith('suspicious_'));
        if (existingWarning) return prev;
        return [...prev, warningMessage];
      });
    }
  }, [suspiciousActivities, mode]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString() + '_user',
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    sendMessageMutation.mutate(inputMessage);
    setInputMessage("");
  };

  const getMessageIcon = (category?: string) => {
    switch (category) {
      case 'recommendation':
        return <Lightbulb className="h-4 w-4 text-yellow-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'suspicious':
        return <Shield className="h-4 w-4 text-red-600" />;
      default:
        return <Bot className="h-4 w-4 text-blue-500" />;
    }
  };

  const getQuickSuggestions = () => {
    if (mode === 'child') {
      return [
        "كيف أوفر نقودي؟",
        "ما هي أفضل طريقة للادخار؟",
        "أريد شراء لعبة، ما رأيك؟",
        "علمني عن النقود"
      ];
    } else {
      return [
        "ما هي توصياتك المالية لي؟",
        "كيف يمكنني تحسين إنفاقي؟",
        "هل هناك أي تحذيرات أمنية؟",
        "حلل إنفاقي الأخير"
      ];
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-50 ${
          mode === 'child' ? 
            'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600' :
            'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'
        }`}
      >
        <Bot className="h-6 w-6 text-white" />
      </Button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 w-96 h-[500px] z-50 ${isMinimized ? 'h-16' : ''}`}>
      <Card className={`h-full border-2 shadow-xl ${
        mode === 'child' ? 'border-pink-300 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20' : 'border-blue-300'
      }`}>
        {/* Header */}
        <CardHeader className={`p-4 border-b ${
          mode === 'child' ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white' : 'bg-gradient-to-r from-blue-400 to-purple-400 text-white'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <CardTitle className="text-sm">
                {mode === 'child' ? 'مساعدي الذكي الآمن' : 'المساعد المالي الذكي'}
              </CardTitle>
              {mode === 'child' && <Shield className="h-4 w-4" />}
            </div>
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={onToggle}
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <>
            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-3 h-80">
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-2 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {message.type === 'assistant' && (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      mode === 'child' ? 'bg-pink-100 dark:bg-pink-900/50' : 'bg-blue-100 dark:bg-blue-900/50'
                    }`}>
                      {getMessageIcon(message.category)}
                    </div>
                  )}
                  <div className={`max-w-xs p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white'
                      : message.category === 'warning'
                        ? 'bg-red-100 dark:bg-red-900/30 border border-red-300'
                        : mode === 'child'
                          ? 'bg-pink-100 dark:bg-pink-900/30 border border-pink-300'
                          : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    {message.category && message.category !== 'general' && (
                      <Badge 
                        variant="outline" 
                        className={`mt-2 text-xs ${
                          message.category === 'warning' ? 'border-red-400 text-red-700' :
                          message.category === 'recommendation' ? 'border-yellow-400 text-yellow-700' :
                          'border-blue-400 text-blue-700'
                        }`}
                      >
                        {message.category === 'warning' ? 'تحذير' :
                         message.category === 'recommendation' ? 'توصية' :
                         message.category === 'suspicious' ? 'نشاط مشبوه' : 'عام'}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
              {sendMessageMutation.isPending && (
                <div className="flex gap-2 justify-start">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    mode === 'child' ? 'bg-pink-100 dark:bg-pink-900/50' : 'bg-blue-100 dark:bg-blue-900/50'
                  }`}>
                    <Bot className="h-4 w-4 text-blue-500 animate-pulse" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>

            {/* Quick Suggestions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2">
                <div className="grid grid-cols-1 gap-1">
                  {getQuickSuggestions().map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setInputMessage(suggestion);
                        handleSendMessage();
                      }}
                      className="text-xs h-8 justify-start text-right"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={mode === 'child' ? "اسألني أي شيء عن النقود..." : "اسأل عن أموالك..."}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="text-right"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || sendMessageMutation.isPending}
                  className={mode === 'child' ? 'bg-pink-500 hover:bg-pink-600' : 'bg-blue-500 hover:bg-blue-600'}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}