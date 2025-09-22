import { Card, CardContent } from '@/components/ui/card.jsx'
import { Users, BarChart3, Trophy, MessageSquare, Target, Lightbulb } from 'lucide-react'

const WhyJoin = () => {
  const benefits = [
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: "לתלמידים",
      subtitle: "חוויית למידה פעילה ומותאמת אישית",
      description: "סימולציות סינכרוניות בצ'אט המאפשרות למידה דיפרנציאלית בקבוצות, תוך פיתוח כישורי המאה ה-21.",
      features: ["למידה אינטראקטיבית", "שיתוף פעולה", "פיתוח חשיבה ביקורתית"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-green-600" />,
      title: "למורים", 
      subtitle: "דאשבורד SSM לתכנון התערבות פדגוגית",
      description: "קבלת תמונת מצב כיתתית בזמן אמת, המאפשרת זיהוי צרכים וביצוע התערבות פדגוגית מדויקת.",
      features: ["מדדים בזמן אמת", "המלצות מותאמות", "ניתוח התקדמות"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Trophy className="w-12 h-12 text-orange-600" />,
      title: "להנהלה",
      subtitle: "חדשנות מבוססת תקציב גפ\"ן",
      description: "פיילוט ממומן המאפשר הטמעת פדגוגיה חדשנית, ומיצוב בית הספר כמוביל בתחום הלמידה המותאמת אישית.",
      features: ["פיילוט ללא עלות", "מיצוב חדשני", "תמיכה מלאה"],
      color: "from-orange-500 to-red-500"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            הזדמנות לחדשנות פדגוגית מבוססת נתונים
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            הצטרפו לפיילוט החדשני שמשנה את פני החינוך בישראל
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${benefit.color}`}></div>
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 p-4 bg-gray-100 rounded-full group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <h4 className="text-lg font-semibold text-gray-700 mb-4">
                    {benefit.subtitle}
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {benefit.description}
                  </p>
                  <div className="space-y-2">
                    {benefit.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-center space-x-2">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${benefit.color}`}></div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Visual Mockup Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
            כך זה נראה בפועל
          </h3>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Chat Mockup */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-800 flex items-center">
                <MessageSquare className="w-6 h-6 text-blue-600 mr-2" />
                צ'אט קבוצתי - סימולציה פעילה
              </h4>
              <div className="bg-gray-100 rounded-xl p-6 space-y-3">
                <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs">
                  "אני חושב שהפתרון הוא..."
                </div>
                <div className="bg-green-500 text-white p-3 rounded-lg max-w-xs mr-auto">
                  "מעניין! אבל מה לגבי..."
                </div>
                <div className="bg-orange-500 text-white p-3 rounded-lg max-w-xs">
                  "בואו ננסה גישה אחרת"
                </div>
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-800 flex items-center">
                <Target className="w-6 h-6 text-green-600 mr-2" />
                דאשבורד המורה - תובנות בזמן אמת
              </h4>
              <div className="bg-gray-100 rounded-xl p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">85%</div>
                    <div className="text-sm text-gray-600">השתתפות פעילה</div>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">92%</div>
                    <div className="text-sm text-gray-600">הבנת החומר</div>
                  </div>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg">
                  <div className="flex items-center">
                    <Lightbulb className="w-5 h-5 text-orange-600 mr-2" />
                    <span className="text-sm text-gray-700">המלצה: התמקדו בתלמיד ב'</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyJoin
