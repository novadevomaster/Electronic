
import React, { useState } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import { Sparkles, Image as ImageIcon, Wand2, Type, Download, Loader2, Upload } from 'lucide-react';
import { generateMarketingImage, editProductImage } from '../../lib/gemini';

const AdminAITools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generate' | 'edit' | 'content'>('generate');
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [baseImage, setBaseImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const img = await generateMarketingImage(prompt, size);
      setResultImage(img);
    } catch (e) {
      alert('حدث خطأ في التوليد');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEdit = async () => {
    if (!baseImage || !prompt) return;
    setIsGenerating(true);
    try {
      const img = await editProductImage(baseImage, prompt);
      setResultImage(img);
    } catch (e) {
      alert('حدث خطأ في التعديل');
    } finally {
      setIsGenerating(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBaseImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      <main className="flex-grow p-10 overflow-y-auto">
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200"><Sparkles className="w-6 h-6" /></div>
            <h1 className="text-3xl font-black text-slate-900">مركز الذكاء الاصطناعي</h1>
          </div>
          <p className="text-gray-500 font-medium pr-14">قوة Gemini بين يديك لتعزيز متجرك التقني بمحتوى احترافي.</p>
        </header>

        {/* Tabs */}
        <div className="flex gap-4 mb-10">
          {[
            { id: 'generate', label: 'توليد صور تسويقية', icon: <ImageIcon className="w-5 h-5" /> },
            { id: 'edit', label: 'تعديل الصور بالذكاء', icon: <Wand2 className="w-5 h-5" /> },
            { id: 'content', label: 'صناعة محتوى SEO', icon: <Type className="w-5 h-5" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setResultImage(null); }}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black transition-all ${
                activeTab === tab.id ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'bg-white text-gray-400 hover:bg-gray-100'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Controls */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            {activeTab === 'generate' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700">وصف الصورة المطلوبة (Prompt)</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="مثال: لابتوب مستقبلي على سطح مكتب خشبي مع إضاءة نيون زرقاء..."
                    className="w-full p-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold resize-none h-40"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700">دقة الصورة (Size)</label>
                  <div className="grid grid-cols-3 gap-4">
                    {['1K', '2K', '4K'].map(s => (
                      <button 
                        key={s} 
                        onClick={() => setSize(s as any)}
                        className={`p-4 rounded-xl font-black border-2 transition-all ${size === s ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 text-gray-400'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-200"
                >
                  {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                  توليد الصورة الآن
                </button>
              </div>
            )}

            {activeTab === 'edit' && (
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700">ارفع الصورة الأساسية</label>
                  <div className="relative h-40 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center group hover:bg-gray-100 transition-all cursor-pointer">
                    <input type="file" onChange={onFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                    {baseImage ? (
                      <img src={baseImage} className="h-full w-full object-contain p-2" />
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-gray-300 mb-2" />
                        <span className="text-xs font-bold text-gray-400">اضغط لرفع صورة المنتج</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700">ما التعديل المطلوب؟</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="مثال: أضف فلتر سينمائي، أو احذف الخلفية..."
                    className="w-full p-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold resize-none h-32"
                  />
                </div>
                <button 
                  onClick={handleEdit}
                  disabled={isGenerating || !baseImage}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Wand2 className="w-6 h-6" />}
                  تطبيق التعديل الذكي
                </button>
              </div>
            )}
          </div>

          {/* Result View */}
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
             <div className="p-8 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                <h3 className="font-black text-slate-900">معاينة النتيجة</h3>
                {resultImage && (
                  <button className="flex items-center gap-2 text-blue-600 font-bold hover:underline">
                    <Download className="w-5 h-5" /> تحميل
                  </button>
                )}
             </div>
             <div className="flex-grow flex items-center justify-center p-10 min-h-[400px]">
                {resultImage ? (
                  <img src={resultImage} className="max-w-full max-h-full rounded-2xl shadow-2xl" />
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                      <ImageIcon className="w-10 h-10" />
                    </div>
                    <p className="text-gray-400 font-bold">ستظهر النتيجة هنا بعد المعالجة</p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminAITools;
