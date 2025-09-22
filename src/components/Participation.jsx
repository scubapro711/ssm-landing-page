import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { CheckCircle, Clock, Lock, Unlock, Rocket, ArrowLeft } from 'lucide-react'
import InteractiveQuiz from './InteractiveQuiz.jsx'

const Participation = () => {
  const [showQuiz, setShowQuiz] = useState(false)

  const handleQuizSubmit = (formData) => {
    console.log('Quiz submitted:', formData)
    alert('תודה על הפנייה! נחזור אליכם בהקדם.')
  }
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              השתתפות פעילה ומה צפוי בהמשך
            </h2>
            <p className="text-xl text-gray-600">
              המסע שלכם מתחיל כאן - בואו נכיר ונתכונן יחד
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Assessment Section */}
            <Card className="shadow-xl border-0 overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-1">
                <div className="bg-white rounded-lg">
                  <CardContent className="p-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        בדיקת התאמה מהירה
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        מלאו שאלון קצר של 2 דקות, וצוות המומחים שלנו יחזור אליכם עם כל הפרטים להתחלת התהליך.
                      </p>

                      <div className="space-y-3 mb-8 text-sm text-gray-600">
                        <div className="flex items-center justify-center space-x-2">
                          <Clock className="w-4 h-4 text-green-500" />
                          <span>2 דקות בלבד</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>ללא התחייבות</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                          <Rocket className="w-4 h-4 text-green-500" />
                          <span>תגובה תוך 24 שעות</span>
                        </div>
                      </div>

                      <Button 
                        onClick={() => setShowQuiz(true)}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                      >
                        כן, אני רוצה לבדוק התאמה
                        <ArrowLeft className="mr-2 h-5 w-5" />
                      </Button>

                      <div className="mt-6 text-xs text-gray-500">
                        השאלון כולל: שם איש קשר, תפקיד, בית ספר, מספר תלמידים ותחום דעת מעניין
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>

            {/* Coming Soon Section */}
            <Card className="shadow-xl border-0 overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-1">
                <div className="bg-white rounded-lg">
                  <CardContent className="p-8">
                    <div className="text-center">
                      <div className="relative w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Lock className="w-8 h-8 text-purple-600 group-hover:hidden" />
                        <Unlock className="w-8 h-8 text-purple-600 hidden group-hover:block" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Coming Soon: הגישה שלכם למערכת
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        מיד עם עליית המערכת לאוויר, תקבלו מאיתנו קישור ישיר לכניסה לדאשבורד הניהול ולמערכת הסימולציות.
                      </p>

                      <div className="bg-purple-50 rounded-xl p-6 mb-6">
                        <h4 className="font-semibold text-purple-900 mb-3">מה תקבלו:</h4>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>גישה מלאה לדאשבורד המורים</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>מערכת סימולציות אינטראקטיבית</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>הדרכה מלאה לצוות</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>תמיכה טכנית 24/7</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-lg font-semibold text-purple-600 bg-purple-50 py-3 px-6 rounded-xl">
                        אתם תהיו הראשונים לחוות את העתיד
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>

          {/* Timeline */}
          <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              ציר הזמן של הפיילוט
            </h3>
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mb-2">1</div>
                <h4 className="font-semibold text-gray-900">הגשת מועמדות</h4>
                <p className="text-sm text-gray-600">עכשיו</p>
              </div>
              <div className="hidden md:block w-16 h-1 bg-gray-300"></div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mb-2">2</div>
                <h4 className="font-semibold text-gray-900">בחירת בתי ספר</h4>
                <p className="text-sm text-gray-600">תוך שבועיים</p>
              </div>
              <div className="hidden md:block w-16 h-1 bg-gray-300"></div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mb-2">3</div>
                <h4 className="font-semibold text-gray-900">הדרכה והטמעה</h4>
                <p className="text-sm text-gray-600">חודש הבא</p>
              </div>
              <div className="hidden md:block w-16 h-1 bg-gray-300"></div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mb-2">4</div>
                <h4 className="font-semibold text-gray-900">תחילת הפיילוט</h4>
                <p className="text-sm text-gray-600">בקרוב</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Quiz Modal */}
      <InteractiveQuiz 
        isOpen={showQuiz}
        onClose={() => setShowQuiz(false)}
        onSubmit={handleQuizSubmit}
      />
    </section>
  )
}

export default Participation
