import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  MessageSquare,
  Users,
  Palette,
  Building,
  Code,
  TrendingUp,
  UserCheck,
  Settings,
  Play,
  Menu,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 px-4 lg:px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4 lg:space-x-8">
            <div className="font-bold text-lg lg:text-xl">TheySaid</div>
            <nav className="hidden lg:flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Home
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Product Overview
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Resources
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Pricing
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Contact
              </a>
            </nav>
          </div>
          <div className="flex items-center space-x-2 lg:space-x-4">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
              Login
            </Button>
            <Button size="sm" className="text-xs lg:text-sm">
              Get Started - Free
            </Button>
            <Button variant="ghost" size="sm" className="lg:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 lg:px-6 py-8 lg:py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 mb-6">
            <Badge variant="secondary" className="bg-orange-100 text-orange-700 text-xs">
              🔥 Trending now
            </Badge>
            <Badge variant="secondary" className="bg-red-100 text-red-700 text-xs">
              ❤️ Loved by teams
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Don't create a survey.
            <br />
            <span className="text-black">Start a conversation</span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-600 mb-6 lg:mb-8 px-4">
            10x your insights with AI surveys and interviews
          </p>

          <Button
            size="lg"
            className="bg-red-500 hover:bg-red-600 text-white px-6 lg:px-8 py-2 lg:py-3 w-full sm:w-auto"
          >
            Get started for free
          </Button>

          <p className="text-sm text-gray-500 mt-2">No credit card required</p>
        </div>

        {/* Hero Image/Demo */}
        <div className="max-w-4xl mx-auto mt-8 lg:mt-12">
          <div className="bg-white rounded-lg shadow-lg p-3 lg:p-6">
            <div className="bg-gray-900 rounded-lg p-4 lg:p-6 text-white relative overflow-hidden">
              <div className="absolute top-2 lg:top-4 left-2 lg:left-4">
                <Badge className="bg-white text-black text-xs">Post-onboarding survey</Badge>
              </div>
              <div className="mt-6 lg:mt-8">
                <h3 className="text-sm lg:text-lg font-semibold mb-4">
                  Why do people stop using the product after they've signed up?
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                  <div>
                    <h4 className="font-medium mb-2 text-sm lg:text-base">AI Insights (4)</h4>
                    <div className="space-y-2 text-xs lg:text-sm">
                      <div className="bg-gray-800 rounded p-2">Complex onboarding process</div>
                      <div className="bg-gray-800 rounded p-2">Lack of clear value proposition</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-sm lg:text-base">All Responses</h4>
                    <div className="text-xs lg:text-sm text-gray-300">
                      <p>I couldn't figure out where to start. The interface felt overwhelming...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Logos */}
        <div className="max-w-4xl mx-auto mt-8 lg:mt-12">
          <div className="grid grid-cols-4 lg:flex lg:items-center lg:justify-center gap-4 lg:space-x-8 lg:gap-0 opacity-60">
            <div className="text-xs lg:text-sm font-medium text-center">Liveblocks</div>
            <div className="text-xs lg:text-sm font-medium text-center">Supabase</div>
            <div className="text-xs lg:text-sm font-medium text-center">Vercel</div>
            <div className="text-xs lg:text-sm font-medium text-center">Sumo Logic</div>
            <div className="text-xs lg:text-sm font-medium text-center">Elements</div>
            <div className="text-xs lg:text-sm font-medium text-center">Rill</div>
            <div className="text-xs lg:text-sm font-medium text-center">Comply</div>
            <div className="text-xs lg:text-sm font-medium text-center">Kin</div>
          </div>
        </div>
      </section>

      {/* Iceberg Section */}
      <section className="px-4 lg:px-6 py-8 lg:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-b from-blue-100 to-pink-200 rounded-2xl p-6 lg:p-8 relative overflow-hidden min-h-[300px] lg:min-h-[400px]">
            <div className="relative z-10">
              <div className="absolute top-4 lg:top-8 left-4 lg:left-8 text-xs lg:text-sm font-medium">
                Their feedback
              </div>
              <div className="absolute bottom-4 lg:bottom-8 left-4 lg:left-8 text-xs lg:text-sm font-medium">
                Their honest thoughts
              </div>
              <div className="absolute top-4 lg:top-8 right-4 lg:right-8">
                <Badge className="bg-white text-black text-xs">THEYSAID</Badge>
              </div>
              <div className="absolute bottom-4 lg:bottom-8 right-4 lg:right-8 bg-white rounded-lg p-3 lg:p-4 max-w-[200px] lg:max-w-xs">
                <p className="font-semibold text-gray-900 text-sm lg:text-base">We don't just give you the tip</p>
              </div>
            </div>
            <div className="flex justify-center items-center h-48 lg:h-64">
              <div className="w-24 h-24 lg:w-32 lg:h-32 bg-white rounded-full opacity-80"></div>
            </div>
          </div>

          <div className="text-center mt-6 lg:mt-8">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">All your feedback, in one place</h2>

            <div className="grid grid-cols-4 lg:flex lg:items-center lg:justify-center gap-4 lg:space-x-8 lg:gap-0 mt-6 lg:mt-8">
              <div className="flex flex-col items-center space-y-2">
                <MessageSquare className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Marketing</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Users className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Product</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Palette className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Design</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Building className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Founders</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Code className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Engineering</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <TrendingUp className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Sales</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <UserCheck className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">HR</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Settings className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="text-xs text-gray-600">Operations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Interface Section */}
      <section className="px-4 lg:px-6 py-8 lg:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Card className="bg-pink-50 border-pink-200">
              <CardContent className="p-4 lg:p-6">
                <h3 className="font-semibold text-gray-900 mb-3 lg:mb-4">Sales</h3>
                <p className="text-sm text-gray-600 mb-3 lg:mb-4">
                  These are prospects who very almost every step—helping sales teams are more by understanding customer
                  objections, improving conversion rates.
                </p>
                <div className="space-y-2">
                  <div className="text-xs text-green-600">✓ List customer interviews</div>
                  <div className="text-xs text-green-600">✓ Collect sales forms</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-start space-x-3">
                  <MessageSquare className="w-5 h-5 text-gray-600 mt-1 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 mb-2 text-sm lg:text-base">
                      What problem did you want to solve when you bought our product?
                    </p>
                    <Input placeholder="Just a quick response..." className="mb-4 text-sm" />
                    <Button size="sm" className="bg-gray-600 hover:bg-gray-700 w-full sm:w-auto">
                      Submit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 lg:px-6 py-8 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 lg:mb-8">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 lg:mb-0">
              See what our customers had to say.
            </h2>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                ←
              </Button>
              <Button variant="outline" size="sm">
                →
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            <Card>
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="w-8 h-8 lg:w-10 lg:h-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>AF</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm lg:text-base">Alex Foster</p>
                    <p className="text-xs lg:text-sm text-gray-600">Head of Product</p>
                  </div>
                </div>
                <p className="text-xs lg:text-sm text-gray-600">
                  "Implementing TheySaid has led to a 15% increase in qualified leads from our existing customers in
                  just a few months while reducing churn. The results speak for themselves."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="w-8 h-8 lg:w-10 lg:h-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>SM</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm lg:text-base">Sarah Mitchell</p>
                    <p className="text-xs lg:text-sm text-gray-600">Co-Founder & CEO at Recruiters</p>
                  </div>
                </div>
                <p className="text-xs lg:text-sm text-gray-600">
                  "Integrating TheySaid has been a game-changer for our team. It's like having a customer expert with an
                  increase in guest satisfaction since its implementation."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="w-8 h-8 lg:w-10 lg:h-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>DK</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm lg:text-base">David Kim</p>
                    <p className="text-xs lg:text-sm text-gray-600">VP Marketing @ Co</p>
                  </div>
                </div>
                <p className="text-xs lg:text-sm text-gray-600">
                  "Since we TheySaid it comes up with such great ideas and recommendations! There are questions that our
                  teams really want to know and discussed internally a lot. I'm impressed!"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="px-4 lg:px-6 py-8 lg:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-8 lg:mb-12">
            Not your grandpa's survey tool
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-6 lg:space-y-8">
              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">AI survey setup</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">
                  Type in what you want to learn about what you want to understand and we'll create the perfect survey
                  for you.
                </p>
              </div>

              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">AI action items</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">
                  AI reviews your survey and responses and gives you what to take action. Such as the action items.
                </p>
              </div>

              <Card className="bg-purple-50 border-purple-200 p-4 lg:p-6">
                <div className="space-y-3">
                  <div className="text-sm">📊 Survey insights and recommendations</div>
                  <div className="text-sm">🎯 Action items based on responses</div>
                  <div className="text-sm">📈 Performance tracking</div>
                </div>
              </Card>
            </div>

            <div className="space-y-6 lg:space-y-8">
              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">AI insights</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">
                  As soon as responses come in, AI analyzes them and provides insights and insights that would take your
                  attention.
                </p>
              </div>

              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">AI conversations</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">
                  Turn your with AI as they answer your questions, providing an authentic and detailed experience.
                </p>
              </div>

              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-xs lg:text-sm pr-2">
                    What's the biggest thing keeping prospects from understanding our product?
                  </span>
                  <Badge variant="secondary" className="flex-shrink-0">
                    NEW
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-xs lg:text-sm pr-2">
                    What's the biggest thing keeping prospects from understanding our product?
                  </span>
                  <Badge variant="secondary" className="flex-shrink-0">
                    NEW
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-xs lg:text-sm pr-2">How likely are they to recommend us?</span>
                  <Badge variant="secondary" className="flex-shrink-0">
                    NEW
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="text-xs lg:text-sm pr-2">Why didn't you move forward with us?</span>
                  <Badge variant="secondary" className="flex-shrink-0">
                    NEW
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="px-4 lg:px-6 py-8 lg:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Connect with your workflow tools</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-8 lg:mt-12">
            <div className="flex items-center justify-center">
              <div className="text-blue-600 font-semibold text-sm lg:text-base">Salesforce</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-purple-600 font-semibold text-sm lg:text-base">Slack</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-orange-600 font-semibold text-sm lg:text-base">HubSpot</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-green-600 font-semibold text-sm lg:text-base">Zendesk</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-gray-600 font-semibold text-sm lg:text-base">Notion</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-blue-500 font-semibold text-sm lg:text-base">Mailchimp</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-orange-500 font-semibold text-sm lg:text-base">Calendly</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-blue-600 font-semibold text-sm lg:text-base">Dropbox</div>
            </div>
          </div>

          <p className="text-gray-500 mt-6 lg:mt-8 text-sm">Coming soon</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-6 lg:mt-8 opacity-50">
            <div className="text-gray-400 text-sm">Zapier</div>
            <div className="text-gray-400 text-sm">Make</div>
            <div className="text-gray-400 text-sm">Airtable</div>
            <div className="text-gray-400 text-sm">Intercom</div>
          </div>
        </div>
      </section>

      {/* AI Insights Section */}
      <section className="px-4 lg:px-6 py-8 lg:py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-4 lg:mb-6">
                Double the insights in half the time with AI Conversations
              </h2>
              <Button className="bg-pink-500 hover:bg-pink-600 w-full sm:w-auto">
                <Play className="w-4 h-4 mr-2" />
                Watch demo
              </Button>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg p-4 lg:p-6">
              <div className="space-y-3 lg:space-y-4">
                <div className="bg-white/20 rounded p-2 lg:p-3 text-xs lg:text-sm">AI analyzing responses...</div>
                <div className="bg-white/20 rounded p-2 lg:p-3 text-xs lg:text-sm">Generating insights...</div>
                <div className="bg-white/20 rounded p-2 lg:p-3 text-xs lg:text-sm">Creating action items...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Grid */}
      <section className="px-4 lg:px-6 py-8 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              AI unlocks insights you can't get any other way
            </h2>
            <p className="text-gray-600 text-sm lg:text-base">Collect your feedback while chatting with AI</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 lg:gap-4 mb-8 lg:mb-12">
            <Button variant="outline" className="justify-center bg-transparent text-xs lg:text-sm">
              AI Surveys
            </Button>
            <Button variant="outline" className="justify-center bg-transparent text-xs lg:text-sm">
              AI Interviews
            </Button>
            <Button variant="outline" className="justify-center bg-transparent text-xs lg:text-sm">
              AI Forms
            </Button>
            <Button variant="outline" className="justify-center bg-transparent text-xs lg:text-sm">
              AI User Tests
            </Button>
            <Button
              variant="outline"
              className="justify-center bg-transparent text-xs lg:text-sm col-span-2 lg:col-span-1"
            >
              AI Polls
            </Button>
          </div>

          <Card className="p-4 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div>
                <h3 className="text-lg lg:text-xl font-semibold mb-4">AI Pulses</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">
                  Take the pulse of employees and customers along their journey with you to detect problems or
                  opportunities by asking only.
                </p>
                <Button className="bg-red-500 hover:bg-red-600 w-full sm:w-auto">Get Started Free →</Button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 lg:p-6">
                <div className="space-y-3 lg:space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs lg:text-sm pr-2">
                      Hey there, quick check-in! On the biggest of 10, how likely are you to recommend us?
                    </span>
                    <Badge className="flex-shrink-0">NEW</Badge>
                  </div>
                  <div className="text-xs text-gray-500">This is going to be fun!</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-4 lg:px-6 py-8 lg:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="lg:col-span-1">
              <h3 className="font-bold text-lg mb-4">TheySaid</h3>
              <p className="text-sm text-gray-600 mb-4">
                TheySaid recommends creative solutions for your existing surveys and helps you create new ones to get
                better insights from your customers.
              </p>
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Join Newsletter</h4>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <Input placeholder="Email" className="flex-1 text-sm" />
                  <Button className="bg-red-500 hover:bg-red-600 w-full sm:w-auto">Join now</Button>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Overview</div>
                <div>Features</div>
                <div>Solutions</div>
                <div>Tutorials</div>
                <div>Pricing</div>
                <div>Releases</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Blog</div>
                <div>Newsletter</div>
                <div>Events</div>
                <div>Help center</div>
                <div>Tutorials</div>
                <div>Support</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Pages</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Home</div>
                <div>About</div>
                <div>Contact</div>
                <div>Blog</div>
                <div>Partners</div>
                <div>News</div>
                <div>Team</div>
                <div>Careers</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
