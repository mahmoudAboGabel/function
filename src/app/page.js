import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800" dir="rtl">
      {/* Navbar البسيط */}
      <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="text-2xl font-bold text-blue-600">منصة تعلّم</div>
        <Link href="/programming" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition shadow-md">
          ابدأ الآن
        </Link>
      </nav>

      {/* Hero Section قسم الترحيب */}
      <main className="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
          احترف البرمجة <br />
          <span className="text-blue-600">بأسلوب تفاعلي ممتع</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
          انضم إلينا في رحلة تعليمية مبسطة، تبدأ من الصفر حتى الاحتراف. 
          شروحات واضحة، أمثلة تطبيقية، واختبارات فورية لتقييم مستواك.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">دروس منظمة</h3>
            <p className="text-gray-500">محتوى تعليمي مرتب يسهل عليك استيعاب المفاهيم المعقدة.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-xl font-bold mb-2">تطبيق عملي</h3>
            <p className="text-gray-500">أمثلة برمجية حقيقية يمكنك نسخها وتجربتها مباشرة.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-2">اختبارات ذكية</h3>
            <p className="text-gray-500">قيم فهمك بعد كل درس من خلال الاختبارات التفاعلية.</p>
          </div>
        </div>

        <Link href="/programming">
          <button className="group relative bg-blue-600 text-white text-xl font-bold px-12 py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-xl hover:scale-105 active:scale-95">
            دخول قسم الدوال (Functions)
            <span className="mr-2 inline-block transition-transform group-hover:translate-x-[-5px]">←</span>
          </button>
        </Link>
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-gray-100 text-center text-gray-400">
        <p>© 2026 منصة تعلّم البرمجة التفاعلية</p>
      </footer>
    </div>
  );
}