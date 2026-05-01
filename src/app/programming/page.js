import Link from 'next/link';

export default function ProgrammingHome() {
  const links = [
    { title: "ما هي الدوال؟", path: "/programming/functions", color: "bg-blue-500" },
    { title: "أهمية الدوال", path: "/programming/impfunction", color: "bg-green-500" },
    { title: "اختبر نفسك (1)", path: "/programming/quizze1", color: "bg-purple-500" },
    { title: "اختبر نفسك (2)", path: "/programming/quiize2", color: "bg-pink-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center" dir="rtl">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">تعلم البرمجة: مفهوم الدوال</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {links.map((link) => (
          <Link key={link.path} href={link.path}>
            <div className={`${link.color} text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer text-center text-xl font-semibold`}>
              {link.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}