import { useState } from "react";
import { Link } from "react-router-dom";
import { Shield, QrCode, Lock, Users, BarChart3, CheckCircle, ArrowRight, LogIn, Eye, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const Engagement = () => {
  const [view, setView] = useState<'hero' | 'register' | 'survey' | 'thankyou' | 'login' | 'dashboard'>('hero');
  const [surveyData, setSurveyData] = useState({
    school: '',
    gradeLevel: '',
    anonymousId: '',
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: '',
    q7: '',
    q8: '',
    q9: '',
    q10: '',
  });

  const [showQR, setShowQR] = useState(false);
  const surveyUrl = "https://guardiantechalliance.com/digital-detox/start";

  const questions = [
    {
      id: 'q1',
      question: 'How many hours do you spend on screens daily?',
      options: ['Less than 2 hours', '2–4 hours', '4–6 hours', '6 or more hours'],
    },
    {
      id: 'q2',
      question: 'Have you received inappropriate messages online?',
      options: ['No', 'Yes', 'Prefer not to answer'],
    },
    {
      id: 'q3',
      question: 'Do you feel pressure to share personal information online?',
      options: ['No', 'Yes', 'Not sure'],
    },
    {
      id: 'q4',
      question: 'How often do you see online bullying?',
      options: ['Never', 'Sometimes', 'Often', 'Almost every day'],
    },
    {
      id: 'q5',
      question: 'Have you been personally targeted online?',
      options: ['No', 'Yes', 'Prefer not to answer'],
    },
    {
      id: 'q6',
      question: 'What usually happens when bullying occurs?',
      options: ['People ignore it', 'It gets worse', 'Someone steps in', "I'm not sure"],
    },
    {
      id: 'q7',
      question: 'Do you experience FOMO (Fear Of Missing Out)?',
      options: ['No', 'Sometimes', 'Yes', 'All the time'],
    },
    {
      id: 'q8',
      question: 'How does social media make you feel?',
      options: ['Happy', 'Neutral', 'Anxious or stressed', 'Worse about myself'],
    },
    {
      id: 'q9',
      question: 'Does screen time affect your sleep, school, or mood?',
      options: ['No', 'Sometimes', 'Often', 'Almost always'],
    },
    {
      id: 'q10',
      question: 'Do you feel better after taking screen breaks?',
      options: ['No', 'Maybe', 'Yes', 'Definitely'],
    },
  ];

  const riskLevels = [
    { level: 'Low Risk', color: 'text-green-400', bgColor: 'bg-green-400/20', percentage: 65 },
    { level: 'Moderate', color: 'text-yellow-400', bgColor: 'bg-yellow-400/20', percentage: 25 },
    { level: 'Elevated', color: 'text-red-400', bgColor: 'bg-red-400/20', percentage: 10 },
  ];

  const handleStartSurvey = () => {
    setView('register');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView('survey');
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Submit to backend API
    console.log('Survey submitted:', surveyData);
    setView('thankyou');
  };

  const handleLogin = () => {
    setView('login');
  };

  const handleDashboardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement authentication
    setView('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {view === 'hero' && (
        <>
          {/* Hero Section */}
          <section className="section-spacing bg-gradient-to-br from-[#0B1F3B] to-[#1e3a5f] text-white">
            <div className="container-custom text-center">
              <div className="max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-[#00BFFF]/20 rounded-full px-6 py-3 mb-8">
                  <Shield className="w-5 h-5 text-[#00BFFF]" />
                  <span className="text-[#00BFFF] font-semibold">Digital Safety Initiative</span>
                </div>

                <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl mb-6">
                  Digital Detox Survey
                </h1>

                <div className="h-1 w-32 bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] mx-auto mb-8" />

                <p className="text-xl md:text-2xl text-white/90 mb-6 leading-relaxed">
                  A voluntary survey to better understand student online experiences and digital wellbeing.
                </p>

                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-8 mb-10 max-w-3xl mx-auto">
                  <p className="text-lg text-white/90 leading-relaxed">
                    "Your answers are anonymous. There are no right or wrong answers. This helps adults understand what students are really experiencing online."
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button 
                    size="lg" 
                    onClick={handleStartSurvey}
                    className="bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-bold text-lg px-8 py-6"
                  >
                    <ArrowRight className="w-5 h-5 mr-2" />
                    Start Survey
                  </Button>

                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => setShowQR(!showQR)}
                    className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-lg px-8 py-6"
                  >
                    <QrCode className="w-5 h-5 mr-2" />
                    Scan QR Code
                  </Button>

                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={handleLogin}
                    className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-lg px-8 py-6"
                  >
                    <LogIn className="w-5 h-5 mr-2" />
                    Parent / Admin Login
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* QR Code Section */}
          {showQR && (
            <section className="section-spacing bg-white">
              <div className="container-custom max-w-2xl mx-auto text-center">
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-12 border-2 border-[#00BFFF]/20">
                  <div className="bg-white rounded-2xl p-8 inline-block mb-6 shadow-xl">
                    <div className="w-64 h-64 bg-[#0B1F3B] rounded-xl flex items-center justify-center">
                      <QrCode className="w-40 h-40 text-white" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-2xl mb-4">Scan to Access Survey</h3>
                  <p className="text-lg text-foreground/70 mb-6">
                    Use your phone camera to scan the QR code and start the survey
                  </p>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                    <p className="text-sm text-foreground/70 mb-2">
                      <strong>Quick Registration Link:</strong>
                    </p>
                    <a 
                      href={surveyUrl}
                      className="text-[#00BFFF] hover:underline break-all"
                    >
                      {surveyUrl}
                    </a>
                  </div>

                  <Button 
                    onClick={() => setShowQR(false)}
                    variant="outline"
                    className="border-2 border-[#00BFFF]/30 text-[#00BFFF] hover:bg-[#00BFFF]/10"
                  >
                    Close QR Code
                  </Button>
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {view === 'register' && (
        <section className="section-spacing">
          <div className="container-custom max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-[#00BFFF]/20 rounded-full px-4 py-2 mb-4">
                  <Shield className="w-4 h-4 text-[#00BFFF]" />
                  <span className="text-[#00BFFF] font-semibold text-sm">Step 1 of 2</span>
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                  Quick Registration
                </h2>
                <p className="text-lg text-foreground/70">
                  Tell us a little about yourself (all responses are anonymous)
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="school" className="text-base font-semibold mb-2 block">
                    School Name <span className="text-foreground/50">(optional)</span>
                  </Label>
                  <Input
                    id="school"
                    type="text"
                    placeholder="Enter your school name"
                    value={surveyData.school}
                    onChange={(e) => setSurveyData({ ...surveyData, school: e.target.value })}
                    className="text-lg py-6"
                  />
                </div>

                <div>
                  <Label htmlFor="grade" className="text-base font-semibold mb-2 block">
                    Grade Level
                  </Label>
                  <select
                    id="grade"
                    required
                    value={surveyData.gradeLevel}
                    onChange={(e) => setSurveyData({ ...surveyData, gradeLevel: e.target.value })}
                    className="w-full px-4 py-6 text-lg border-2 border-border rounded-xl focus:outline-none focus:border-[#00BFFF]"
                  >
                    <option value="">Select your grade level</option>
                    <option value="middle">Middle School</option>
                    <option value="high">High School</option>
                    <option value="college">College</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="anonymousId" className="text-base font-semibold mb-2 block">
                    Anonymous Student ID <span className="text-foreground/50">(optional)</span>
                  </Label>
                  <Input
                    id="anonymousId"
                    type="text"
                    placeholder="Optional ID for school tracking"
                    value={surveyData.anonymousId}
                    onChange={(e) => setSurveyData({ ...surveyData, anonymousId: e.target.value })}
                    className="text-lg py-6"
                  />
                  <p className="text-sm text-foreground/50 mt-2">
                    Only used if your school provides one
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      required
                      className="mt-1 w-5 h-5 text-[#00BFFF] rounded"
                    />
                    <Label htmlFor="consent" className="text-base leading-relaxed cursor-pointer">
                      I understand that my responses are anonymous and will be used to help improve digital safety for students like me.
                    </Label>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setView('hero')}
                    className="flex-1 border-2 border-border"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-semibold text-lg py-6"
                  >
                    Continue
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </form>
            </div>

            <div className="text-center mt-8 text-sm text-foreground/50">
              <Shield className="w-4 h-4 inline mr-1" />
              Your privacy is protected. Responses are stored securely and anonymously.
            </div>
          </div>
        </section>
      )}

      {view === 'survey' && (
        <section className="section-spacing">
          <div className="container-custom max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-[#00BFFF]/20 rounded-full px-4 py-2 mb-4">
                  <Shield className="w-4 h-4 text-[#00BFFF]" />
                  <span className="text-[#00BFFF] font-semibold text-sm">Step 2 of 2</span>
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                  Digital Experience Survey
                </h2>
                <p className="text-lg text-foreground/70">
                  Please answer each question honestly. There are no right or wrong answers.
                </p>
              </div>

              <form onSubmit={handleSurveySubmit} className="space-y-8">
                {questions.map((q, index) => (
                  <div key={q.id} className="bg-slate-50 rounded-2xl p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#00BFFF]/20 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[#00BFFF]">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <Label className="text-lg font-semibold leading-relaxed">
                          {q.question}
                        </Label>
                      </div>
                    </div>

                    <RadioGroup
                      value={surveyData[q.id as keyof typeof surveyData] as string}
                      onValueChange={(value) => setSurveyData({ ...surveyData, [q.id]: value })}
                      required
                      className="grid md:grid-cols-2 gap-3"
                    >
                      {q.options.map((option, optIndex) => (
                        <div key={optIndex} className="relative">
                          <RadioGroupItem
                            value={option}
                            id={`${q.id}-${optIndex}`}
                            className="peer sr-only"
                          />
                          <Label
                            htmlFor={`${q.id}-${optIndex}`}
                            className="flex items-center p-4 rounded-xl border-2 border-border cursor-pointer transition-all hover:border-[#00BFFF]/50 peer-checked:border-[#00BFFF] peer-checked:bg-[#00BFFF]/10"
                          >
                            <div className="w-5 h-5 rounded-full border-2 border-border peer-checked:bg-[#00BFFF] peer-checked:border-[#00BFFF] mr-3 flex-shrink-0" />
                            <span className="text-base">{option}</span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}

                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-green-900 mb-2">Thank You</h4>
                      <p className="text-sm text-green-800">
                        Your honest answers help us create better digital safety programs for students like you.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setView('register')}
                    className="flex-1 border-2 border-border"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-bold text-lg py-6"
                  >
                    Submit Survey
                    <CheckCircle className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      {view === 'thankyou' && (
        <section className="section-spacing">
          <div className="container-custom max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-2xl p-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>

              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                Thank You!
              </h2>

              <p className="text-xl text-foreground/70 mb-8 leading-relaxed">
                Thank you for participating in the Digital Detox Survey. Your answers help us understand and improve digital wellbeing for students everywhere.
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
                <h3 className="font-semibold text-lg mb-4">💡 Healthy Digital Habits Tips</h3>
                <ul className="space-y-3 text-left text-foreground/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Take regular screen breaks every 30-60 minutes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Avoid screens 1 hour before bed for better sleep</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Set daily screen time limits on your devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Talk to a trusted adult about any online concerns</span>
                  </li>
                </ul>
              </div>

              <Button
                onClick={() => setView('hero')}
                size="lg"
                className="bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-semibold"
              >
                Return to Home
              </Button>
            </div>
          </div>
        </section>
      )}

      {view === 'login' && (
        <section className="section-spacing">
          <div className="container-custom max-w-md mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-[#00BFFF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-[#00BFFF]" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl mb-4">
                  Parent & Admin Login
                </h2>
                <p className="text-foreground/70">
                  Secure access to survey results and analytics
                </p>
              </div>

              <form onSubmit={handleDashboardLogin} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-base font-semibold mb-2 block">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="py-4"
                  />
                </div>

                <div>
                  <Label htmlFor="password" className="text-base font-semibold mb-2 block">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    placeholder="•••••••••"
                    className="py-4"
                  />
                </div>

                <div>
                  <Label htmlFor="role" className="text-base font-semibold mb-2 block">
                    Role
                  </Label>
                  <select
                    id="role"
                    required
                    className="w-full px-4 py-4 border-2 border-border rounded-xl focus:outline-none focus:border-[#00BFFF]"
                  >
                    <option value="">Select your role</option>
                    <option value="parent">Parent</option>
                    <option value="admin">School Administrator</option>
                    <option value="gta">GTA Administrator</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-semibold text-lg py-4 mt-6"
                >
                  <LogIn className="w-5 h-5 mr-2" />
                  Secure Login
                </Button>
              </form>

              <div className="mt-6 text-center">
                <Button
                  variant="outline"
                  onClick={() => setView('hero')}
                  className="border-2 border-border w-full"
                >
                  Cancel
                </Button>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-foreground/70">
                <p className="font-semibold text-yellow-900 mb-1">
                  🔐 Secure Authentication
                </p>
                <p>
                  Login requires school-issued invitation or registered account. Contact support if you need access.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {view === 'dashboard' && (
        <section className="section-spacing">
          <div className="container-custom max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#00BFFF]/20 rounded-full px-4 py-2 mb-4">
                    <Eye className="w-4 h-4 text-[#00BFFF]" />
                    <span className="text-[#00BFFF] font-semibold text-sm">Administrator Dashboard</span>
                  </div>
                  <h2 className="font-display font-bold text-3xl md:text-4xl">
                    Survey Analytics
                  </h2>
                  <p className="text-foreground/70 mt-2">
                    Anonymized aggregate data overview
                  </p>
                </div>

                <Button
                  variant="outline"
                  onClick={() => setView('hero')}
                  className="border-2 border-border"
                >
                  Logout
                </Button>
              </div>

              {/* Risk Level Overview */}
              <div className="mb-10">
                <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-[#00BFFF]" />
                  Risk Level Distribution
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {riskLevels.map((level, index) => (
                    <div key={index} className={`${level.bgColor} border border-white rounded-2xl p-6 text-center`}>
                      <div className={`text-4xl font-bold ${level.color} mb-2`}>
                        {level.percentage}%
                      </div>
                      <div className="text-lg font-semibold text-foreground">{level.level}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[
                  { label: 'Total Responses', value: '1,247', change: '+12%', positive: true },
                  { label: 'Bullying Reports', value: '23%', change: '-5%', positive: false },
                  { label: 'High Screen Time', value: '38%', change: '+3%', positive: false },
                  { label: 'Emotional Impact', value: '41%', change: '-8%', positive: true },
                ].map((metric, index) => (
                  <div key={index} className="bg-slate-50 rounded-2xl p-6">
                    <div className="text-sm text-foreground/70 mb-2">{metric.label}</div>
                    <div className="text-3xl font-bold text-foreground mb-2">{metric.value}</div>
                    <div className={`text-sm ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.change} from last month
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="bg-slate-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-lg mb-4">Screen Time Distribution</h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Less than 2 hours', value: 28, color: 'bg-green-400' },
                      { label: '2–4 hours', value: 42, color: 'bg-blue-400' },
                      { label: '4–6 hours', value: 22, color: 'bg-yellow-400' },
                      { label: '6+ hours', value: 8, color: 'bg-red-400' },
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-2 text-sm">
                          <span>{item.label}</span>
                          <span className="font-semibold">{item.value}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3">
                          <div 
                            className={`${item.color} h-full rounded-full transition-all duration-500`}
                            style={{ width: `${item.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-lg mb-4">Bullying Exposure</h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Never', value: 35, color: 'bg-green-400' },
                      { label: 'Sometimes', value: 40, color: 'bg-yellow-400' },
                      { label: 'Often', value: 18, color: 'bg-orange-400' },
                      { label: 'Almost every day', value: 7, color: 'bg-red-400' },
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-2 text-sm">
                          <span>{item.label}</span>
                          <span className="font-semibold">{item.value}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3">
                          <div 
                            className={`${item.color} h-full rounded-full transition-all duration-500`}
                            style={{ width: `${item.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* School Risk Heatmap */}
              <div className="bg-slate-50 rounded-2xl p-6 mb-10">
                <h4 className="font-semibold text-lg mb-4">School Risk Heatmap</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {['Washington HS', 'Lincoln MS', 'Jefferson HS', 'Roosevelt HS', 'Central MS', 'Oak Ridge HS'].map((school, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 border-2 border-border">
                      <div className="text-sm font-semibold mb-2 truncate">{school}</div>
                      <div className="text-xs text-foreground/60 mb-2">Responses: {Math.floor(Math.random() * 100 + 50)}</div>
                      <div className={`w-full rounded-full h-2 ${index % 3 === 0 ? 'bg-red-400' : index % 3 === 1 ? 'bg-yellow-400' : 'bg-green-400'}`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="flex-1 bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-semibold">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Export Full Report
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-[#00BFFF] to-[#06b6d4] hover:opacity-90 text-white font-semibold">
                  <Users className="w-5 h-5 mr-2" />
                  View School Details
                </Button>
                <Button variant="outline" className="border-2 border-border">
                  Download CSV
                </Button>
              </div>
            </div>

            <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl text-sm text-foreground/70">
              <p className="font-semibold text-blue-900 mb-2">
                🔒 Data Privacy Notice
              </p>
              <p>
                All data displayed is anonymized and aggregated. Individual student responses are never shown without explicit parental consent. Access is logged and secured.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Engagement;