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
  Gift,
  TrendingUp,
  TrendingDown,
  Minus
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
  
  // Investment Game State
  const [gamePhase, setGamePhase] = useState<'intro' | 'learning' | 'investing' | 'results'>('intro');
  const [playerMoney, setPlayerMoney] = useState(100);
  const [portfolio, setPortfolio] = useState<Array<{id: string, name: string, shares: number, buyPrice: number, currentPrice: number, icon: string}>>([]);
  const [availableStocks, setAvailableStocks] = useState<Array<{id: string, name: string, price: number, trend: 'up' | 'down' | 'stable', icon: string, risk: 'low' | 'medium' | 'high', description: string}>>([]);
  const [gameRound, setGameRound] = useState(1);
  const [maxRounds] = useState(5);
  const [investmentTip, setInvestmentTip] = useState<string>('');
  const [showTip, setShowTip] = useState(false);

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
      id: 'investment-game',
      title: 'لعبة الاستثمار',
      description: 'تعلم الاستثمار من خلال لعبة ممتعة وآمنة!',
      icon: '📈',
      color: 'bg-emerald-500',
      difficulty: 'متوسط',
      pointsReward: 120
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
    } else if (gameId === 'investment-game') {
      initializeInvestmentGame();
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
    
    // Reset investment game state
    setGamePhase('intro');
    setPlayerMoney(100);
    setPortfolio([]);
    setAvailableStocks([]);
    setGameRound(1);
    setInvestmentTip('');
    setShowTip(false);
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

  // Investment Game Functions
  const initializeInvestmentGame = () => {
    setGamePhase('intro');
    setPlayerMoney(100);
    setPortfolio([]);
    setGameRound(1);
    setGameScore(0);
    
    // Initialize child-friendly stocks
    const stocks = [
      {
        id: 'sweets',
        name: 'شركة الحلويات السعيدة',
        price: 10,
        trend: 'up' as const,
        icon: '🍭',
        risk: 'low' as const,
        description: 'شركة تصنع الحلوى اللذيذة للأطفال'
      },
      {
        id: 'toys',
        name: 'مصنع الألعاب الممتعة',
        price: 15,
        trend: 'stable' as const,
        icon: '🧸',
        risk: 'low' as const,
        description: 'شركة تصنع ألعاب آمنة ومسلية'
      },
      {
        id: 'books',
        name: 'دار الكتب التعليمية',
        price: 8,
        trend: 'up' as const,
        icon: '📚',
        risk: 'low' as const,
        description: 'تنشر كتب تعليمية مفيدة'
      },
      {
        id: 'games',
        name: 'استوديو الألعاب الرقمية',
        price: 20,
        trend: 'down' as const,
        icon: '🎮',
        risk: 'medium' as const,
        description: 'يطور ألعاب فيديو تعليمية'
      },
      {
        id: 'sports',
        name: 'أكاديمية الرياضة',
        price: 12,
        trend: 'stable' as const,
        icon: '⚽',
        risk: 'low' as const,
        description: 'تدريب الأطفال على الرياضة'
      }
    ];
    
    setAvailableStocks(stocks);
  };

  const nextRound = () => {
    if (gameRound < maxRounds) {
      setGameRound(prev => prev + 1);
      // Simulate market changes
      updateStockPrices();
      showRandomTip();
    } else {
      endInvestmentGame();
    }
  };

  const updateStockPrices = () => {
    setAvailableStocks(prev => prev.map(stock => {
      const change = Math.random() * 0.3 - 0.15; // -15% to +15%
      const newPrice = Math.max(5, Math.round(stock.price * (1 + change)));
      
      let newTrend: 'up' | 'down' | 'stable' = 'stable';
      if (change > 0.05) newTrend = 'up';
      else if (change < -0.05) newTrend = 'down';
      
      return { ...stock, price: newPrice, trend: newTrend };
    }));

    // Update portfolio current prices
    setPortfolio(prev => prev.map(holding => {
      const stock = availableStocks.find(s => s.id === holding.id);
      return stock ? { ...holding, currentPrice: stock.price } : holding;
    }));
  };

  const buyStock = (stockId: string, shares: number) => {
    const stock = availableStocks.find(s => s.id === stockId);
    if (!stock || shares <= 0) return;
    
    const totalCost = stock.price * shares;
    if (totalCost > playerMoney) {
      setInvestmentTip('لا يكفي المال لشراء هذا العدد من الأسهم!');
      setShowTip(true);
      return;
    }
    
    setPlayerMoney(prev => prev - totalCost);
    
    const existingHolding = portfolio.find(p => p.id === stockId);
    if (existingHolding) {
      setPortfolio(prev => prev.map(p => 
        p.id === stockId 
          ? { ...p, shares: p.shares + shares, buyPrice: ((p.buyPrice * p.shares) + (stock.price * shares)) / (p.shares + shares) }
          : p
      ));
    } else {
      setPortfolio(prev => [...prev, {
        id: stockId,
        name: stock.name,
        shares,
        buyPrice: stock.price,
        currentPrice: stock.price,
        icon: stock.icon
      }]);
    }
    
    setGameScore(prev => prev + shares * 5); // Reward for investing
  };

  const sellStock = (stockId: string, shares: number) => {
    const holding = portfolio.find(p => p.id === stockId);
    if (!holding || shares <= 0 || shares > holding.shares) return;
    
    const stock = availableStocks.find(s => s.id === stockId);
    if (!stock) return;
    
    const totalValue = stock.price * shares;
    setPlayerMoney(prev => prev + totalValue);
    
    if (shares === holding.shares) {
      setPortfolio(prev => prev.filter(p => p.id !== stockId));
    } else {
      setPortfolio(prev => prev.map(p => 
        p.id === stockId 
          ? { ...p, shares: p.shares - shares }
          : p
      ));
    }
    
    const profit = (stock.price - holding.buyPrice) * shares;
    if (profit > 0) {
      setGameScore(prev => prev + Math.round(profit));
    }
  };

  const endInvestmentGame = () => {
    setGamePhase('results');
    setIsPlaying(false);
    
    const totalValue = playerMoney + portfolio.reduce((sum, holding) => {
      const stock = availableStocks.find(s => s.id === holding.id);
      return sum + (stock ? stock.price * holding.shares : 0);
    }, 0);
    
    const finalScore = Math.round(totalValue + gameScore);
    setGameScore(finalScore);
  };

  const showRandomTip = () => {
    const tips = [
      'الاستثمار طويل المدى أكثر أماناً من المضاربة السريعة!',
      'لا تضع كل أموالك في شركة واحدة، وزع استثماراتك!',
      'الشركات المستقرة أقل مخاطرة من الشركات الجديدة!',
      'راقب أداء استثماراتك بانتظام ولكن لا تتسرع في البيع!',
      'تعلم عن الشركة قبل الاستثمار فيها!'
    ];
    
    setInvestmentTip(tips[Math.floor(Math.random() * tips.length)]);
    setShowTip(true);
    
    setTimeout(() => setShowTip(false), 4000);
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

          {/* Investment Game */}
          {selectedGame === 'investment-game' && (
            <div className="space-y-4">
              {/* Game Phase: Intro */}
              {gamePhase === 'intro' && (
                <Card className="border-4 border-emerald-400 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">📈</div>
                    <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-300 mb-3">
                      مرحباً بك في لعبة الاستثمار!
                    </h3>
                    <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300 mb-4">
                      <p>🎯 ستبدأ بـ100 ريال لتتعلم الاستثمار</p>
                      <p>🏢 اختر الشركات التي تريد الاستثمار فيها</p>
                      <p>📊 راقب أسعار الأسهم واتخذ قرارات ذكية</p>
                      <p>💰 الهدف هو زيادة أموالك بنهاية اللعبة</p>
                    </div>
                    <Button 
                      onClick={() => setGamePhase('investing')}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-2"
                    >
                      ابدأ الاستثمار! 🚀
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Game Phase: Investing */}
              {gamePhase === 'investing' && (
                <>
                  {/* Player Stats */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">أموالك</p>
                          <div className="flex items-center justify-center gap-1 font-bold text-green-600">
                            {playerMoney} <RiyalSymbol size="sm" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">الجولة</p>
                          <p className="font-bold text-blue-600">{gameRound}/{maxRounds}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">النقاط</p>
                          <p className="font-bold text-purple-600">{gameScore}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Investment Tip */}
                  {showTip && (
                    <Card className="border-2 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="text-xl">💡</div>
                          <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                            {investmentTip}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Available Stocks */}
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <div className="text-lg">🏪</div>
                        الشركات المتاحة للاستثمار
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-3">
                      <div className="grid gap-3">
                        {availableStocks.map((stock) => (
                          <div
                            key={stock.id}
                            className="border-2 rounded-lg p-3 hover:border-emerald-300 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className="text-2xl">{stock.icon}</div>
                                <div>
                                  <h4 className="font-semibold text-sm">{stock.name}</h4>
                                  <p className="text-xs text-gray-600 dark:text-gray-400">
                                    {stock.description}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center gap-1 font-bold">
                                  {stock.price} <RiyalSymbol size="sm" />
                                  {stock.trend === 'up' && <span className="text-green-500">↗️</span>}
                                  {stock.trend === 'down' && <span className="text-red-500">↘️</span>}
                                  {stock.trend === 'stable' && <span className="text-gray-500">➡️</span>}
                                </div>
                                <Badge 
                                  variant={stock.risk === 'low' ? 'default' : stock.risk === 'medium' ? 'secondary' : 'destructive'}
                                  className="text-xs"
                                >
                                  {stock.risk === 'low' ? 'مخاطرة قليلة' : stock.risk === 'medium' ? 'مخاطرة متوسطة' : 'مخاطرة عالية'}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                onClick={() => buyStock(stock.id, 1)}
                                disabled={playerMoney < stock.price}
                                className="bg-green-500 hover:bg-green-600 text-xs"
                              >
                                اشتري سهم واحد
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => buyStock(stock.id, Math.floor(playerMoney / stock.price / 2))}
                                disabled={playerMoney < stock.price * 2}
                                className="text-xs"
                              >
                                اشتري عدة أسهم
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Portfolio */}
                  {portfolio.length > 0 && (
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                          <div className="text-lg">💼</div>
                          محفظة استثماراتك
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-3">
                        <div className="grid gap-3">
                          {portfolio.map((holding) => {
                            const stock = availableStocks.find(s => s.id === holding.id);
                            const profit = stock ? (stock.price - holding.buyPrice) * holding.shares : 0;
                            const profitPercent = holding.buyPrice ? ((stock?.price || 0) - holding.buyPrice) / holding.buyPrice * 100 : 0;
                            
                            return (
                              <div
                                key={holding.id}
                                className="border-2 rounded-lg p-3 bg-gray-50 dark:bg-gray-800"
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <div className="text-lg">{holding.icon}</div>
                                    <div>
                                      <h4 className="font-semibold text-sm">{holding.name}</h4>
                                      <p className="text-xs text-gray-600 dark:text-gray-400">
                                        {holding.shares} سهم • اشتريت بـ{holding.buyPrice} ريال
                                      </p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div className="flex items-center gap-1 font-bold">
                                      {stock?.price || 0} <RiyalSymbol size="sm" />
                                    </div>
                                    <div className={`text-xs font-medium ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                      {profit >= 0 ? '+' : ''}{profit.toFixed(1)} ({profitPercent.toFixed(1)}%)
                                    </div>
                                  </div>
                                </div>
                                <div className="flex gap-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => sellStock(holding.id, 1)}
                                    disabled={holding.shares < 1}
                                    className="bg-red-50 hover:bg-red-100 text-red-600 border-red-200 text-xs"
                                  >
                                    بيع سهم واحد
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => sellStock(holding.id, holding.shares)}
                                    className="bg-red-50 hover:bg-red-100 text-red-600 border-red-200 text-xs"
                                  >
                                    بيع كل الأسهم
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Next Round Button */}
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Button 
                        onClick={nextRound}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6"
                      >
                        {gameRound < maxRounds ? `الجولة التالية (${gameRound + 1}/${maxRounds})` : 'إنهاء اللعبة'}
                      </Button>
                    </CardContent>
                  </Card>
                </>
              )}

              {/* Game Phase: Results */}
              {gamePhase === 'results' && (
                <Card className="border-4 border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
                  <CardContent className="p-6 text-center">
                    <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
                    <h3 className="text-xl font-bold text-yellow-700 dark:text-yellow-300 mb-3">
                      انتهت اللعبة! 🎉
                    </h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                          <p className="text-gray-600 dark:text-gray-400">أموالك النقدية</p>
                          <div className="flex items-center justify-center gap-1 font-bold text-green-600">
                            {playerMoney} <RiyalSymbol size="sm" />
                          </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg">
                          <p className="text-gray-600 dark:text-gray-400">قيمة الاستثمارات</p>
                          <div className="flex items-center justify-center gap-1 font-bold text-blue-600">
                            {portfolio.reduce((sum, holding) => {
                              const stock = availableStocks.find(s => s.id === holding.id);
                              return sum + (stock ? stock.price * holding.shares : 0);
                            }, 0)} <RiyalSymbol size="sm" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-lg">
                        <p className="text-emerald-800 dark:text-emerald-200 font-bold text-lg">
                          إجمالي النقاط: {gameScore} نقطة! 🌟
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-center">
                      <Button 
                        onClick={() => initializeInvestmentGame()}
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