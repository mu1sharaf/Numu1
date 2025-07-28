import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Gamepad2, 
  Trophy, 
  Coins, 
  Target,
  Clock,
  Star,
  Play,
  RotateCcw,
  Heart,
  Sparkles,
  Gift
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";

export default function ChildrenGames() {
  const { user } = useAuth();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [gameLevel, setGameLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Coin Catch Game State
  const [coins, setCoins] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [caughtCoins, setCaughtCoins] = useState(0);
  
  // Savings Challenge Game State
  const [savingsGoal, setSavingsGoal] = useState(100);
  const [currentSavings, setCurrentSavings] = useState(0);
  const [savingsChoices, setSavingsChoices] = useState<Array<{text: string, amount: number}>>([]);

  const games = [
    {
      id: 'coin-catch',
      title: 'اصطياد العملات',
      description: 'اصطد أكبر عدد من العملات الذهبية!',
      icon: '🪙',
      color: 'bg-yellow-500',
      difficulty: 'سهل',
      pointsReward: 50
    },
    {
      id: 'savings-challenge',
      title: 'تحدي الادخار',
      description: 'اختر القرارات الصحيحة لتوفير المال',
      icon: '🏦',
      color: 'bg-green-500', 
      difficulty: 'متوسط',
      pointsReward: 75
    },
    {
      id: 'money-matching',
      title: 'مطابقة العملات',
      description: 'اربط العملات بقيمتها الصحيحة',
      icon: '🧩',
      color: 'bg-purple-500',
      difficulty: 'سهل',
      pointsReward: 40
    },
    {
      id: 'budget-planner',
      title: 'مخطط الميزانية',
      description: 'خطط ميزانيتك الشهرية بذكاء',
      icon: '📊',
      color: 'bg-blue-500',
      difficulty: 'صعب',
      pointsReward: 100
    }
  ];

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      endGame();
    }
    return () => clearTimeout(timer);
  }, [isPlaying, timeLeft]);

  // Coin generation for coin-catch game
  useEffect(() => {
    let coinTimer: NodeJS.Timeout;
    if (selectedGame === 'coin-catch' && isPlaying) {
      coinTimer = setInterval(() => {
        const newCoin = {
          id: Date.now(),
          x: Math.random() * 300,
          y: 0
        };
        setCoins(prev => [...prev, newCoin]);
      }, 1000);
    }
    return () => clearInterval(coinTimer);
  }, [selectedGame, isPlaying]);

  const startGame = (gameId: string) => {
    setSelectedGame(gameId);
    setGameScore(0);
    setCaughtCoins(0);
    setTimeLeft(30);
    setIsPlaying(true);
    
    if (gameId === 'savings-challenge') {
      generateSavingsScenario();
    }
  };

  const endGame = () => {
    setIsPlaying(false);
    // Award points based on performance
    const game = games.find(g => g.id === selectedGame);
    if (game) {
      const earnedPoints = Math.floor((gameScore / 100) * game.pointsReward);
      setGameScore(earnedPoints);
    }
  };

  const resetGame = () => {
    setSelectedGame(null);
    setGameScore(0);
    setCaughtCoins(0);
    setCoins([]);
    setCurrentSavings(0);
    setTimeLeft(30);
    setIsPlaying(false);
  };

  const catchCoin = (coinId: number) => {
    setCoins(prev => prev.filter(coin => coin.id !== coinId));
    setCaughtCoins(prev => prev + 1);
    setGameScore(prev => prev + 10);
  };

  const generateSavingsScenario = () => {
    const scenarios = [
      {
        question: "تريد شراء لعبة بـ50 ريال، ولديك 30 ريال فقط. ما الخيار الأفضل؟",
        choices: [
          { text: "انتظر حتى أوفر 20 ريال إضافية", amount: 20 },
          { text: "اطلب من والديّ المال", amount: -10 },
          { text: "اشتري لعبة أرخص بـ25 ريال", amount: 5 }
        ]
      },
      {
        question: "حصلت على 100 ريال مصروف. كيف ستتصرف؟",
        choices: [
          { text: "أصرف 50 وأوفر 50", amount: 50 },
          { text: "أصرف كل المبلغ على الألعاب", amount: -20 },
          { text: "أوفر 80 وأصرف 20 فقط", amount: 80 }
        ]
      }
    ];
    
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    setSavingsChoices(scenario.choices);
  };

  const handleSavingsChoice = (choice: {text: string, amount: number}) => {
    setCurrentSavings(prev => prev + choice.amount);
    setGameScore(prev => prev + Math.max(0, choice.amount));
    
    setTimeout(() => {
      generateSavingsScenario();
    }, 2000);
  };

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-500 border-0 text-white">
        <CardContent className="p-3">
          <div className="text-center">
            <Gamepad2 className="h-10 w-10 mx-auto mb-2" />
            <h1 className="text-lg font-bold mb-1">ألعاب الادخار المرحة!</h1>
            <p className="text-sm opacity-90">
              تعلم وادخر واربح النقاط
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Game Selection */}
      {!selectedGame && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {games.map((game) => (
            <Card 
              key={game.id}
              className="cursor-pointer hover:scale-105 transition-transform border-2 hover:border-purple-300"
              onClick={() => startGame(game.id)}
            >
              <CardContent className="p-3">
                <div className="text-center space-y-2">
                  <div className={`w-12 h-12 mx-auto ${game.color} rounded-full flex items-center justify-center text-lg`}>
                    {game.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold mb-1">{game.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2 text-sm">
                      {game.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{game.difficulty}</Badge>
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Trophy className="h-4 w-4" />
                      <span className="text-sm">+{game.pointsReward} نقطة</span>
                    </div>
                  </div>
                  <Button size="sm" className="w-full bg-purple-500 hover:bg-purple-600">
                    <Play className="h-3 w-3 ml-1" />
                    ابدأ اللعبة
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Active Game */}
      {selectedGame && (
        <div className="space-y-4">
          {/* Game Header */}
          <Card>
            <CardContent className="p-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="text-lg">
                    {games.find(g => g.id === selectedGame)?.icon}
                  </div>
                  <div>
                    <h3 className="font-bold">
                      {games.find(g => g.id === selectedGame)?.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-red-500" />
                        <span>{timeLeft}s</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{gameScore} نقطة</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={resetGame}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Coin Catch Game */}
          {selectedGame === 'coin-catch' && (
            <Card>
              <CardContent className="p-6">
                <div 
                  className="relative bg-gradient-to-b from-blue-200 to-green-200 dark:from-blue-800 dark:to-green-800 h-64 rounded-lg overflow-hidden cursor-pointer"
                  style={{ width: '100%', position: 'relative' }}
                >
                  <div className="absolute top-4 left-4 text-lg font-bold">
                    🪙 {caughtCoins}
                  </div>
                  
                  {coins.map((coin) => (
                    <div
                      key={coin.id}
                      className="absolute cursor-pointer animate-bounce"
                      style={{
                        left: `${coin.x}px`,
                        top: `${coin.y + 50}px`,
                        animation: `fall 3s linear forwards`
                      }}
                      onClick={() => catchCoin(coin.id)}
                    >
                      <Coins className="h-8 w-8 text-yellow-500" />
                    </div>
                  ))}
                  
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-lg cursor-move">
                      🧺
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm font-semibold">
                    اصطدت {caughtCoins} عملة! استمر في الاصطياد!
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Savings Challenge Game */}
          {selectedGame === 'savings-challenge' && (
            <Card>
              <CardContent className="p-3">
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-base font-bold text-green-600 mb-1">
                      <span className="flex items-center gap-1">وفرت: {currentSavings} <RiyalSymbol size="sm" /></span>
                    </div>
                    <Progress value={(currentSavings / savingsGoal) * 100} className="h-4" />
                    <p className="text-sm text-gray-600 mt-2">
                      <span className="flex items-center gap-1">الهدف: {savingsGoal} <RiyalSymbol size="sm" /></span>
                    </p>
                  </div>
                  
                  {savingsChoices.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-center">اختر القرار الأفضل:</h4>
                      <div className="grid gap-2">
                        {savingsChoices.map((choice, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            onClick={() => handleSavingsChoice(choice)}
                            className="p-4 h-auto text-right border-2 hover:border-green-400"
                          >
                            {choice.text}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Game Complete Modal */}
          {!isPlaying && gameScore > 0 && (
            <Card className="border-4 border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
              <CardContent className="p-6 text-center">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
                <h3 className="text-lg font-bold text-yellow-700 dark:text-yellow-300 mb-1">
                  مبروك! 🎉
                </h3>
                <p className="text-lg mb-4">
                  لقد حصلت على <span className="font-bold text-purple-600">{gameScore} نقطة</span>!
                </p>
                <div className="flex gap-2 justify-center">
                  <Button 
                    onClick={() => startGame(selectedGame)}
                    className="bg-green-500 hover:bg-green-600"
                  >
                    العب مرة أخرى
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={resetGame}
                  >
                    اختر لعبة أخرى
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Fun Facts */}
      <Card className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30">
        <CardContent className="p-6">
          <div className="text-center">
            <Sparkles className="h-8 w-8 mx-auto mb-3 text-purple-500" />
            <h3 className="font-bold text-lg mb-3">هل تعلم؟</h3>
            <div className="space-y-2 text-sm">
              <p>🎯 اللعب يساعد على تعلم إدارة المال بطريقة ممتعة</p>
              <p>💡 كل نقطة تكسبها تعكس تقدمك في التعلم المالي</p>
              <p>🏆 اللعب المنتظم يحسن مهاراتك في اتخاذ القرارات المالية</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// CSS Animation for falling coins
const styles = `
  @keyframes fall {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(200px);
    }
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}