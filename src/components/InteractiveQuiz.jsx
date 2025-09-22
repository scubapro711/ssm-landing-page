import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  User, 
  Building, 
  Users, 
  BookOpen,
  Phone,
  Mail,
  X
} from 'lucide-react'

const InteractiveQuiz = ({ isOpen, onClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    fullName: '',
    position: '',
    school: '',
    studentCount: '',
    subjectArea: '',
    phone: '',
    email: '',
    additionalInfo: ''
  })

  const steps = [
    {
      title: "פרטים אישיים",
      icon: <User className="w-6 h-6" />,
      fields: [
        {
          name: 'fullName',
          label: 'שם מלא',
          type: 'text',
          placeholder: 'הכניסו את שמכם המלא',
          required: true,
          icon: <User className="w-5 h-5" />
        },
        {
          name: 'position',
          label: 'תפקיד',
          type: 'select',
          placeholder: 'בחרו את התפקיד שלכם',
          required: true,
          icon: <Building className="w-5 h-5" />,
          options: [
            'מנהל/ת בית ספר',
            'סגן/ית מנהל',
            'רכז/ת חדשנות',
            'מורה/ה',
            'רכז/ת מקצועי',
            'אחר'
          ]
        }
      ]
    },
    {
      title: "פרטי בית הספר",
      icon: <Building className="w-6 h-6" />,
      fields: [
        {
          name: 'school',
          label: 'שם בית הספר',
          type: 'text',
          placeholder: 'הכניסו את שם בית הספר',
          required: true,
          icon: <Building className="w-5 h-5" />
        },
        {
          name: 'studentCount',
          label: 'מספר תלמידים',
          type: 'select',
          placeholder: 'בחרו את טווח מספר התלמידים',
          required: true,
          icon: <Users className="w-5 h-5" />,
          options: [
            'עד 200 תלמידים',
            '200-500 תלמידים',
            '500-1000 תלמידים',
            'מעל 1000 תלמידים'
          ]
        }
      ]
    },
    {
      title: "תחום עניין",
      icon: <BookOpen className="w-6 h-6" />,
      fields: [
        {
          name: 'subjectArea',
          label: 'תחום דעת מעניין לסימולציה',
          type: 'select',
          placeholder: 'איזה תחום הכי מעניין אתכם?',
          required: true,
          icon: <BookOpen className="w-5 h-5" />,
          options: [
            'מתמטיקה ומדעים',
            'היסטוריה ואזרחות',
            'ספרות ולשון',
            'כלכלה ועסקים',
            'טכנולוגיה ומחשבים',
            'אמנויות',
            'חינוך גופני',
            'אחר'
          ]
        }
      ]
    },
    {
      title: "פרטי קשר",
      icon: <Phone className="w-6 h-6" />,
      fields: [
        {
          name: 'phone',
          label: 'טלפון',
          type: 'tel',
          placeholder: '050-1234567',
          required: true,
          icon: <Phone className="w-5 h-5" />
        },
        {
          name: 'email',
          label: 'דוא"ל',
          type: 'email',
          placeholder: 'example@school.edu.il',
          required: true,
          icon: <Mail className="w-5 h-5" />
        },
        {
          name: 'additionalInfo',
          label: 'מידע נוסף (אופציונלי)',
          type: 'textarea',
          placeholder: 'ספרו לנו עוד על הצרכים שלכם או שאלות שיש לכם',
          required: false,
          icon: <BookOpen className="w-5 h-5" />
        }
      ]
    }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    onClose()
  }

  const isStepValid = () => {
    const currentFields = steps[currentStep].fields
    return currentFields.every(field => {
      if (!field.required) return true
      return formData[field.name] && formData[field.name].trim() !== ''
    })
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border-0">
        <CardContent className="p-0">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">בדיקת התאמה לפיילוט</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>שלב {currentStep + 1} מתוך {steps.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {steps[currentStep].icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {steps[currentStep].title}
              </h3>
              <p className="text-gray-600">
                {currentStep === 0 && "בואו נכיר - ספרו לנו על עצמכם"}
                {currentStep === 1 && "פרטים על בית הספר שלכם"}
                {currentStep === 2 && "איזה תחום הכי מעניין אתכם?"}
                {currentStep === 3 && "איך נוכל ליצור איתכם קשר?"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {steps[currentStep].fields.map((field, index) => (
                <div key={field.name} className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center">
                    {field.icon}
                    <span className="mr-2">{field.label}</span>
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  
                  {field.type === 'select' ? (
                    <select
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      required={field.required}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">{field.placeholder}</option>
                      {field.options.map((option, idx) => (
                        <option key={idx} value={option}>{option}</option>
                      ))}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <textarea
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                  ) : (
                    <Input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}
                </div>
              ))}
            </form>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-6 flex justify-between items-center">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center"
            >
              <ArrowRight className="w-4 h-4 ml-2" />
              הקודם
            </Button>

            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index <= currentStep ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {currentStep === steps.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid()}
                className="bg-green-500 hover:bg-green-600 text-white flex items-center"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                שלח בקשה
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="bg-blue-500 hover:bg-blue-600 text-white flex items-center"
              >
                הבא
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default InteractiveQuiz
