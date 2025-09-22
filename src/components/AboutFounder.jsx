import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Building2, 
  GraduationCap, 
  Lightbulb, 
  TrendingUp, 
  Users, 
  Heart,
  ArrowRight,
  Target,
  Zap,
  BookOpen,
  Brain,
  ExternalLink
} from 'lucide-react'

const AboutFounder = () => {
  const journey = [
    {
      phase: "עולם העסקים",
      icon: <Building2 className="w-8 h-8 text-blue-600" />,
      title: "מנהל לקוחות ותיק",
      description: "שנים של ניסיון בניהול הצלחת לקוחות (CSM) בחברות טכנולוגיה מובילות",
      insights: [
        "מעקב מתמיד אחר הצלחת הלקוח",
        "זיהוי מוקדם של סיכונים ובעיות", 
        "התערבות מותאמת אישית",
        "מדידת שביעות רצון וביצועים"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      phase: "הזיהוי",
      icon: <Lightbulb className="w-8 h-8 text-orange-600" />,
      title: "הפער הקריטי",
      description: "התובנה המרכזית: למה לקוחות מקבלים ניהול הצלחה צמוד, ותלמידים לא?",
      insights: [
        "תלמידים הם 'לקוחות' של מערכת החינוך",
        "הם זקוקים לאותו רמת מעקב ותמיכה",
        "הטכנולוגיה מאפשרת יישום בקנה מידה",
        "הפוטנציאל להשפעה חברתית עצומה"
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      phase: "החזון",
      icon: <GraduationCap className="w-8 h-8 text-green-600" />,
      title: "Student Success Management",
      description: "יצירת מודל SSM - העברת מתודולוגיות CSM מוכחות לעולם החינוך",
      insights: [
        "כל תלמיד מקבל ניהול הצלחה אישי",
        "זיהוי מוקדם של קשיי למידה",
        "התערבות פדגוגית מבוססת נתונים",
        "מיצוי הפוטנציאל של כל תלמיד"
      ],
      color: "from-green-500 to-emerald-500"
    }
  ]

  const vision = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "מטרה אישית",
      description: "לגשר על הפער בין העולם העסקי לחינוכי ולהביא לכל תלמיד את הטיפול שמגיע לו"
    },
    {
      icon: <Heart className="w-6 h-6 text-red-600" />,
      title: "מניע חברתי", 
      description: "לוודא שאף תלמיד לא 'נופל בין הכיסאות' ושכולם מקבלים הזדמנות שווה להצליח"
    },
    {
      icon: <Zap className="w-6 h-6 text-purple-600" />,
      title: "חדשנות טכנולוגית",
      description: "לנצל את כוח ה-AI והטכנולוגיה המתקדמת כדי להפוך חזון זה למציאות בקנה מידה"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-green-600" />,
      title: "מהפכה פדגוגית",
      description: "לשנות את פני החינוך בישראל ולהוביל מהפכה גלובלית בתחום ניהול הצלחת תלמידים"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              על המפתח והחזון
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              הסיפור מאחורי המהפכה: כיצד ניסיון עסקי הוביל לחדשנות חינוכית פורצת דרך
            </p>
          </div>

          {/* Founder Journey */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              המסע מהעולם העסקי לחינוך
            </h3>
            <div className="space-y-8">
              {journey.map((phase, index) => (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${phase.color}`}></div>
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-3 gap-8 items-center">
                      {/* Phase Info */}
                      <div className="text-center md:text-right">
                        <div className="flex justify-center md:justify-end mb-4">
                          <div className="p-4 bg-gray-100 rounded-full group-hover:scale-110 transition-transform duration-300">
                            {phase.icon}
                          </div>
                        </div>
                        <Badge className="mb-3 text-sm">{phase.phase}</Badge>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">
                          {phase.title}
                        </h4>
                        <p className="text-gray-600 leading-relaxed">
                          {phase.description}
                        </p>
                      </div>

                      {/* Arrow */}
                      <div className="hidden md:flex justify-center">
                        <ArrowRight className="w-8 h-8 text-gray-400" />
                      </div>

                      {/* Insights */}
                      <div className="space-y-3">
                        <h5 className="font-semibold text-gray-900 mb-3">תובנות מרכזיות:</h5>
                        {phase.insights.map((insight, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${phase.color} mt-2 flex-shrink-0`}></div>
                            <span className="text-gray-600 text-sm leading-relaxed">{insight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              החזון והמשימה
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {vision.map((item, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-gray-100 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">
                          {item.title}
                        </h4>
                        <p className="text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl border-0">
            <CardContent className="p-12 text-center">
              <div className="max-w-3xl mx-auto">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-6">
                  בואו נבנה את העתיד יחד
                </h3>
                <p className="text-xl leading-relaxed mb-8 text-blue-100">
                  אני מזמין אתכם להיות שותפים במסע הזה. יחד נוכל ליצור מערכת חינוך שבה כל תלמיד 
                  מקבל את הטיפול והתמיכה שמגיעים לו, בדיוק כמו שלקוחות מקבלים בעולם העסקי.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    קראו עוד על החזון
                    <ExternalLink className="mr-2 h-5 w-5" />
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    למדו על המערכת
                    <ExternalLink className="mr-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Quote */}
          <div className="mt-16 text-center">
            <Card className="max-w-4xl mx-auto shadow-xl border-0">
              <CardContent className="p-8">
                <blockquote className="text-xl italic text-gray-700 leading-relaxed mb-6">
                  "כשהבנתי שבעולם העסקי אנחנו משקיעים מיליונים בניהול הצלחת לקוחות, 
                  ובמערכת החינוך אנחנו משאירים תלמידים להסתדר לבד - ידעתי שזה מה שאני חייב לשנות. 
                  כל תלמיד זקוק לניהול הצלחה אישי, בדיוק כמו כל לקוח חשוב."
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">מייסד Base44</p>
                    <p className="text-gray-600">מפתח מערכת SimuLearn AI</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutFounder
