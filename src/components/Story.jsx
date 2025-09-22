import { Card, CardContent } from '@/components/ui/card.jsx'
import { Building2, Users, ArrowRight, Heart } from 'lucide-react'

const Story = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              מהעולם העסקי – לכיתה שלכם
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto"></div>
          </div>

          {/* Story Content */}
          <Card className="shadow-2xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-1">
              <div className="bg-white rounded-lg">
                <CardContent className="p-8 md:p-12">
                  <div className="grid md:grid-cols-3 gap-8 items-center">
                    {/* Profile Image Placeholder */}
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-xl">
                        <Users className="w-16 h-16 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">מייסד Base44</h3>
                      <p className="text-gray-600">מנהל לקוחות ותיק</p>
                    </div>

                    {/* Story Text */}
                    <div className="md:col-span-2 space-y-6">
                      <div className="text-lg text-gray-700 leading-relaxed">
                        <p className="mb-4">
                          כמנהל לקוחות ותיק בעולם העסקי, תמיד תהיתי מדוע לקוחות מקבלים ניהול הצלחה צמוד, ותלמידים לא.
                        </p>
                        <p className="mb-4">
                          זיהיתי פער קריטי והחלטתי לגשר עליו. מכאן נולד מודל{' '}
                          <strong className="text-blue-600">SSM – Student Success Management</strong>{' '}
                          – המיישם כלים מוכחים מעולם ניהול הלקוחות כדי לאפשר{' '}
                          <strong className="text-purple-600">התערבות פדגוגית</strong> מבוססת נתונים.
                        </p>
                        <p className="text-xl font-semibold text-gray-900">
                          עכשיו, אנחנו בונים את המערכת הזו יחד עם בתי ספר שרוצים להוביל את השינוי.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>

          {/* Vision Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <Building2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">מהעולם העסקי</h4>
                    <p className="text-gray-600">
                      ניהול הצלחת לקוחות מבוסס על מעקב מתמיד, זיהוי מוקדם של בעיות והתערבות מותאמת אישית.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-orange-100 rounded-lg group-hover:bg-orange-200 transition-colors">
                    <Heart className="w-8 h-8 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">לעולם החינוך</h4>
                    <p className="text-gray-600">
                      אותם עקרונות מיושמים כעת לטובת התלמידים - מעקב אישי, זיהוי צרכים והתערבות פדגוגית מדויקת.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-2 text-lg text-gray-600">
              <span>רוצים להיות חלק מהמהפכה?</span>
              <ArrowRight className="w-5 h-5 text-orange-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Story
