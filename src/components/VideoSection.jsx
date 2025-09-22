import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Play, Volume2, Maximize, Clock } from 'lucide-react'

const VideoSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              ראו את המערכת בפעולה
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              סרטון הסבר מקיף על מערכת SimuLearn AI - מהחזון ועד היישום המעשי בכיתה
            </p>
          </div>

          {/* Video Container */}
          <div className="relative">
            <Card className="shadow-2xl border-0 overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900">
              <CardContent className="p-0">
                {/* YouTube Video Embed */}
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/9fvKI_1kur0?rel=0&modestbranding=1&showinfo=0"
                    title="SimuLearn AI - למידה חיה | מערכת ניהול הצלחת תלמידים"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>

                  {/* Video Overlay Elements */}
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">
                    <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      חדש
                    </div>
                  </div>
                </div>

                {/* Video Description */}
                <div className="bg-white p-8">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-4">
                        מה תראו בסרטון:
                      </h4>
                      <ul className="space-y-3 text-gray-600">
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                          <span>הצגת החזון - מ-CSM ל-SSM</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                          <span>דמו של סימולציה בצ'אט קבוצתי</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                          <span>דאשבורד המורה בזמן אמת</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 ml-3 flex-shrink-0"></div>
                          <span>יתרונות הפיילוט לבית הספר</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                        <h5 className="text-lg font-semibold text-gray-900 mb-3">
                          מוכנים לראות את העתיד?
                        </h5>
                        <p className="text-gray-600 mb-4 text-sm">
                          הסרטון מציג את כל היכולות המתקדמות של המערכת ואת הפוטנציאל לשינוי בחינוך
                        </p>
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg">
                          צפו בסרטון המלא
                          <Play className="w-4 h-4 mr-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action after Video */}
          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              מתרשמים? בואו נתחיל לעבוד יחד
            </p>
            <Button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300">
              הצטרפו לפיילוט עכשיו
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoSection
