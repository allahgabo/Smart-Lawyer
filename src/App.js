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
      text: "مرحباً! أنا المساعد القانوني الذكي. يمكنني مساعدتك في:\n• تلخيص القضايا القانونية\n• الإجابة على الأسئلة القانونية\n• تحليل المستندات\n• إنشاء المذكرات القانونية\n• والمزيد!\n\nكيف يمكنني مساعدتك اليوم؟",       sender: 'bot',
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
    title: 'حلول قانونية مدعومة بالذكاء الاصطناعي',
    subtitle: 'ذكاء قانوني متقدم في متناول يدك'
  },
  {
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&h=600&fit=crop',
    title: 'تحليل قانوني آلي',
    subtitle: 'مساعد ذكاء اصطناعي متاح على مدار الساعة للمحترفين القانونيين'
  },
  {
    image: 'https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=1200&h=600&fit=crop',
    title: 'إدارة ذكية للقضايا',
    subtitle: 'توقع النتائج بتحليلات مدعومة بالذكاء الاصطناعي'
  },
  {
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=600&fit=crop',
    title: 'معالجة ذكية للمستندات',
    subtitle: 'استخرج الرؤى من المستندات القانونية فوراً'
  }
];


const practiceAreas = [
    {
      title: 'الإصابات الشخصية',
      description: 'تحليل القضايا بالذكاء الاصطناعي مع دقة توقع بنسبة 73%',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop'
    },
    {
      title: 'قانون الشركات',
      description: 'تحليل آلي للعقود وفحص ذكي للامتثال القانوني',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop'
    },
    {
      title: 'قانون الأسرة',
      description: 'نظام ذكي لتصنيف القضايا وتوقع النتائج',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop'
    },
    {
      title: 'الدفاع الجنائي',
      description: 'تحليل ذكي للسوابق القضائية مع اقتراحات دفاع ذكية',
      image: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=400&h=300&fit=crop'
    },
    {
      title: 'قانون العقارات',
      description: 'معالجة آلية للمستندات وإنشاء ذكي للعقود',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
    },
    {
      title: 'القانون الإداري',
      description: 'تحليل نصوص قانونية بمعالجة اللغة الطبيعية وإنشاء المذكرات',
      image: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?w=400&h=300&fit=crop'
    }
  ];

  // AI Features showcase
  const aiFeatures = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'تلخيص القضايا',
      description: 'استخراج النقاط الرئيسية والمطالبات والأحكام تلقائياً من المستندات القانونية الطويلة',
      category: 'أساسي'
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'ردود قانونية ذكية',
      description: 'احصل على اقتراحات ذكية لمذكرات الدفاع بناءً على سوابق قضايا مماثلة',
      category: 'أساسي'
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'محرك الأسئلة والأجوبة القانونية',
      description: 'اطرح أسئلة بلغة طبيعية واحصل على إجابات فورية مع مراجع قانونية',
      category: 'أساسي'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'تحليل المستندات',
      description: 'استخرج الأسماء والتواريخ والبنود والأدلة من ملفات PDF وWord',
      category: 'مدعوم بالذكاء الاصطناعي'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'توقع النتائج',
      description: 'توقع احتمالية نجاح القضية بناءً على البيانات التاريخية والسوابق',
      category: 'مدعوم بالذكاء الاصطناعي'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'تصنيف القضايا',
      description: 'تصنيف القضايا تلقائياً حسب النوع وتحديد السلطة القضائية',
      category: 'مدعوم بالذكاء الاصطناعي'
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: 'تحليل النصوص بمعالجة اللغة الطبيعية',
      description: 'تحديد نقاط القوة والضعف والتناقضات في المستندات القانونية',
      category: 'مدعوم بالذكاء الاصطناعي'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'منشئ المذكرات الذكي',
      description: 'إنشاء مسودات المذكرات القانونية تلقائياً من تفاصيل القضية',
      category: 'تفاعلي'
    },
    {
      icon: <GitCompare className="w-8 h-8" />,
      title: 'مقارنة القضايا',
      description: 'قارن بين عدة قضايا لإبراز الاختلافات في الأحكام والأسس القانونية',
      category: 'تفاعلي'
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'البحث في السوابق',
      description: 'محرك بحث مدعوم بالذكاء الاصطناعي للعثور على قضايا ذات صلة بصياغات قانونية مختلفة',
      category: 'تفاعلي'
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'لوحة تحكم الإدارة',
      description: 'إحصاءات شاملة وتتبع الأداء لممارستك القانونية',
      category: 'إدارة'
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: 'إشعارات ذكية',
      description: 'تنبيهات آلية لمواعيد الجلسات ومواعيد تسليم المذكرات عبر البريد الإلكتروني/واتساب',
      category: 'إدارة'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'صلاحيات قائمة على الأدوار',
      description: 'أذونات دقيقة للمحامين والمستشارين والمتدربين والمديرين',
      category: 'إدارة'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'أمان البيانات',
      description: 'تشفير شامل والامتثال للقانون العام لحماية البيانات',
      category: 'أمان'
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'التكامل السحابي',
      description: 'مزامنة سلسة مع Google Drive وSharePoint وDropbox وNAS الداخلي',
      category: 'تكامل'
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: 'المساعد الصوتي',
      description: 'تحدث بشكل طبيعي لطلب ملخصات القضايا والمعلومات القانونية',
      category: 'مستقبلي'
    }
  ];

  

