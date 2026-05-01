import Link from 'next/link';

export default function ImportanceLesson() {
  const points = [
    { title: "تنظيم الكود", desc: "بدل أن يكون الكود طويلاً ومربكاً، نقسمه لقطع صغيرة مفهومة." },
    { title: "إعادة الاستخدام", desc: "اكتب الكود مرة واحدة واستخدمه في 100 مكان مختلف." },
    { title: "سهولة الصيانة", desc: "إذا حدث خطأ، ستقوم بتعديل مكان واحد فقط (داخل الدالة)." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-green-600 mb-8">لماذا نستخدم الدوال؟</h1>
        <div className="grid gap-6">
          {points.map((p, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border-r-4 border-green-500">
              <h2 className="text-xl font-bold mb-2">{p.title}</h2>
              <p className="text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-between">
          <Link href="/programming/functions" className="text-green-600 border border-green-600 px-6 py-2 rounded-lg">السابق</Link>
          <Link href="/programming/quizze1" className="bg-green-600 text-white px-6 py-2 rounded-lg">ابدأ الاختبار الأول ❯</Link>
        </div>
      </div>
    </div>
  );
}