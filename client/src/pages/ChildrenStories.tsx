import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Play, 
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Heart,
  Star,
  Trophy,
  Clock,
  Sparkles,
  Gift
} from "lucide-react";
import RiyalSymbol from "@/components/RiyalSymbol";
import ChildrenTopBar from "@/components/ChildrenTopBar";

export default function ChildrenStories() {
  const [selectedStory, setSelectedStory] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);

  const stories = [
    {
      id: 'sara-piggy-bank',
      title: 'سارة والحصالة السحرية',
      description: 'قصة سارة الصغيرة التي اكتشفت سر الادخار',
      icon: '🏦',
      color: 'bg-pink-500',
      duration: '5 دقائق',
      ageRange: '6-10 سنوات',
      lesson: 'أهمية الادخار',
      pages: [
        {
          text: "في قرية صغيرة جميلة، كانت تعيش فتاة صغيرة اسمها سارة. كانت سارة تحب اللعب والمرح، ولكنها لم تكن تعرف شيئاً عن الادخار.",
          image: "👧🏠"
        },
        {
          text: "في يوم من الأيام، أهدتها جدتها حصالة صغيرة جميلة على شكل خنزير وردي. قالت لها: 'هذه حصالة سحرية يا سارة!'",
          image: "👵🐷💫"
        },
        {
          text: "كانت سارة متشككة، كيف يمكن للحصالة أن تكون سحرية؟ لكن جدتها أخبرتها: 'كلما وضعت نقوداً فيها، ستنمو أحلامك!'",
          image: "🤔💭✨"
        },
        {
          text: "بدأت سارة بوضع القطع النقدية التي تحصل عليها من والديها في الحصالة. في البداية، كانت تسمع صوت القطع وهي تتساقط بداخلها.",
          image: "🪙🐷🔊"
        },
        {
          text: "بعد أسبوع، لاحظت سارة شيئاً مدهشاً! عندما هزت الحصالة، كان الصوت أقوى. كان لديها نقود أكثر!",
          image: "😲🔊💰"
        },
        {
          text: "استمرت سارة في الادخار يومياً. حتى لو كانت تريد شراء حلوى، كانت تضع نصف نقودها في الحصالة.",
          image: "🍭➡️🐷"
        },
        {
          text: "بعد شهر، كسرت سارة الحصالة وفوجئت! كان لديها ما يكفي لشراء الدراجة التي كانت تحلم بها!",
          image: "🔨🐷🚲😍"
        },
        {
          text: "فهمت سارة أن السحر الحقيقي لم يكن في الحصالة، بل في صبرها وقرارها بالادخار كل يوم. كانت هذه بداية حياة مليئة بالأحلام المحققة!",
          image: "🌟💪🎯"
        }
      ]
    },
    {
      id: 'ahmed-smart-spending',
      title: 'أحمد والإنفاق الذكي',
      description: 'تعلم مع أحمد كيف تنفق بحكمة وتميز بين الحاجات والرغبات',
      icon: '🧠',
      color: 'bg-blue-500',
      duration: '4 دقائق',
      ageRange: '8-12 سنة',
      lesson: 'الإنفاق الذكي',
      pages: [
        {
          text: "كان أحمد طفلاً ذكياً يحب الألعاب والحلوى. لكن مشكلته الوحيدة أنه كان ينفق كل نقوده بسرعة!",
          image: "👦🎮🍬💸"
        },
        {
          text: "في أحد الأيام، ذهب أحمد للتسوق مع والده. رأى الكثير من الأشياء الجميلة وأراد شراء كل شيء!",
          image: "🏪👦👨‍🦱🛒"
        },
        {
          text: "قال له والده: 'أحمد، دعني أعلمك سر الإنفاق الذكي. هناك فرق بين ما نحتاجه وما نريده.'",
          image: "👨‍🏫💡🤔"
        },
        {
          text: "شرح له والده: 'الحاجات هي الأشياء المهمة مثل الطعام والملابس والكتب. الرغبات هي أشياء جميلة لكنها ليست ضرورية.'",
          image: "🍞👕📚 ❤️ 🎮🍭🧸"
        },
        {
          text: "تعلم أحمد أن يسأل نفسه قبل كل شراء: 'هل أحتاج هذا فعلاً؟ أم أنني أريده فقط؟'",
          image: "🤔❓💭"
        },
        {
          text: "عندما رأى لعبة جميلة، فكر أحمد: 'لدي ألعاب كثيرة في البيت. لا أحتاج هذه الآن.' وقرر عدم شرائها.",
          image: "🎯🏠🚫🛒"
        },
        {
          text: "بدلاً من ذلك، اشترى أحمد كتاب قصص جديد يحتاجه للمدرسة وحفظ باقي النقود.",
          image: "📖💰✅"
        },
        {
          text: "أصبح أحمد خبيراً في الإنفاق الذكي. كان يشتري ما يحتاجه أولاً، ثم يوفر المال لشراء ما يريده لاحقاً!",
          image: "🧠💪🏆"
        }
      ]
    },
    {
      id: 'noor-goal-setter',
      title: 'نور ووضع الأهداف',
      description: 'اكتشف مع نور كيف تضع أهدافاً واقعية وتحققها',
      icon: '🎯',
      color: 'bg-green-500',
      duration: '6 دقائق',
      ageRange: '9-13 سنة',
      lesson: 'تحديد الأهداف',
      pages: [
        {
          text: "نور فتاة طموحة تحب الرسم والألوان. كانت تحلم بأن تصبح فنانة مشهورة يوماً ما.",
          image: "👩‍🎨🎨✨"
        },
        {
          text: "رأت نور في المكتبة مجموعة ألوان احترافية جميلة جداً، لكن ثمنها كان 200 ريال - مبلغ كبير جداً!",
          image: "🎨💰📚😮"
        },
        {
          text: "عادت نور للبيت حزينة. لكن والدتها قالت لها: 'يمكنك تحقيق أي هدف إذا خططت له بذكاء!'",
          image: "😢➡️💡🤗"
        },
        {
          text: "علمتها والدتها كيف تضع خطة: 'أولاً، اكتبي هدفك بوضوح. ثانياً، قسمي المبلغ على عدد الأسابيع.'",
          image: "📝✏️📊"
        },
        {
          text: "خططت نور: '200 ريال ÷ 10 أسابيع = 20 ريال كل أسبوع. يمكنني توفير هذا المبلغ!'",
          image: "➗📅💰✅"
        },
        {
          text: "كل أسبوع، كانت نور توفر 20 ريالاً. أحياناً كان صعباً، لكنها تذكرت هدفها وثابرت.",
          image: "💪📆🐷"
        },
        {
          text: "بعد 10 أسابيع، فتحت نور حصالتها. كان لديها 200 ريال بالضبط! اشترت ألوانها وبدأت بتحقيق حلمها.",
          image: "🎉💰🎨😍"
        },
        {
          text: "تعلمت نور أن أي حلم مهما كان كبيراً يمكن تحقيقه بالتخطيط والصبر والعمل المستمر.",
          image: "🌟🎯💫"
        }
      ]
    }
  ];

  const getCurrentStory = () => {
    return stories.find(s => s.id === selectedStory);
  };

  const nextPage = () => {
    const story = getCurrentStory();
    if (story && currentPage < story.pages.length - 1) {
      setCurrentPage(currentPage + 1);
      setReadingProgress(((currentPage + 1) / story.pages.length) * 100);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      const story = getCurrentStory();
      if (story) {
        setReadingProgress((currentPage / story.pages.length) * 100);
      }
    }
  };

  const closeStory = () => {
    setSelectedStory(null);
    setCurrentPage(0);
    setReadingProgress(0);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 dark:from-pink-900 dark:via-purple-900 dark:to-indigo-900 transition-all duration-1000 ease-in-out">
      <ChildrenTopBar />
      
      <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 border-0 text-white">
        <CardContent className="p-6">
          <div className="text-center">
            <BookOpen className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">قصص الادخار الطريفة</h1>
            <p className="text-lg opacity-90">
              تعلم مع أصدقائك كيف تدخر وتخطط للمستقبل
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stories List */}
      {!selectedStory && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-center">اختر قصتك المفضلة</h2>
          {stories.map((story) => (
            <Card 
              key={story.id}
              className="cursor-pointer hover:scale-102 transition-transform border-2 hover:border-purple-300"
              onClick={() => setSelectedStory(story.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  {/* Story Icon */}
                  <div className={`w-16 h-16 ${story.color} rounded-full flex items-center justify-center text-3xl text-white`}>
                    {story.icon}
                  </div>

                  {/* Story Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{story.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                      {story.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {story.duration}
                      </Badge>
                      <Badge variant="outline">
                        {story.ageRange}
                      </Badge>
                      <div className="flex items-center gap-1 text-purple-600">
                        <Star className="h-4 w-4" />
                        <span>{story.lesson}</span>
                      </div>
                    </div>
                  </div>

                  {/* Play Button */}
                  <Button className="bg-green-500 hover:bg-green-600">
                    <Play className="h-4 w-4 ml-2" />
                    اقرأ القصة
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Story Reader */}
      {selectedStory && (() => {
        const story = getCurrentStory();
        if (!story) return null;

        return (
          <div className="space-y-4">
            {/* Story Header */}
            <Card className="border-2 border-purple-300">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${story.color} rounded-full flex items-center justify-center text-xl text-white`}>
                      {story.icon}
                    </div>
                    <div>
                      <h3 className="font-bold">{story.title}</h3>
                      <div className="flex items-center gap-2 text-sm">
                        <span>صفحة {currentPage + 1} من {story.pages.length}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={closeStory}>
                    إغلاق
                  </Button>
                </div>
                <Progress value={readingProgress} className="mt-3 h-2" />
              </CardContent>
            </Card>

            {/* Story Page */}
            <Card className="min-h-[400px]">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  {/* Story Image */}
                  <div className="text-6xl mb-4">
                    {story.pages[currentPage].image}
                  </div>

                  {/* Story Text */}
                  <div className="text-lg leading-relaxed max-w-2xl mx-auto">
                    {story.pages[currentPage].text}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Story Controls */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline"
                    onClick={prevPage}
                    disabled={currentPage === 0}
                    className="flex items-center gap-2"
                  >
                    <SkipBack className="h-4 w-4" />
                    السابق
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="text-purple-600"
                    >
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </Button>
                    <Button variant="ghost" className="text-purple-600">
                      <Volume2 className="h-5 w-5" />
                    </Button>
                  </div>

                  <Button 
                    onClick={nextPage}
                    disabled={currentPage === story.pages.length - 1}
                    className="bg-purple-500 hover:bg-purple-600 flex items-center gap-2"
                  >
                    التالي
                    <SkipForward className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Story Complete */}
            {currentPage === story.pages.length - 1 && (
              <Card className="border-4 border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
                <CardContent className="p-6 text-center">
                  <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
                  <h3 className="text-2xl font-bold text-yellow-700 dark:text-yellow-300 mb-2">
                    أحسنت! 🎉
                  </h3>
                  <p className="text-lg mb-4">
                    لقد أنهيت قصة "{story.title}" وتعلمت عن {story.lesson}
                  </p>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="font-semibold">حصلت على 25 نقطة!</span>
                  </div>
                  <div className="flex gap-2 justify-center">
                    <Button 
                      onClick={closeStory}
                      className="bg-purple-500 hover:bg-purple-600"
                    >
                      اقرأ قصة أخرى
                    </Button>
                    <Button 
                      onClick={() => {
                        setCurrentPage(0);
                        setReadingProgress(0);
                      }}
                      variant="outline"
                    >
                      اقرأ مرة أخرى
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );
      })()}

      {/* Reading Tips */}
      {!selectedStory && (
        <Card className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30">
          <CardContent className="p-6">
            <div className="text-center">
              <Heart className="h-8 w-8 mx-auto mb-3 text-pink-500" />
              <h3 className="font-bold text-lg mb-3">نصائح للقراءة الممتعة</h3>
              <div className="space-y-2 text-sm">
                <p>📖 اقرأ كل قصة بهدوء واستمتع بالأحداث</p>
                <p>🤔 فكر في الدروس المفيدة في كل قصة</p>
                <p>👨‍👩‍👧‍👦 اطلب من والديك مساعدتك في فهم القصة</p>
                <p>✨ طبق ما تعلمته في حياتك اليومية</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      </div>
    </div>
  );
}