const testimonials = [
    {
      text: 'ميزة توقع القضايا بالذكاء الاصطناعي ساعدتنا في الفوز بالقضايا بدقة 85%. إنه تغيير جذري للعبة!',
      author: 'سارة ميتشل',
      role: 'شريك أول، ميتشل وشركاه'
    },
    {
      text: 'تحليل المستندات يوفر لنا 15 ساعة أسبوعياً. ميزات معالجة اللغة الطبيعية دقيقة بشكل لا يصدق.',
      author: 'مايكل تشين',
      role: 'محامي شركات'
    },
    {
      text: 'إنشاء المذكرات الذكي قلل وقت التحضير إلى النصف. أفضل استثمار في التكنولوجيا القانونية على الإطلاق.',
      author: 'جون أندرسون',
      role: 'محامي دفاع جنائي'
    }
  ];

  const stats = [
    { number: '20', label: 'سنة من الخبرة', description: 'ممارسة قانونية معززة بالذكاء الاصطناعي' },
    { number: '987', label: 'عميل موثوق', description: 'مع حلول ذكاء اصطناعي ذكية' },
    { number: '2456', label: 'قضية ناجحة', description: 'متوقعة ومربوحة بالذكاء الاصطناعي' },
    { number: '89%', label: 'دقة التوقع', description: 'تحليلات مدعومة بالتعلم الآلي' }
  ];

  // Sample cases for demonstration
  const sampleCases = [
    {
      id: 1,
      title: 'خرق عقد تجاري',
      type: 'تجاري',
      status: 'مفتوحة',
      plaintiff: 'شركة ABC',
      defendant: 'صناعات XYZ',
      successProbability: 73,
      lastUpdate: '2025-11-08',
      summary: 'نزاع عقد بشأن شروط التسليم والتزامات الدفع'
    },
    {
      id: 2,
      title: 'إصابة شخصية - حادث مروري',
      type: 'إصابة شخصية',
      status: 'مفتوحة',
      plaintiff: 'جين سميث',
      defendant: 'شركة تأمين',
      successProbability: 81,
      lastUpdate: '2025-11-07',
      summary: 'المطالبة بتعويض عن إصابات لحقت في حادث سيارة'
    },
    {
      id: 3,
      title: 'تمييز في العمل',
      type: 'عمل',
      status: 'مغلقة',
      plaintiff: 'موظفون متعددون',
      defendant: 'شركة تقنية',
      successProbability: 67,
      lastUpdate: '2025-10-15',
      summary: 'مطالبات فصل تعسفي وتمييز في مكان العمل'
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
    
    if (input.includes('summarize') || input.includes('summary') || input.includes('تلخيص') || input.includes('ملخص')) {
      return `يمكنني مساعدتك في تلخيص القضايا القانونية. يرجى رفع المستند أو تقديم تفاصيل القضية، وسأقوم باستخراج:\n\n• الأطراف الرئيسية (المدعي، المدعى عليه)\n• المطالبات والمطالبات المضادة\n• التواريخ والأحداث المهمة\n• الأحكام السابقة\n• الوضع الحالي\n\nهل ترغب في رفع مستند الآن؟`;
    }
    
    if (input.includes('predict') || input.includes('probability') || input.includes('outcome') || input.includes('توقع') || input.includes('احتمال') || input.includes('نتيجة')) {
      return `بناءً على تحليل الذكاء الاصطناعي لأكثر من 10,000 قضية مشابهة، يمكنني توقع نتائج القضايا بدقة 89%.\n\nلهذا التحليل، سأحتاج إلى:\n1. نوع القضية (تجارية، جنائية، أسرية، إلخ)\n2. الوقائع والأدلة الرئيسية\n3. الاختصاص القضائي ومستوى المحكمة\n4. السوابق المماثلة\n\nيتضمن التوقع:\n• نسبة احتمالية النجاح\n• العوامل الرئيسية المؤثرة على النتيجة\n• الاستراتيجيات القانونية الموصى بها\n• مراجع القضايا المماثلة`;
    }
    
    if (input.includes('contract') || input.includes('breach') || input.includes('عقد') || input.includes('خرق')) {
      return `📋 معلومات قانون العقود:\n\n**خرق العقد** يحدث عندما يفشل أحد الأطراف في الوفاء بالتزامات تعاقدية.\n\n**الأنواع:**\n• خرق جوهري (أساسي)\n• خرق بسيط (جزئي)\n• خرق استباقي (قبل موعد الاستحقاق)\n\n**الحلول:**\n1. التعويضات (تعويضية، تبعية، عقابية)\n2. التنفيذ المحدد\n3. فسخ العقد\n4. التعويض\n\n**الغرامة:** تختلف بناءً على:\n- شروط العقد\n- الأضرار الفعلية\n- الاختصاص القضائي\n- نوع العقد\n\nهل ترغب في تحليل عقد معين؟`;
    }
    
    if (input.includes('tenant') || input.includes('lease') || input.includes('rent') || input.includes('مستأجر') || input.includes('إيجار') || input.includes('عقار')) {
      return `🏠 معلومات حقوق المستأجر:\n\n**الإنهاء المبكر:**\nنعم، يمكن للمستأجرين إنهاء عقد الإيجار مبكراً في هذه الحالات:\n\n1. **الأسباب القانونية:**\n   • خرق المالك (إصلاحات، صلاحية السكن)\n   • حالات العنف المنزلي\n   • الانتشار العسكري\n   • انتهاكات الصحة/السلامة\n\n2. **الشروط التعاقدية:**\n   • بند الإنهاء المبكر\n   • متطلبات فترة الإشعار\n   • رسوم الغرامة\n\n3. **الخروج بالتفاوض:**\n   • اتفاق متبادل\n   • إيجاد مستأجر بديل\n   • دفع الإيجار المتبقي\n\n**المرجع:** القانون المدني المادة 563-567 (قانون العقارات)\n\nهل ترغب في مراجعة اتفاقية الإيجار الخاصة بك؟`;
    }
    
    if (input.includes('document') || input.includes('analyze') || input.includes('pdf') || input.includes('مستند') || input.includes('تحليل')) {
      return `📄 قدرات تحليل المستندات:\n\nيمكنني تحليل:\n• ملفات PDF\n• مستندات Word (.docx)\n• المستندات الممسوحة ضوئياً (OCR)\n• العقود القانونية\n• أحكام المحاكم\n• المذكرات القانونية\n\n**ميزات الاستخراج:**\n✓ الأسماء والكيانات\n✓ التواريخ والمواعيد النهائية\n✓ البنود القانونية\n✓ مراجع الأدلة\n✓ الالتزامات والحقوق\n✓ كشف التناقضات\n\n**تحليل معالجة اللغة الطبيعية:**\n✓ تحليل المشاعر\n✓ تحديد نقاط القوة/الضعف\n✓ كشف الغموض\n✓ مطابقة السوابق\n\nانقر على علامة تبويب "المستندات" لرفع الملفات!`;
    }
    
    if (input.includes('memo') || input.includes('draft') || input.includes('generate') || input.includes('مذكرة') || input.includes('صياغة') || input.includes('إنشاء')) {
      return `✍️ منشئ المذكرات القانونية\n\nيمكنني إنشاء مذكرات احترافية لـ:\n\n1. **الأنواع:**\n   • مذكرات الاستئناف\n   • الرد على الدعوى\n   • بيانات الاعتراض\n   • الآراء القانونية\n   • الاستشارات للعملاء\n\n2. **المعلومات المطلوبة:**\n   • تفاصيل القضية\n   • الأطراف المعنية\n   • القضايا القانونية\n   • النتيجة المرغوبة\n   • الاختصاص القضائي\n\n3. **تنسيق المخرجات:**\n   • تنسيق قانوني قياسي\n   • قوالب قابلة للتخصيص\n   • جاهز للاستشهاد\n   • تنسيق Word قابل للتحرير\n\nهل أنت مستعد لإنشاء مذكرة؟ قدم تفاصيل القضية!`;
    }
    
    if (input.includes('compare') || input.includes('similar case') || input.includes('مقارنة') || input.includes('قضية مماثلة')) {
      return `⚖️ أداة مقارنة القضايا\n\nيمكنني مقارنة عدة قضايا لتحديد:\n\n**نقاط التحليل:**\n• الاختلافات في الأحكام\n• الأسس القانونية المتنوعة\n• عوامل النجاح\n• التفكير القضائي\n• تطبيق السوابق\n\n**مفيدة لـ:**\n✓ توحيد الردود\n✓ إيجاد الأنماط\n✓ تطوير الاستراتيجية\n✓ تحليل السوابق\n✓ تقييم المخاطر\n\nقدم معرفات القضايا أو الأوصاف لبدء المقارنة!`;
    }
    
    if (input.includes('search') || input.includes('precedent') || input.includes('case law') || input.includes('بحث') || input.includes('سابقة') || input.includes('قانون')) {
      return `🔍 بحث السوابق بالذكاء الاصطناعي\n\nمحرك البحث الذكي لدينا يمكنه العثور على قضايا ذات صلة حتى مع صياغات قانونية مختلفة.\n\n**الميزات:**\n• بحث دلالي (قائم على المعنى)\n• استفسارات باللغة الطبيعية\n• بحث عبر الولايات القضائية\n• أنماط الوقائع المماثلة\n• ترتيب السلطة\n\n**جرب السؤال:**\n"ابحث عن قضايا التمييز في العمل في شركات التكنولوجيا"\n"أظهر سوابق لخروقات العقود في البناء"\n"ابحث في قضايا الفصل التعسفي من 2020-2025"\n\nماذا تريد أن تبحث عنه؟`;
    }
    
    if (input.includes('hello') || input.includes('hi') || input.includes('help') || input.includes('مرحبا') || input.includes('مساعدة')) {
      return `مرحباً! أنا المساعد القانوني الذكي المدعوم بمعالجة اللغة الطبيعية المتقدمة والتعلم الآلي.\n\n**يمكنني المساعدة في:**\n\n📊 **الميزات الأساسية:**\n• تلخيص القضايا القانونية\n• الإجابة على الأسئلة القانونية\n• اقتراح ردود على قضايا مماثلة\n\n🤖 **ميزات الذكاء الاصطناعي:**\n• تحليل المستندات القانونية\n• توقع نتائج القضايا\n• تصنيف القضايا تلقائياً\n• تحليل النصوص بمعالجة اللغة الطبيعية\n\n📝 **الأدوات التفاعلية:**\n• إنشاء المذكرات القانونية\n• مقارنة القضايا المتعددة\n• البحث الذكي في السوابق\n\n📈 **الإدارة:**\n• تحليلات لوحة التحكم\n• الإشعارات الذكية\n• التعاون الجماعي\n\nماذا تريد أن تفعل اليوم؟`;
    }
    
    return `أفهم أنك تسأل عن "${userInput}". أقوم بتحليل هذا باستخدام محرك الذكاء الاصطناعي القانوني الخاص بي...\n\nبناءً على قاعدة معرفتي التي تضم أكثر من 50,000 قضية وسابقة قانونية، يمكنني تقديم معلومات مفصلة حول:\n\n• المبادئ والسوابق القانونية\n• تحليل القضايا والتوقعات\n• مراجعة المستندات والاستخراج\n• توصيات الاستراتيجية القانونية\n\nهل يمكنك تقديم مزيد من التفاصيل حتى أتمكن من تقديم المساعدة القانونية الأكثر دقة؟\n\nيمكنك أيضاً:\n1. رفع المستندات للتحليل\n2. عرض لوحة التحكم للحصول على رؤى القضايا\n3. إنشاء المذكرات القانونية\n4. مقارنة القضايا المماثلة`;
  };

  // Voice recognition handler
  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        setInputMessage("ما هي غرامة خرق العقد؟");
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
      size: (file.size / 1024).toFixed(2) + ' كيلوبايت',
      type: file.type,
      status: 'جاري المعالجة',
      uploadDate: new Date().toLocaleDateString('ar-SA')
    }));
    
    setUploadedFiles([...uploadedFiles, ...newFiles]);
    
    // Simulate processing
    setTimeout(() => {
      setUploadedFiles(prev => prev.map(f => 
        newFiles.find(nf => nf.id === f.id) ? { ...f, status: 'تم التحليل' } : f
      ));
      
      // Add analysis result to chat
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: `✅ اكتمل تحليل المستند!\n\n**${newFiles[0].name}**\n\n**المعلومات المستخرجة:**\n• الأطراف: شركة ABC مقابل شركة XYZ\n• التاريخ: 8 نوفمبر 2025\n• النوع: عقد تجاري\n• البنود الرئيسية: تم تحديد 7\n• الالتزامات: تم استخراج 12\n• المشاكل المحتملة: تم كشف 2 من الغموض\n\n**رؤى الذكاء الاصطناعي:**\n- احتمالية النجاح: 76%\n- القضايا المماثلة: تم العثور على 34\n- الإجراء الموصى به: مراجعة البند 5.3\n\nهل ترغب في تقرير تحليل مفصل؟`,
        sender: 'bot',
        timestamp: new Date()
      }]);
    }, 3000);
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('شكراً لك على التواصل معنا! سنعاود الاتصال بك قريباً.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-3">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center space-x-6 space-x-reverse">
            <a href="mailto:info@smartlawyer.com" className="flex items-center hover:text-blue-200 transition">
              <Mail size={16} className="ml-2" />
              info@smartlawyer.com
            </a>
            <a href="tel:+1234567890" className="flex items-center hover:text-blue-200 transition">
              <Phone size={16} className="ml-2" />
              +966 50 123 4567
            </a>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse mt-2 sm:mt-0">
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
              <Scale className="ml-2" />
              المحامي الذكي
            </div>
            <nav className="hidden lg:flex space-x-8 space-x-reverse">
              <a href="#home" className="text-gray-700 hover:text-blue-900 font-medium transition">الرئيسية</a>
              <a href="#ai-features" className="text-gray-700 hover:text-blue-900 font-medium transition">ميزات الذكاء الاصطناعي</a>
              <a href="#practice" className="text-gray-700 hover:text-blue-900 font-medium transition">مجالات الممارسة</a>
              <a href="#cases" className="text-gray-700 hover:text-blue-900 font-medium transition">دراسات الحالة</a>
              <a href="#dashboard" className="text-gray-700 hover:text-blue-900 font-medium transition">لوحة التحكم</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium transition">اتصل بنا</a>
            </nav>
            <div className="hidden lg:block">
              <input
                type="search"
                placeholder="ابحث في المواضيع القانونية..."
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
                <a href="#home" className="text-gray-700 hover:text-blue-900 font-medium">الرئيسية</a>
                <a href="#ai-features" className="text-gray-700 hover:text-blue-900 font-medium">ميزات الذكاء الاصطناعي</a>
                <a href="#practice" className="text-gray-700 hover:text-blue-900 font-medium">مجالات الممارسة</a>
                <a href="#cases" className="text-gray-700 hover:text-blue-900 font-medium">دراسات الحالة</a>
                <a href="#dashboard" className="text-gray-700 hover:text-blue-900 font-medium">لوحة التحكم</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-900 font-medium">اتصل بنا</a>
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
                  <Brain className="w-16 h-16 ml-4" />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-6">{slide.subtitle}</p>
                <button 
                  onClick={() => setChatOpen(true)}
                  className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-flex items-center"
                >
                  <MessageSquare className="ml-2" />
                  جرب المساعد الذكي الآن
                </button>
              </div>
            </div>
          </div>
        ))}
        <button onClick={prevSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 p-2 rounded-full transition">
          <ChevronRight size={32} className="text-blue-900" />
        </button>
        <button onClick={nextSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 p-2 rounded-full transition">
          <ChevronLeft size={32} className="text-blue-900" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 space-x-reverse">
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
            <h2 className="text-4xl font-bold text-blue-900 mb-4">أكثر من 25 ميزة قانونية مدعومة بالذكاء الاصطناعي</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              قدرات الذكاء الاصطناعي والتعلم الآلي المتقدمة المصممة خصيصاً للمحترفين القانونيين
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
              <h3 className="text-2xl font-bold mb-3">دقة 89%</h3>
              <p className="text-blue-100">توقعات نتائج القضايا بالذكاء الاصطناعي بناءً على تحليل أكثر من 10,000 سابقة</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-2xl text-white">
              <Zap className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">توفير 15 ساعة</h3>
              <p className="text-purple-100">متوسط توفير الوقت الأسبوعي مع التحليل الآلي للمستندات وإنشاء المذكرات</p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-2xl text-white">
              <Shield className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-3">أمان 100%</h3>
              <p className="text-green-100">تشفير شامل مع الامتثال للقانون العام لحماية البيانات والتحكم في الوصول القائم على الأدوار</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section - NEW */}
      <section id="dashboard" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">لوحة تحكم قانونية ذكية</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              تحليلات ورؤى في الوقت الفعلي لممارستك القانونية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <FileText className="w-8 h-8" />
                <Activity className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.openCases}</div>
              <div className="text-blue-100">قضايا مفتوحة</div>
              <div className="mt-4 text-sm text-blue-100">↑ 12% من الشهر الماضي</div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <FileCheck className="w-8 h-8" />
                <TrendingUp className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.closedCases}</div>
              <div className="text-green-100">قضايا مغلقة</div>
              <div className="mt-4 text-sm text-green-100">↑ معدل نجاح 8%</div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Brain className="w-8 h-8" />
                <BarChart3 className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.summarizedCases}</div>
              <div className="text-purple-100">ملخصات ذكية</div>
              <div className="mt-4 text-sm text-purple-100">هذا الشهر</div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Scale className="w-8 h-8" />
                <TrendingUp className="w-8 h-8 opacity-50" />
              </div>
              <div className="text-3xl font-bold mb-2">{dashboardStats.successRate}%</div>
              <div className="text-orange-100">معدل النجاح</div>
              <div className="mt-4 text-sm text-orange-100">توقعات الذكاء الاصطناعي</div>
            </div>
          </div>

          {/* Case Management Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center">
                <Database className="ml-2" />
                القضايا الأخيرة - تحليل الذكاء الاصطناعي
              </h3>
              <button className="bg-blue-700 px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center text-sm">
                <Upload className="w-4 h-4 ml-2" />
                رفع قضية جديدة
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">القضية</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">النوع</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">توقع الذكاء الاصطناعي</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">آخر تحديث</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sampleCases.map((case_) => (
                    <tr key={case_.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{case_.title}</div>
                        <div className="text-sm text-gray-500">{case_.plaintiff} مقابل {case_.defendant}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {case_.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          case_.status === 'مفتوحة' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {case_.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2 ml-2">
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
                          عرض التفاصيل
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
            <h2 className="text-4xl font-bold text-blue-900 mb-4">مجالات ممارسة معززة بالذكاء الاصطناعي</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              كل مجال ممارسة معزز بالذكاء الاصطناعي والتعلم الآلي
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition group">
                <div className="relative">
                  <img src={area.image} alt={area.title} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute top-4 left-4 bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                    <Brain className="w-3 h-3 ml-1" />
                    مدعوم بالذكاء الاصطناعي
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{area.title}</h3>
                  <p className="text-gray-600 mb-4">{area.description}</p>
                  <button className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition inline-flex items-center">
                    اعرف المزيد
                    <ChevronLeft className="w-4 h-4 mr-1" />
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
            <h2 className="text-4xl font-bold text-blue-900 mb-4">قصص نجاح متوقعة بالذكاء الاصطناعي</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              قضايا حقيقية حيث أدت توقعات الذكاء الاصطناعي لدينا إلى نتائج ناجحة
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  توقع 89%
                </div>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">انتصار تسوية بقيمة 5.2 مليون دولار</h3>
              <p className="text-gray-600 mb-4">
                حدد تحليل الذكاء الاصطناعي السوابق الرئيسية وتوقع معدل نجاح 89%. تمت تسوية القضية بمبلغ 5.2 مليون دولار، متجاوزة التوقعات.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Scale className="w-4 h-4 ml-2" />
                إصابة شخصية
              </div>
              <a href="#" className="text-blue-900 font-semibold hover:text-blue-700 inline-flex items-center">
                اقرأ التحليل الكامل
                <ChevronLeft className="w-4 h-4 mr-1" />
              </a>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  توقع 76%
                </div>
              </div>
              <h3 className="text-xl font-bold text-purple-900 mb-3">نجاح اندماج الشركات</h3>
              <p className="text-gray-600 mb-4">
                كشف تحليل معالجة اللغة الطبيعية عن مشاكل محتملة في مستندات الاندماج. منعت توصيات الذكاء الاصطناعي 2 مليون دولار من التعقيدات القانونية.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <FileCheck className="w-4 h-4 ml-2" />
                قانون الشركات
              </div>
              <a href="#" className="text-purple-900 font-semibold hover:text-purple-700 inline-flex items-center">
                اقرأ التحليل الكامل
                <ChevronLeft className="w-4 h-4 mr-1" />
              </a>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  توقع 82%
                </div>
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-3">براءة في الدفاع الجنائي</h3>
              <p className="text-gray-600 mb-4">
                وجد البحث الذكي في السوابق 47 قضية مماثلة. أدت التوصيات الاستراتيجية بناءً على تحليل الأنماط إلى البراءة الكاملة.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Shield className="w-4 h-4 ml-2" />
                الدفاع الجنائي
              </div>
              <a href="#" className="text-green-900 font-semibold hover:text-green-700 inline-flex items-center">
                اقرأ التحليل الكامل
                <ChevronLeft className="w-4 h-4 mr-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">ماذا يقول المحترفون القانونيون</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              تعليقات حقيقية من المحامين الذين يستخدمون منصتنا المدعومة بالذكاء الاصطناعي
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
            <div className="flex justify-center mt-6 space-x-2 space-x-reverse">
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
            <h2 className="text-4xl font-bold mb-4">ابدأ مع المساعد القانوني الذكي</h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              هل أنت مستعد لإحداث ثورة في ممارستك القانونية بالذكاء الاصطناعي؟
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">اطلب عرضاً توضيحياً</h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="أحمد محمد"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ahmad@lawfirm.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+966 50 123 4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">رسالتك</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="أخبرنا عن ممارستك القانونية واحتياجاتك من الذكاء الاصطناعي..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold text-lg"
                >
                  اطلب عرضاً توضيحياً
                </button>
              </form>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">معلومات الاتصال</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <MapPin size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">عنوان المكتب</h4>
                      <p className="text-blue-100">شارع القانون 123، جناح 100<br />الرياض، المملكة العربية السعودية</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <Phone size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">الهاتف</h4>
                      <p className="text-blue-100">+966 50 123 4567</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <Mail size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">البريد الإلكتروني</h4>
                      <p className="text-blue-100">info@smartlawyer.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <Clock size={24} className="mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">المساعد الذكي متاح</h4>
                      <p className="text-blue-100">24/7 - دائماً متصل</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-6 rounded-lg">
                <h4 className="font-bold text-xl mb-3">جرب المساعد الذكي الآن</h4>
                <p className="text-blue-100 mb-4">
                  اختبر قوة الذكاء القانوني الاصطناعي. ابدأ محادثة مع مساعدنا الذكي.
                </p>
                <button
                  onClick={() => setChatOpen(true)}
                  className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-flex items-center"
                >
                  <MessageSquare className="ml-2" />
                  افتح الدردشة الذكية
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
                <Brain className="ml-2" />
                المحامي الذكي
              </h3>
              <p className="text-gray-400 mb-4">
                منصة ذكاء قانوني ثورية مدعومة بالذكاء الاصطناعي مع أكثر من 25 ميزة متقدمة لشركات المحاماة الحديثة.
              </p>
              <div className="flex space-x-4 space-x-reverse">
                <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
                <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
                <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
                <a href="#" className="hover:text-white transition"><Instagram size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">ميزات الذكاء الاصطناعي</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition">تلخيص القضايا</a></li>
                <li><a href="#" className="hover:text-white transition">توقع النتائج</a></li>
                <li><a href="#" className="hover:text-white transition">تحليل المستندات</a></li>
                <li><a href="#" className="hover:text-white transition">محرك الأسئلة القانونية</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">مجالات الممارسة</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition">الإصابات الشخصية</a></li>
                <li><a href="#" className="hover:text-white transition">قانون الشركات</a></li>
                <li><a href="#" className="hover:text-white transition">قانون الأسرة</a></li>
                <li><a href="#" className="hover:text-white transition">الدفاع الجنائي</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">ابق على اطلاع</h4>
              <p className="text-gray-400 mb-4">احصل على أحدث رؤى التكنولوجيا القانونية بالذكاء الاصطناعي.</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  className="px-4 py-2 bg-gray-800 text-white rounded-r-lg focus:outline-none flex-1"
                />
                <button className="bg-blue-900 px-4 py-2 rounded-l-lg hover:bg-blue-800 transition">
                  اشترك
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 المحامي الذكي. جميع الحقوق محفوظة. | سياسة الخصوصية | شروط الخدمة | متوافق مع القانون العام لحماية البيانات</p>
          </div>
        </div>
      </footer>

      {/* Floating AI Chat Button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 left-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110 z-50 animate-bounce"
        >
          <MessageSquare size={28} />
        </button>
      )}

      {/* AI Chatbot Interface */}
      {chatOpen && (
        <div className="fixed bottom-6 left-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-white/20 p-2 rounded-full ml-3">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">المساعد القانوني الذكي</h3>
                <p className="text-xs text-blue-100">مدعوم بمعالجة اللغة الطبيعية المتقدمة</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <button className="hover:bg-white/10 p-2 rounded-full transition">
                <Settings size={20} />
              </button>
              <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition">
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-gray-50 px-4 py-2 flex space-x-2 space-x-reverse border-b">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'chat' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline ml-1" />
              محادثة
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'documents' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FileText className="w-4 h-4 inline ml-1" />
              مستندات
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline ml-1" />
              إحصائيات
            </button>
          </div>

          {/* Chat Tab */}
          {activeTab === 'chat' && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-white shadow-md'
                    }`}>
                      {message.sender === 'bot' && (
                        <div className="flex items-center mb-2">
                          <Brain className="w-4 h-4 ml-2 text-blue-600" />
                          <span className="text-xs font-semibold text-gray-600">المساعد الذكي</span>
                        </div>
                      )}
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-end">
                    <div className="bg-white shadow-md rounded-lg p-3">
                      <div className="flex space-x-2 space-x-reverse">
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
                <div className="flex items-center space-x-2 space-x-reverse">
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
                    placeholder="اسألني أي شيء قانوني..."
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
                    onClick={() => setInputMessage("لخص مستند القضية الخاص بي")}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                  >
                    تلخيص القضية
                  </button>
                  <button 
                    onClick={() => setInputMessage("ما هي غرامة خرق العقد؟")}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                  >
                    قانون العقود
                  </button>
                  <button 
                    onClick={() => setInputMessage("توقع نتيجة القضية")}
                    className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 transition"
                  >
                    توقع النتيجة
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
                <h3 className="font-bold text-gray-900 mb-2">رفع المستندات القانونية</h3>
                <p className="text-sm text-gray-600 mb-4">سيقوم الذكاء الاصطناعي بالتحليل واستخراج المعلومات الرئيسية</p>
                <label className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition inline-block">
                  <Upload className="w-4 h-4 inline ml-2" />
                  اختر الملفات
                  <input type="file" className="hidden" onChange={handleFileUpload} multiple accept=".pdf,.docx,.doc" />
                </label>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-3">المستندات المرفوعة</h4>
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="bg-white p-4 rounded-lg shadow-md">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <FileText className="w-5 h-5 text-blue-600 ml-2" />
                            <h5 className="font-medium text-gray-900">{file.name}</h5>
                          </div>
                          <div className="text-xs text-gray-500 space-y-1">
                            <p>الحجم: {file.size}</p>
                            <p>تاريخ الرفع: {file.uploadDate}</p>
                          </div>
                          <div className="mt-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              file.status === 'تم التحليل' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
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
                  <Activity className="w-5 h-5 ml-2 text-blue-600" />
                  إحصائياتك
                </h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">القضايا المحللة</span>
                      <span className="font-semibold">{dashboardStats.summarizedCases}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '89%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">معدل النجاح</span>
                      <span className="font-semibold">{dashboardStats.successRate}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: `${dashboardStats.successRate}%`}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">توقعات الذكاء الاصطناعي</span>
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
                  <TrendingUp className="w-5 h-5 ml-2 text-green-600" />
                  النشاط الأخير
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-lg ml-3">
                      <FileCheck className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">تم تلخيص القضية</p>
                      <p className="text-gray-500 text-xs">نزاع تجاري - قبل 5 دقائق</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-lg ml-3">
                      <Brain className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">اكتمل توقع الذكاء الاصطناعي</p>
                      <p className="text-gray-500 text-xs">احتمالية نجاح 76% - قبل ساعة</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-2 rounded-lg ml-3">
                      <FileText className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">تم إنشاء مذكرة</p>
                      <p className="text-gray-500 text-xs">مسودة مذكرة استئناف - قبل 3 ساعات</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-lg text-white">
                <h4 className="font-semibold mb-2">نصيحة احترافية</h4>
                <p className="text-sm text-blue-100">
                  قم برفع عدة قضايا مماثلة لتحسين دقة توقع الذكاء الاصطناعي بنسبة تصل إلى 15%!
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