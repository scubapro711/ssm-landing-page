import { Card, CardContent } from '@/components/ui/card.jsx'
import { Shield, Quote, Building, Star, Award, Users } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter.jsx'

const Trust = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              אמון והוכחות
            </h2>
            <p className="text-xl text-gray-600">
              המערכת נבנית על בסיס של אמון, מקצועיות ושקיפות מלאה
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Privacy & Fairness */}
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-1">
                <div className="bg-white rounded-lg h-full">
                  <CardContent className="p-8 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Shield className="w-10 h-10 text-blue-600" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Privacy & Fairness by Design
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed mb-6">
                        המערכת פותחה מתוך מחויבות לשמירה על פרטיות המידע והוגנות כלפי כלל המשתמשים.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-center space-x-2 text-sm text-blue-600">
                        <Award className="w-4 h-4" />
                        <span>תקן GDPR</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-blue-600">
                        <Shield className="w-4 h-4" />
                        <span>הצפנה מתקדמת</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm text-blue-600">
                        <Users className="w-4 h-4" />
                        <span>שקיפות מלאה</span>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>

            {/* Expert Quote */}
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-1">
                <div className="bg-white rounded-lg h-full">
                  <CardContent className="p-8 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Quote className="w-10 h-10 text-green-600" />
                      </div>
                      
                      <div className="mb-6">
                        <div className="flex justify-center mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                          ))}
                        </div>
                        <blockquote className="text-gray-700 italic leading-relaxed">
                          "מודל ה-SSM הוא כלי רב עוצמה לתמיכה בלמידה דיפרנציאלית. הוא נותן למורים את הנתונים שהם צריכים כדי לבצע התערבות פדגוגית משמעותית, בדיוק בזמן הנכון."
                        </blockquote>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="font-semibold text-gray-900">ד"ר דמו</p>
                      <p className="text-sm text-gray-600">מומחה לטכנולוגיות חינוך</p>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>

            {/* Partners */}
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-1">
                <div className="bg-white rounded-lg h-full">
                  <CardContent className="p-8 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Building className="w-10 h-10 text-orange-600" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">
                        שותפים לדרך
                      </h3>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <p className="text-lg font-semibold text-gray-900 mb-2">נתמך על ידי:</p>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <div className="text-3xl font-bold text-orange-600 mb-1">Base44</div>
                          <p className="text-sm text-gray-600">פלטפורמת חדשנות חינוכית</p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center justify-center space-x-2">
                          <Award className="w-4 h-4 text-orange-500" />
                          <span>מוכר משרד החינוך</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                          <Building className="w-4 h-4 text-orange-500" />
                          <span>תמיכה מוסדית</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>

          {/* Additional Trust Indicators */}
          <div className="mt-16 bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              למה בתי ספר בוחרים בנו?
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <p className="text-gray-600">פיילוט ממומן</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
                <p className="text-gray-600">תמיכה טכנית</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">
                  <AnimatedCounter end={10} />
                </div>
                <p className="text-gray-600">בתי ספר נבחרים</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  <AnimatedCounter end={0} suffix="₪" />
                </div>
                <p className="text-gray-600">עלות לבית הספר</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Trust
