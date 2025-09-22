import { Button } from '@/components/ui/button.jsx'
import { ArrowLeft, Rocket, Users, BookOpen } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-white rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-2 border-orange-300 rounded-full animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border-2 border-green-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border-2 border-purple-300 rounded-full animate-bounce"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col items-center text-center">
        {/* Logo/Brand */}
        <div className="mb-8 flex items-center space-x-3">
          <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          <span className="text-2xl font-bold">Base44</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl">
          העתיד של החינוך מתחיל כאן –{' '}
          <span className="text-orange-400">ניהול הצלחת תלמידים (SSM)</span>{' '}
          בפיילוט חדשני
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl mb-10 max-w-3xl text-blue-100 leading-relaxed">
          אנחנו מחפשים 10 בתי ספר ראשונים להצטרף למסע ולעצב איתנו את הדור הבא של{' '}
          <strong className="text-orange-300">למידה דיפרנציאלית</strong> מבוססת סימולציה.
        </p>

        {/* CTA Button */}
        <Button 
          size="lg" 
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-xl font-semibold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300 mb-12"
        >
          הגישו מועמדות לפיילוט חינמי
          <ArrowLeft className="mr-2 h-6 w-6" />
        </Button>

        {/* Stats/Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-8 text-center">
          <div className="flex items-center space-x-2">
            <Users className="w-6 h-6 text-orange-400" />
            <span className="text-lg">10 בתי ספר בלבד</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-green-400" />
            <span className="text-lg">פיילוט ממומן</span>
          </div>
          <div className="flex items-center space-x-2">
            <Rocket className="w-6 h-6 text-purple-400" />
            <span className="text-lg">חדשנות פדגוגית</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
