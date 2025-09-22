import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Brain, 
  MessageSquare, 
  BarChart3, 
  Users, 
  Zap, 
  Shield, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  Lightbulb,
  Target,
  Clock,
  Globe,
  Database,
  Cpu
} from 'lucide-react'

const ProductInfo = () => {
  const capabilities = [
    {
      icon: <Brain className="w-8 h-8 text-blue-600" />,
      title: "מנוע AI מתקדם",
      description: "11 סוכני AI מתמחים המנהלים את הסימולציה, מייצרים תוכן דינמי ומספקים התערבות פדגוגית מותאמת אישית",
      features: ["יצירת תרחישים אוטומטית", "ניתוח איכות תוכן", "התערבות אדפטיבית", "ניהול משברים דינמי"]
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-green-600" />,
      title: "אינטגרציה עם טלגרם/ווטסאפ",
      description: "למידה בסביבה מוכרת לתלמידים - הסימולציות מתנהלות בצ'אטים קבוצתיים עם ממשק טבעי ונגיש",
      features: ["צ'אט קבוצתי אמיתי", "התראות בזמן אמת", "קישור חלק למערכת", "ממשק מוכר לתלמידים"]
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-purple-600" />,
      title: "דאשבורד SSM מתקדם",
      description: "מערכת ניהול הצלחת תלמידים המבוססת על עקרונות CSM עסקיים, עם ניתוח התנהגות ומדדי ביצועים",
      features: ["מעקב בזמן אמת", "ניתוח השתתפות", "זיהוי תלמידים בסיכון", "המלצות התערבות"]
    },
    {
      icon: <Users className="w-8 h-8 text-orange-600" />,
      title: "למידה דיפרנציאלית",
      description: "התאמה אישית לכל תלמיד על בסיס נתוני למידה, עם תמיכה בסגנונות למידה שונים ורמות יכולת",
      features: ["התאמה אישית", "רמות קושי דינמיות", "תמיכה מותאמת", "מסלולי למידה גמישים"]
    }
  ]

  const comparison = [
    {
      feature: "סימולציות אינטראקטיביות",
      traditional: "סדנאות חד-פעמיות",
      simulearn: "סימולציות רב-שלביות עם AI",
      advantage: true
    },
    {
      feature: "מעקב התקדמות",
      traditional: "דיווח ידני בסוף",
      simulearn: "ניתוח בזמן אמת + תובנות AI",
      advantage: true
    },
    {
      feature: "התערבות פדגוגית",
      traditional: "תגובה לאחר מעשה",
      simulearn: "זיהוי מוקדם + המלצות מותאמות",
      advantage: true
    },
    {
      feature: "עלות ליישום",
      traditional: "₪500-750 לשעה",
      simulearn: "₪6,000 לשנה מלאה",
      advantage: true
    },
    {
      feature: "מעורבות תלמידים",
      traditional: "פאסיבית במצגות",
      simulearn: "אקטיבית בסביבה מוכרת",
      advantage: true
    },
    {
      feature: "התאמה אישית",
      traditional: "תוכן אחיד לכולם",
      simulearn: "למידה דיפרנציאלית מותאמת",
      advantage: true
    }
  ]

  const techSpecs = [
    {
      category: "ארכיטקטורה טכנית",
      items: [
        "20+ ישויות מסד נתונים מתקדמות",
        "20+ פונקציות backend מתמחות", 
        "ארכיטקטורה Serverless עם Auto-scaling",
        "אבטחת RLS (Row Level Security) מתקדמת"
      ]
    },
    {
      category: "יכולות AI",
      items: [
        "11 סוכני AI מתמחים",
        "יצירת תוכן דינמי בזמן אמת",
        "ניתוח איכות אוטומטי",
        "מעקב עלויות וביצועים"
      ]
    },
    {
      category: "ממשקי משתמש",
      items: [
        "15+ קומפוננטות מודולריות",
        "12 ממשקים מלאים",
        "תמיכה RTL (עברית) מלאה",
        "עיצוב רספונסיבי מתקדם"
      ]
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              SimuLearn AI - המערכת המתקדמת ביותר לחינוך
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              פלטפורמת סימולציה חינוכית מבוססת AI שמשלבת מתודולוגיות CSM עסקיות עם פדגוגיה מתקדמת
            </p>
          </div>

          {/* Core Capabilities */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              יכולות ליבה של המערכת
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {capabilities.map((capability, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-gray-100 rounded-lg group-hover:scale-110 transition-transform duration-300">
                        {capability.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-900 mb-3">
                          {capability.title}
                        </h4>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {capability.description}
                        </p>
                        <div className="space-y-2">
                          {capability.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              SimuLearn מול פתרונות מסורתיים
            </h3>
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <tr>
                        <th className="px-6 py-4 text-right font-semibold">תחום השוואה</th>
                        <th className="px-6 py-4 text-right font-semibold">פתרונות מסורתיים</th>
                        <th className="px-6 py-4 text-right font-semibold">SimuLearn AI</th>
                        <th className="px-6 py-4 text-center font-semibold">יתרון</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparison.map((item, index) => (
                        <tr key={index} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors`}>
                          <td className="px-6 py-4 font-semibold text-gray-900">{item.feature}</td>
                          <td className="px-6 py-4 text-gray-600">
                            <div className="flex items-center space-x-2">
                              <XCircle className="w-4 h-4 text-red-500" />
                              <span>{item.traditional}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-900">
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="font-medium">{item.simulearn}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            {item.advantage && (
                              <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                                <Zap className="w-3 h-3 mr-1" />
                                יתרון
                              </Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Technical Specifications */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
              מפרטים טכניים מתקדמים
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {techSpecs.map((spec, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      {index === 0 && <Database className="w-6 h-6 text-blue-600 mr-2" />}
                      {index === 1 && <Brain className="w-6 h-6 text-purple-600 mr-2" />}
                      {index === 2 && <Cpu className="w-6 h-6 text-green-600 mr-2" />}
                      {spec.category}
                    </h4>
                    <div className="space-y-3">
                      {spec.items.map((item, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Unique Value Proposition */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl border-0">
            <CardContent className="p-12 text-center">
              <div className="max-w-3xl mx-auto">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Lightbulb className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-6">
                  הייחודיות של SimuLearn: CSM + חינוך = SSM
                </h3>
                <p className="text-xl leading-relaxed mb-8 text-blue-100">
                  לראשונה בעולם, אנחנו מיישמים מתודולוגיות מוכחות של Customer Success Management (CSM) 
                  מהעולם העסקי לתחום החינוך, ויוצרים מודל חדשני של Student Success Management (SSM). 
                  התוצאה: מערכת שמבינה כל תלמיד כ"לקוח" שמגיע לו ניהול הצלחה אישי ומותאם.
                </p>
                <div className="grid md:grid-cols-2 gap-8 text-right">
                  <div>
                    <h4 className="text-xl font-semibold mb-3 flex items-center justify-end">
                      <Target className="w-6 h-6 ml-2" />
                      מהעולם העסקי (CSM)
                    </h4>
                    <ul className="space-y-2 text-blue-100">
                      <li>• מעקב מתמיד אחר הצלחת הלקוח</li>
                      <li>• זיהוי מוקדם של בעיות וסיכונים</li>
                      <li>• התערבות מותאמת אישית</li>
                      <li>• מדידת שביעות רצון וביצועים</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-3 flex items-center justify-end">
                      <Globe className="w-6 h-6 ml-2" />
                      לעולם החינוך (SSM)
                    </h4>
                    <ul className="space-y-2 text-blue-100">
                      <li>• מעקב מתמיד אחר הצלחת התלמיד</li>
                      <li>• זיהוי מוקדם של קשיי למידה</li>
                      <li>• התערבות פדגוגית מותאמת</li>
                      <li>• מדידת התקדמות ומעורבות</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default ProductInfo
