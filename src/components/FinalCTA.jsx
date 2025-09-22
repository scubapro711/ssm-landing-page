import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { ArrowLeft, Rocket, Users, Clock, CheckCircle } from 'lucide-react'
import { useState } from 'react'

const FinalCTA = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    position: '',
    school: '',
    phone: '',
    email: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('תודה על הפנייה! נחזור אליכם בהקדם.')
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-16 w-24 h-24 border-2 border-orange-300 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-32 h-32 border-2 border-green-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-1/3 w-20 h-20 border-2 border-purple-300 rounded-full animate-bounce"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              רוצים להיות בין{' '}
              <span className="text-orange-400">10 בתי הספר הראשונים</span>{' '}
              שמעצבים את עתיד הלמידה בישראל?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              הזדמנות חד-פעמית להוביל מהפכה חינוכית
            </p>
          </div>

          {/* Urgency Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Users className="w-5 h-5 text-orange-400" />
              <span className="text-sm">רק 10 מקומות</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="w-5 h-5 text-green-400" />
              <span className="text-sm">הרשמה מוקדמת</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <CheckCircle className="w-5 h-5 text-purple-400" />
              <span className="text-sm">ללא עלות</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Side - Benefits Recap */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">מה תקבלו בפיילוט:</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">מערכת SSM מלאה</h4>
                    <p className="text-blue-100">דאשבורד מורים + סימולציות תלמידים</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">הדרכה מלאה</h4>
                    <p className="text-blue-100">צוות מומחים ילווה אתכם לאורך כל הדרך</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">מיצוב חדשני</h4>
                    <p className="text-blue-100">בית הספר שלכם יהיה מוביל בחדשנות פדגוגית</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">תמיכה 24/7</h4>
                    <p className="text-blue-100">תמיכה טכנית ופדגוגית מתמשכת</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Registration Form */}
            <Card className="shadow-2xl border-0">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Rocket className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    הצטרפו לפיילוט עכשיו
                  </h3>
                  <p className="text-gray-600">מלאו פרטים ונחזור אליכם תוך 24 שעות</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      name="fullName"
                      placeholder="שם מלא *"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Input
                      type="text"
                      name="position"
                      placeholder="תפקיד (מנהל/מורה/רכז) *"
                      value={formData.position}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Input
                      type="text"
                      name="school"
                      placeholder="שם בית הספר *"
                      value={formData.school}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="טלפון *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="דוא&quot;ל *"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    שלח/י פרטים והצטרף/י לפיילוט
                    <ArrowLeft className="mr-2 h-5 w-5" />
                  </Button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-4">
                  * שדות חובה. המידע ישמר בסודיות מלאה ויועבר רק לצוות הפיילוט
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Bottom CTA Button for Mobile */}
          <div className="text-center mt-12 md:hidden">
            <Button 
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-xl font-semibold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              הצטרפו לפיילוט עכשיו
              <ArrowLeft className="mr-2 h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
