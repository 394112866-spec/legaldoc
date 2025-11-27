import React, { useState } from 'react';
import { CaseData, DEFAULT_CASE } from './types';
import FormEditor from './components/FormEditor';
import DocumentPreview from './components/DocumentPreview';
import { Printer, FileText, PlusCircle, Layers, Share2, X } from 'lucide-react';

export default function App() {
  const [cases, setCases] = useState<CaseData[]>([DEFAULT_CASE]);
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [showDeployHelp, setShowDeployHelp] = useState(false);

  const currentCase = cases[currentCaseIndex];

  const updateCase = (updatedData: CaseData) => {
    const newCases = [...cases];
    newCases[currentCaseIndex] = updatedData;
    setCases(newCases);
  };

  const addNewCase = () => {
    const newCase = { ...DEFAULT_CASE, id: Date.now().toString() };
    setCases([...cases, newCase]);
    setCurrentCaseIndex(cases.length);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100">
      
      {/* Sidebar: Editor */}
      <div className="w-[450px] flex-shrink-0 bg-white border-r flex flex-col no-print h-full shadow-xl z-10">
        <div className="p-4 bg-indigo-900 text-white flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <h1 className="font-bold text-lg">LawDoc GenAI</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
                onClick={() => setShowDeployHelp(true)}
                className="text-xs bg-indigo-700 hover:bg-indigo-600 px-2 py-1 rounded text-white flex items-center gap-1 transition-colors"
                title="如何发布给同事？"
            >
                <Share2 className="w-3 h-3" />
                分享/发布
            </button>
          </div>
        </div>

        {/* Batch / Tabs */}
        <div className="bg-slate-50 border-b p-2 overflow-x-auto whitespace-nowrap flex gap-2 items-center custom-scrollbar">
          {cases.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => setCurrentCaseIndex(idx)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${
                idx === currentCaseIndex
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              案件 {idx + 1}
            </button>
          ))}
          <button 
            onClick={addNewCase}
            className="p-1.5 rounded-full hover:bg-indigo-100 text-indigo-600 transition-colors"
            title="添加新案件 (Batch)"
          >
            <PlusCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <FormEditor data={currentCase} onChange={updateCase} />
        </div>

        {/* Actions Footer */}
        <div className="p-4 border-t bg-slate-50 flex gap-3">
          <button 
            onClick={handlePrint}
            className="flex-1 bg-indigo-600 text-white py-2.5 px-4 rounded-lg font-semibold shadow-sm hover:bg-indigo-700 flex items-center justify-center gap-2 transition-all hover:shadow-md"
          >
            <Printer className="w-4 h-4" />
            批量打印 / 下载 PDF
          </button>
        </div>
      </div>

      {/* Main Content: Preview Area */}
      {/* 
          We render ALL cases here so they are present in the DOM for printing.
          CSS classes control visibility: on Screen, only Current is shown. On Print, ALL are shown.
      */}
      <div className="flex-1 h-full bg-slate-200 relative overflow-y-auto custom-scrollbar">
        <div className="sticky top-4 right-8 z-10 no-print flex justify-end mb-[-40px] pointer-events-none">
            <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold shadow-sm border border-yellow-200 flex items-center gap-1 pointer-events-auto">
                <Layers className="w-3 h-3"/>
                预览模式
            </div>
        </div>
        
        <div className="p-8 print:p-0">
            {cases.map((caseData, idx) => (
                <div 
                    key={caseData.id} 
                    className={`${idx === currentCaseIndex ? 'block' : 'hidden'} print:block mb-8 print:mb-0`}
                >
                    <DocumentPreview data={caseData} />
                </div>
            ))}
        </div>
      </div>

      {/* Deployment Help Modal */}
      {showDeployHelp && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
                onClick={() => setShowDeployHelp(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
                <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold mb-4 text-indigo-900 flex items-center gap-2">
                <Share2 className="w-5 h-5"/>
                如何发布给同事使用？
            </h2>
            <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
              <p>这是一个基于浏览器的 Web 应用。您可以选择以下任意一种方式分享：</p>
              
              <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                <h3 className="font-bold text-indigo-800 mb-1">方法 1：在线托管 (推荐)</h3>
                <p>将本项目代码上传到 <strong>Vercel</strong>, <strong>Netlify</strong> 或 <strong>GitHub Pages</strong>。这些平台提供免费的 HTTPS 域名链接，发送链接给同事即可访问。</p>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-1">方法 2：局域网访问</h3>
                <p>在您的电脑上运行 <code>npm run dev</code>，查看显示的 Network IP (如 <code>http://192.168.1.5:5173</code>)，将此地址发给同一 Wi-Fi 下的同事。</p>
              </div>

              <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-xs">
                <strong>注意：</strong> 本工具使用 AI 智能识别功能，需要访问 Google Gemini API。如果部署在内网，请确保用户端网络环境可以访问 Google 服务。
              </div>
            </div>
            <button 
                onClick={() => setShowDeployHelp(false)} 
                className="mt-6 w-full bg-indigo-600 text-white py-2.5 rounded-lg hover:bg-indigo-700 font-medium transition-colors"
            >
              我明白了
            </button>
          </div>
        </div>
      )}

    </div>
  );
}