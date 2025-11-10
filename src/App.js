import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Menu, X, Phone, Mail, Facebook, Twitter, Linkedin, Instagram, 
  MapPin, Clock, MessageSquare, Send, FileText, Scale, Brain, TrendingUp, BarChart3, 
  Search, Upload, Download, Calendar, Bell, Shield, Users, Settings, BookOpen, Mic,
  FileCheck, GitCompare, Lightbulb, Activity, Zap, Database, Lock, Cloud
} from 'lucide-react';

const SmartLawyerApp = () => {
  // Existing state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // AI Chatbot state
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hello! I'm your AI Legal Assistant. I can help you with:\n• Summarizing legal cases\n• Answering legal questions\n• Analyzing documents\n• Generating legal memos\n• And much more!\n\nHow can I assist you today?", 
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // chat, documents, cases, analytics
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const messagesEndRef = useRef(null);

  // Dashboard state
  const [dashboardStats, setDashboardStats] = useState({
    openCases: 47,
    closedCases: 156,
    summarizedCases: 89,
    successRate: 73
  });

  // Voice recognition state
  const [isListening, setIsListening] = useState(false);

  // Existing data
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&h=600&fit=crop',
      title: 'AI-Powered Legal Solutions',
      subtitle: 'Advanced Legal Intelligence at Your Fingertips'
    },
    {
      image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&h=600&fit=crop',
      title: 'Automated Legal Analysis',
      subtitle: '24/7 AI Assistant for Legal Professionals'
    },
    {
      image: 'https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=1200&h=600&fit=crop',
      title: 'Smart Case Management',
      subtitle: 'Predict Outcomes with AI-Powered Analytics'
    },
    {
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=600&fit=crop',
      title: 'Intelligent Document Processing',
      subtitle: 'Extract Insights from Legal Documents Instantly'
    }
  ];

  const practiceAreas = [
    {
      title: 'Personal Injury',
      description: 'AI-powered case analysis with 73% success prediction accuracy.',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop'
    },
    {
      title: 'Corporate Law',
      description: 'Automated contract analysis and smart legal compliance checking.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop'
    },
    {
      title: 'Family Law',
      description: 'Intelligent case classification and outcome prediction system.',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop'
    },
    {
      title: 'Criminal Defense',
      description: 'AI analysis of case precedents with smart defense suggestions.',
      image: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=400&h=300&fit=crop'
    },
    {
      title: 'Real Estate Law',
      description: 'Automated document processing and smart contract generation.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
    },
    {
      title: 'Administrative Law',
      description: 'NLP-powered legal text analysis and memo generation.',
      image: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?w=400&h=300&fit=crop'
    }
  ];

  // AI Features showcase
  const aiFeatures = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Case Summarization',
      description: 'Automatically extract key points, claims, and rulings from lengthy legal documents',
      category: 'Core'
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI Legal Responses',
      description: 'Get intelligent suggestions for defense briefs based on similar case precedents',
      category: 'Core'
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Legal Q&A Engine',
      description: 'Ask questions in natural language and get instant answers with legal references',
      category: 'Core'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Document Analysis',
      description: 'Extract names, dates, clauses, and evidence from PDF and Word files',
      category: 'AI-Powered'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Outcome Prediction',
      description: 'Predict case success probability based on historical data and precedents',
      category: 'AI-Powered'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Case Classification',
      description: 'Automatically classify cases by type and identify judicial authority',
      category: 'AI-Powered'
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: 'NLP Text Analysis',
      description: 'Identify strengths, weaknesses, and contradictions in legal documents',
      category: 'AI-Powered'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Smart Memo Generator',
      description: 'Generate legal memo drafts automatically from case details',
      category: 'Interactive'
    },
    {
      icon: <GitCompare className="w-8 h-8" />,
      title: 'Case Comparison',
      description: 'Compare multiple cases to highlight differences in rulings and legal grounds',
      category: 'Interactive'
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Precedent Search',
      description: 'AI-powered search engine to find relevant cases with different legal wording',
      category: 'Interactive'
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Admin Dashboard',
      description: 'Comprehensive statistics and performance tracking for your legal practice',
      category: 'Management'
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: 'Smart Notifications',
      description: 'Automated alerts for hearing dates and memo deadlines via email/WhatsApp',
      category: 'Management'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Role-Based Access',
      description: 'Granular permissions for lawyers, consultants, interns, and managers',
      category: 'Management'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Data Security',
      description: 'End-to-end encryption and GDPR/NDMO compliance',
      category: 'Security'
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'Cloud Integration',
      description: 'Seamless sync with Google Drive, SharePoint, Dropbox, and internal NAS',
      category: 'Integration'
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: 'Voice Assistant',
      description: 'Speak naturally to request case summaries and legal information',
      category: 'Future'
    }
  ];

  const testimonials = [
    {
      text: 'The AI case prediction feature helped us win cases with 85% accuracy. Absolutely game-changing!',
      author: 'Sarah Mitchell',
      role: 'Senior Partner, Mitchell & Associates'
    },
    {
      text: 'Document analysis saves us 15 hours per week. The NLP features are incredibly accurate.',
      author: 'Michael Chen',
      role: 'Corporate Lawyer'
    },
    {
      text: 'Smart memo generation cut our preparation time in half. Best legal tech investment ever.',
      author: 'John Anderson',
      role: 'Criminal Defense Attorney'
    }
  ];

  const stats = [
    { number: '20', label: 'Years of Experience', description: 'AI-Enhanced Legal Practice' },
    { number: '987', label: 'Trusted Clients', description: 'With Smart AI Solutions' },
    { number: '2456', label: 'Successful Cases', description: 'AI-Predicted & Won' },
    { number: '89%', label: 'Prediction Accuracy', description: 'ML-Powered Analytics' }
  ];

  // Sample cases for demonstration
  const sampleCases = [
    {
      id: 1,
      title: 'Commercial Breach of Contract',
      type: 'Commercial',
      status: 'Open',
      plaintiff: 'ABC Corporation',
      defendant: 'XYZ Industries',
      successProbability: 73,
      lastUpdate: '2025-11-08',
      summary: 'Contract dispute regarding delivery terms and payment obligations'
    },
    {
      id: 2,
      title: 'Personal Injury - Traffic Accident',
      type: 'Personal Injury',
      status: 'Open',
      plaintiff: 'Jane Smith',
      defendant: 'Insurance Co.',
      successProbability: 81,
      lastUpdate: '2025-11-07',
      summary: 'Seeking compensation for injuries sustained in automobile accident'
    },
    {
      id: 3,
      title: 'Employment Discrimination',
      type: 'Labor',
      status: 'Closed',
      plaintiff: 'Multiple Employees',
      defendant: 'Tech Corp',
      successProbability: 67,
      lastUpdate: '2025-10-15',
      summary: 'Wrongful termination and workplace discrimination claims'
    }
  ];

  // Auto-advance carousels
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate AI responses
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const botResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 1500);
  };

  // AI Response Generator (enhanced with legal context)
  const generateAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('summarize') || input.includes('summary')) {
      return `I can help you summarize legal cases. Please upload the document or provide case details, and I'll extract:\n\n• Key parties (Plaintiff, Defendant)\n• Claims and counterclaims\n• Important dates and events\n• Previous rulings\n• Current status\n\nWould you like to upload a document now?`;
    }
    
    if (input.includes('predict') || input.includes('probability') || input.includes('outcome')) {
      return `Based on our AI analysis of 10,000+ similar cases, I can predict case outcomes with 89% accuracy.\n\nFor this analysis, I'll need:\n1. Case type (Commercial, Criminal, Family, etc.)\n2. Key facts and evidence\n3. Jurisdiction and court level\n4. Similar precedents\n\nThe prediction includes:\n• Success probability percentage\n• Key factors affecting outcome\n• Recommended legal strategies\n• Similar case references`;
    }
    
    if (input.includes('contract') || input.includes('breach')) {
      return `📋 Contract Law Information:\n\n**Breach of Contract** occurs when one party fails to fulfill contractual obligations.\n\n**Types:**\n• Material Breach (fundamental)\n• Minor Breach (partial)\n• Anticipatory Breach (before due date)\n\n**Remedies:**\n1. Damages (compensatory, consequential, punitive)\n2. Specific Performance\n3. Contract Rescission\n4. Restitution\n\n**Penalty:** Varies based on:\n- Contract terms\n- Actual damages\n- Jurisdiction\n- Type of contract\n\nWould you like me to analyze a specific contract?`;
    }
    
    if (input.includes('tenant') || input.includes('lease') || input.includes('rent')) {
      return `🏠 Tenant Rights Information:\n\n**Early Termination:**\nYes, tenants may terminate lease early under these conditions:\n\n1. **Legal Grounds:**\n   • Landlord breach (repairs, habitability)\n   • Domestic violence situations\n   • Military deployment\n   • Health/safety violations\n\n2. **Contractual Terms:**\n   • Early termination clause\n   • Notice period requirements\n   • Penalty fees\n\n3. **Negotiated Exit:**\n   • Mutual agreement\n   • Finding replacement tenant\n   • Payment of remaining rent\n\n**Reference:** Civil Code Article 563-567 (Real Estate Law)\n\nWould you like me to review your specific lease agreement?`;
    }
    
    if (input.includes('document') || input.includes('analyze') || input.includes('pdf')) {
      return `📄 Document Analysis Capabilities:\n\nI can analyze:\n• PDF files\n• Word documents (.docx)\n• Scanned documents (OCR)\n• Legal contracts\n• Court rulings\n• Legal memos\n\n**Extraction Features:**\n✓ Names and entities\n✓ Dates and deadlines\n✓ Legal clauses\n✓ Evidence references\n✓ Obligations and rights\n✓ Contradictions detection\n\n**NLP Analysis:**\n✓ Sentiment analysis\n✓ Strength/weakness identification\n✓ Ambiguity detection\n✓ Precedent matching\n\nClick "Documents" tab to upload files!`;
    }
    
    if (input.includes('memo') || input.includes('draft') || input.includes('generate')) {
      return `✍️ Legal Memo Generator\n\nI can generate professional memos for:\n\n1. **Types:**\n   • Appeal memos\n   • Response to lawsuit\n   • Objection statements\n   • Legal opinions\n   • Client advisories\n\n2. **Information Needed:**\n   • Case details\n   • Parties involved\n   • Legal issues\n   • Desired outcome\n   • Jurisdiction\n\n3. **Output Format:**\n   • Standard legal format\n   • Customizable templates\n   • Citation-ready\n   • Editable Word format\n\nReady to generate a memo? Provide the case details!`;
    }
    
    if (input.includes('compare') || input.includes('similar case')) {
      return `⚖️ Case Comparison Tool\n\nI can compare multiple cases to identify:\n\n**Analysis Points:**\n• Differences in rulings\n• Varying legal grounds\n• Success factors\n• Judicial reasoning\n• Precedent application\n\n**Useful For:**\n✓ Standardizing responses\n✓ Finding patterns\n✓ Strategy development\n✓ Precedent analysis\n✓ Risk assessment\n\nProvide case IDs or descriptions to start comparison!`;
    }
    
    if (input.includes('search') || input.includes('precedent') || input.includes('case law')) {
      return `🔍 AI-Powered Precedent Search\n\nOur intelligent search engine can find relevant cases even with different legal wording.\n\n**Features:**\n• Semantic search (meaning-based)\n• Natural language queries\n• Cross-jurisdiction search\n• Similar fact patterns\n• Authority ranking\n\n**Try asking:**\n"Find cases about employment discrimination in tech companies"\n"Show precedents for contract breaches in construction"\n"Search wrongful termination cases from 2020-2025"\n\nWhat would you like to search for?`;
    }
    
    if (input.includes('hello') || input.includes('hi') || input.includes('help')) {
      return `Hello! I'm your AI Legal Assistant powered by advanced NLP and machine learning.\n\n**I can help with:**\n\n📊 **Core Features:**\n• Summarize legal cases\n• Answer legal questions\n• Suggest responses for similar cases\n\n🤖 **AI Features:**\n• Analyze legal documents\n• Predict case outcomes\n• Classify cases automatically\n• NLP text analysis\n\n📝 **Interactive Tools:**\n• Generate legal memos\n• Compare multiple cases\n• Smart precedent search\n\n📈 **Management:**\n• Dashboard analytics\n• Smart notifications\n• Team collaboration\n\nWhat would you like to do today?`;
    }
    
    return `I understand you're asking about "${userInput}". I'm analyzing this with my legal AI engine...\n\nBased on my knowledge base of 50,000+ cases and legal precedents, I can provide detailed information about:\n\n• Legal principles and precedents\n• Case analysis and predictions\n• Document review and extraction\n• Legal strategy recommendations\n\nCould you provide more specific details so I can give you the most accurate legal assistance?\n\nYou can also:\n1. Upload documents for analysis\n2. View the dashboard for case insights\n3. Generate legal memos\n4. Compare similar cases`;
  };

  // Voice recognition handler
  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        setInputMessage("What is the penalty for breach of contract?");
        setIsListening(false);
      }, 2000);
    }
  };

  // File upload handler
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map((file, index) => ({
      id: uploadedFiles.length + index + 1,
      name: file.name,
      size: (file.size / 1024).toFixed(2) + ' KB',
      type: file.type,
      status: 'Processing',
      uploadDate: new Date().toLocaleDateString()
    }));
    
    setUploadedFiles([...uploadedFiles, ...newFiles]);
    
    // Simulate processing
    setTimeout(() => {
      setUploadedFiles(prev => prev.map(f => 
        newFiles.find(nf => nf.id === f.id) ? { ...f, status: 'Analyzed' } : f
      ));
      
      // Add analysis result to chat
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: `✅ Document Analysis Complete!\n\n**${newFiles[0].name}**\n\n**Extracted Information:**\n• Parties: ABC Corp vs. XYZ Ltd.\n• Date: November 8, 2025\n• Type: Commercial Contract\n• Key Clauses: 7 identified\n• Obligations: 12 extracted\n• Potential Issues: 2 ambiguities detected\n\n**AI Insights:**\n- Success Probability: 76%\n- Similar Cases: 34 found\n- Recommended Action: Review clause 5.3\n\nWould you like a detailed analysis report?`,
        sender: 'bot',
        timestamp: new Date()
      }]);
    }, 3000);
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-3">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="mailto:info@smartlawyer.com" className="flex items-center hover:text-blue-200 transition">
              <Mail size={16} className="mr-2" />
              info@smartlawyer.com
            </a>
            <a href="tel:+1234567890" className="flex items-center hover:text-blue-200 transition">
              <Phone size={16} className="mr-2" />
              +1 (234) 567-890
            </a>
          </div>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <a href="#" className="hover:text-blue-200 transition"><Facebook size={18} /></a>
            <a href="#" className="hover:text-blue-200 transition"><Twitter size={18} /></a>
            <a href="#" className="hover:text-blue-200 transition"><Linkedin size={18} /></a>
            <a href="#" className="hover:text-blue-200 transition"><Instagram size={18} /></a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-3xl font-bold text-blue-900 flex items-center">
              <Scale className="mr-2" />
              Smart Lawyer AI
            </div>
            <nav className="hidden lg:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-900 font-medium transition">Home</a>
              <a href="#ai-features" className="text-gray-700 hover:text-blue-900 font-medium transition">AI Features</a>
              <a href="#practice" className="text-gray-700 hover:text-blue-900 font-medium transition">Practice Areas</a>
              <a href="#cases" className="text-gray-700 hover:text-blue-900 font-medium transition">Case Studies</a>
              <a href="#dashboard" className="text-gray-700 hover:text-blue-900 font-medium transition">Dashboard</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium transition">Contact</a>
            </nav>
            <div className="hidden lg:block">
              <input
                type="search"
                placeholder="Search legal topics..."
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
          {mobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t">
              <div className="flex flex-col space-y-3">
                <a href="#home" className="text-gray-700 hover:text-blue-900 font-medium">Home</a>
                <a href="#ai-features" className="text-gray-700 hover:text-blue-900 font-medium">AI Features</a>
                <a href="#practice" className="text-gray-700 hover:text-blue-900 font-medium">Practice Areas</a>
                <a href="#cases" className="text-gray-700 hover:text-blue-900 font-medium">Case Studies</a>
                <a href="#dashboard" className="text-gray-700 hover:text-blue-900 font-medium">Dashboard</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium">Contact</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Carousel */}
      <section id="home" className="relative h-96 md:h-[500px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-700/70 flex items-center justify-center">
              <div className="text-center text-white px-4 max-w-4xl">
                <div className="flex items-center justify-center mb-4">
                  <Brain className="w-16 h-16 mr-4" />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-6">{slide.subtitle}</p>
                <button 
                  onClick={() => setChatOpen(true)}
                  className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-flex items-center"
                >
                  <MessageSquare className="mr-2" />
                  Try AI Assistant Now
                </button>
              </div>
            </div>
          </div>
        ))}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 p-2 rounded-full transition">
          <ChevronLeft size={32} className="text-blue-900" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 p-2 rounded-full transition">
          <ChevronRight size={32} className="text-blue-900" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'}`}
            />
          ))}
        </div>
      </section>

      {/* AI Features Showcase - NEW SECTION */}
      <section id="ai-features" className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Brain className="w-12 h-12 text-blue-900" />
            </div>
            <h2 className="text-4xl font-bold text-blue-900 mb-4">25+ AI-Powered Legal Features</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Advanced artificial intelligence and machine learning capabilities designed specifically for legal professionals
            </p>
          </div>

          {/* Feature Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {aiFeatures.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition group">
                <div className="text-blue-900 mb-4 group-hover:scale-110 transition">
                  {feature.icon}
                </div>
                <div className="text-xs font-semibold text-blue-600 mb-2">{feature.category}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white">
              <TrendingUp className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">89% Accuracy</h3>
              <p className="text-blue-100">AI-powered case outcome predictions based on 10,000+ analyzed precedents</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-2xl text-white">
              <Zap className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">15 Hours Saved</h3>
              <p className="text-purple-100">Average weekly time savings with automated document analysis and memo generation</p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-2xl text-white">
              <Shield className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">100% Secure</h3>
              <p className="text-green-100">End-to-end encryption with GDPR compliance and role-based access control</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section - NEW */}
      <section id="dashboard" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Intelligent Legal Dashboard</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real-time analytics and insights for your legal practice
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <FileText className="w-8 h-8" />
                <Activity className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.openCases}</div>
              <div className="text-blue-100">Open Cases</div>
              <div className="mt-4 text-sm text-blue-100">↑ 12% from last month</div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <FileCheck className="w-8 h-8" />
                <TrendingUp className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.closedCases}</div>
              <div className="text-green-100">Closed Cases</div>
              <div className="mt-4 text-sm text-green-100">↑ 8% success rate</div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Brain className="w-8 h-8" />
                <BarChart3 className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.summarizedCases}</div>
              <div className="text-purple-100">AI Summaries</div>
              <div className="mt-4 text-sm text-purple-100">This month</div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Scale className="w-8 h-8" />
                <TrendingUp className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.successRate}%</div>
              <div className="text-orange-100">Success Rate</div>
              <div className="mt-4 text-sm text-orange-100">AI predictions</div>
            </div>
          </div>

          {/* Case Management Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center">
                <Database className="mr-2" />
                Recent Cases - AI Analysis
              </h3>
              <button className="bg-blue-700 px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center text-sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload New Case
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Case</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">AI Prediction</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Update</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sampleCases.map((case_) => (
                    <tr key={case_.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{case_.title}</div>
                        <div className="text-sm text-gray-500">{case_.plaintiff} vs {case_.defendant}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {case_.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          case_.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {case_.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${
                                case_.successProbability > 75 ? 'bg-green-500' : 
                                case_.successProbability > 60 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${case_.successProbability}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold">{case_.successProbability}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{case_.lastUpdate}</td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => setSelectedCase(case_)}
                          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">AI-Enhanced Practice Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every practice area enhanced with artificial intelligence and machine learning
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition group">
                <div className="relative">
                  <img src={area.image} alt={area.title} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute top-4 right-4 bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                    <Brain className="w-3 h-3 mr-1" />
                    AI-Powered
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{area.title}</h3>
                  <p className="text-gray-600 mb-4">{area.description}</p>
                  <button className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition inline-flex items-center">
                    Learn More
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies with AI Integration */}
      <section id="cases" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">AI-Predicted Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real cases where our AI predictions led to successful outcomes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  89% Predicted
                </div>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">$5.2M Settlement Victory</h3>
              <p className="text-gray-600 mb-4">
                AI analysis identified key precedents and predicted 89% success rate. Case settled for $5.2 million, exceeding predictions.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Scale className="w-4 h-4 mr-2" />
                Personal Injury
              </div>
              <a href="#" className="text-blue-900 font-semibold hover:text-blue-700 inline-flex items-center">
                Read Full Analysis
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  76% Predicted
                </div>
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3">Corporate Merger Success</h3>
              <p className="text-gray-600 mb-4">
                NLP analysis detected potential issues in merger documents. AI recommendations prevented $2M in legal complications.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <FileCheck className="w-4 h-4 mr-2" />
                Corporate Law
              </div>
              <a href="#" className="text-purple-900 font-semibold hover:text-purple-700 inline-flex items-center">
                Read Full Analysis
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  82% Predicted
                </div>
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-3">Criminal Defense Acquittal</h3>
              <p className="text-gray-600 mb-4">
                AI precedent search found 47 similar cases. Strategic recommendations based on pattern analysis led to full acquittal.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Shield className="w-4 h-4 mr-2" />
                Criminal Defense
              </div>
              <a href="#" className="text-green-900 font-semibold hover:text-green-700 inline-flex items-center">
                Read Full Analysis
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Legal Professionals Say</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              Real feedback from lawyers using our AI-powered platform
            </p>
          </div>
          <div className="max-w-4xl mx-auto relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-opacity duration-500 ${
                  index === currentTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
              >
                <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-lg text-center">
                  <Brain className="w-12 h-12 mx-auto mb-4" />
                  <p className="text-xl italic mb-6">"{testimonial.text}"</p>
                  <p className="font-bold text-lg">{testimonial.author}</p>
                  <p className="text-blue-200">{testimonial.role}</p>
                </div>
              </div>
            ))}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    index === currentTestimonial ? 'bg-white' : 'bg-white bg-opacity-30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-900 to-blue-700 text-white rounded-lg shadow-lg">
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-2xl font-semibold mb-2">{stat.label}</div>
                <div className="text-blue-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get Started with AI Legal Assistant</h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Ready to revolutionize your legal practice with artificial intelligence?
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Request a Demo</h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="john@lawfirm.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+1 (234) 567-890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us about your legal practice and AI needs..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold text-lg"
                >
                  Request Demo
                </button>
              </form>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <MapPin size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">Office Address</h4>
                      <p className="text-blue-100">123 Legal Street, Suite 100<br />New York, NY 10001</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">Phone</h4>
                      <p className="text-blue-100">+1 (234) 567-890</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">Email</h4>
                      <p className="text-blue-100">info@smartlawyer.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Clock size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">AI Assistant Available</h4>
                      <p className="text-blue-100">24/7 - Always Online</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
                <h4 className="font-bold text-xl mb-3">Try AI Assistant Now</h4>
                <p className="text-blue-100 mb-4">
                  Experience the power of AI legal intelligence. Start a conversation with our smart assistant.
                </p>
                <button
                  onClick={() => setChatOpen(true)}
                  className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-flex items-center"
                >
                  <MessageSquare className="mr-2" />
                  Launch AI Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white text-2xl font-bold mb-4 flex items-center">
                <Brain className="mr-2" />
                Smart Lawyer AI
              </h3>
              <p className="text-gray-400 mb-4">
                Revolutionary AI-powered legal intelligence platform with 25+ advanced features for modern law firms.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
                <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
                <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
                <a href="#" className="hover:text-white transition"><Instagram size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">AI Features</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition">Case Summarization</a></li>
                <li><a href="#" className="hover:text-white transition">Outcome Prediction</a></li>
                <li><a href="#" className="hover:text-white transition">Document Analysis</a></li>
                <li><a href="#" className="hover:text-white transition">Legal Q&A Engine</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Practice Areas</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition">Personal Injury</a></li>
                <li><a href="#" className="hover:text-white transition">Corporate Law</a></li>
                <li><a href="#" className="hover:text-white transition">Family Law</a></li>
                <li><a href="#" className="hover:text-white transition">Criminal Defense</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
              <p className="text-gray-400 mb-4">Get the latest AI legal tech insights.</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none flex-1"
                />
                <button className="bg-blue-900 px-4 py-2 rounded-r-lg hover:bg-blue-800 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Smart Lawyer AI. All rights reserved. | Privacy Policy | Terms of Service | GDPR Compliant</p>
          </div>
        </div>
      </footer>

      {/* Floating AI Chat Button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110 z-50 animate-bounce"
        >
          <MessageSquare size={28} />
        </button>
      )}

      {/* AI Chatbot Interface */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-white/20 p-2 rounded-full mr-3">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">AI Legal Assistant</h3>
                <p className="text-xs text-blue-100">Powered by Advanced NLP</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="hover:bg-white/10 p-2 rounded-full transition">
                <Settings size={20} />
              </button>
              <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition">
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-gray-50 px-4 py-2 flex space-x-2 border-b">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'chat' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline mr-1" />
              Chat
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'documents' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FileText className="w-4 h-4 inline mr-1" />
              Docs
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline mr-1" />
              Stats
            </button>
          </div>

          {/* Chat Tab */}
          {activeTab === 'chat' && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white shadow-md'
                    }`}>
                      {message.sender === 'bot' && (
                        <div className="flex items-center mb-2">
                          <Brain className="w-4 h-4 mr-2 text-blue-600" />
                          <span className="text-xs font-semibold text-gray-600">AI Assistant</span>
                        </div>
                      )}
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white shadow-md rounded-lg p-3">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t">
                <div className="flex items-center space-x-2">
                  <label className="cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition">
                    <Upload size={20} className="text-gray-600" />
                    <input type="file" className="hidden" onChange={handleFileUpload} multiple accept=".pdf,.docx,.doc" />
                  </label>
                  <button 
                    onClick={handleVoiceInput}
                    className={`p-2 rounded-lg transition ${isListening ? 'bg-red-100 text-red-600' : 'hover:bg-gray-100 text-gray-600'}`}
                  >
                    <Mic size={20} />
                  </button>
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything legal..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <Send size={20} />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button 
                    onClick={() => setInputMessage("Summarize my case document")}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                  >
                    Summarize Case
                  </button>
                  <button 
                    onClick={() => setInputMessage("What is breach of contract penalty?")}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                  >
                    Contract Law
                  </button>
                  <button 
                    onClick={() => setInputMessage("Predict case outcome")}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                  >
                    Predict Outcome
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              <div className="text-center mb-6">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Upload Legal Documents</h3>
                <p className="text-sm text-gray-600 mb-4">AI will analyze and extract key information</p>
                <label className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition inline-block">
                  <Upload className="w-4 h-4 inline mr-2" />
                  Choose Files
                  <input type="file" className="hidden" onChange={handleFileUpload} multiple accept=".pdf,.docx,.doc" />
                </label>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-3">Uploaded Documents</h4>
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="bg-white p-4 rounded-lg shadow-md">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <FileText className="w-5 h-5 text-blue-600 mr-2" />
                            <h5 className="font-medium text-gray-900">{file.name}</h5>
                          </div>
                          <div className="text-xs text-gray-500 space-y-1">
                            <p>Size: {file.size}</p>
                            <p>Uploaded: {file.uploadDate}</p>
                          </div>
                          <div className="mt-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              file.status === 'Analyzed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {file.status}
                            </span>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800">
                          <Download size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-blue-600" />
                  Your Statistics
                </h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Cases Analyzed</span>
                      <span className="font-semibold">{dashboardStats.summarizedCases}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '89%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Success Rate</span>
                      <span className="font-semibold">{dashboardStats.successRate}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: `${dashboardStats.successRate}%`}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">AI Predictions</span>
                      <span className="font-semibold">156</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '78%'}}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Recent Activity
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                      <FileCheck className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Case Summarized</p>
                      <p className="text-gray-500 text-xs">Commercial dispute - 5 min ago</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-lg mr-3">
                      <Brain className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">AI Prediction Complete</p>
                      <p className="text-gray-500 text-xs">76% success probability - 1 hour ago</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-2 rounded-lg mr-3">
                      <FileText className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Memo Generated</p>
                      <p className="text-gray-500 text-xs">Appeal memo draft - 3 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-lg text-white">
                <h4 className="font-semibold mb-2">Pro Tip</h4>
                <p className="text-sm text-blue-100">
                  Upload multiple similar cases to improve AI prediction accuracy by up to 15%!
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SmartLawyerApp;