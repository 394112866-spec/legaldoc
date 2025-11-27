import React, { useState } from 'react';
import { CaseData, Lawyer } from '../types';
import { extractCaseData } from '../services/geminiService';
import { Sparkles, Loader2, Plus, Trash2 } from 'lucide-react';

interface FormEditorProps {
  data: CaseData;
  onChange: (data: CaseData) => void;
}

const FormEditor: React.FC<FormEditorProps> = ({ data, onChange }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [smartPasteContent, setSmartPasteContent] = useState('');
  const [showSmartPaste, setShowSmartPaste] = useState(false);

  const handleChange = (field: keyof CaseData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleLawyerChange = (index: number, field: keyof Lawyer, value: string) => {
    const newLawyers = [...data.lawyers];
    newLawyers[index] = { ...newLawyers[index], [field]: value };
    handleChange('lawyers', newLawyers);
  };

  const addLawyer = () => {
    handleChange('lawyers', [...data.lawyers, { name: '', phone: '', firm: '', licenseNo: '' }]);
  };

  const removeLawyer = (index: number) => {
    const newLawyers = data.lawyers.filter((_, i) => i !== index);
    handleChange('lawyers', newLawyers);
  };

  const handleSmartFill = async () => {
    if (!smartPasteContent.trim()) return;
    setIsAnalyzing(true);
    try {
      const extracted = await extractCaseData(smartPasteContent);
      onChange({ ...data, ...extracted, id: data.id }); // Preserve ID
      setShowSmartPaste(false);
      setSmartPasteContent('');
    } catch (e) {
      alert("AI Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 p-4 pb-20">
      
      {/* Smart Paste Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg border border-indigo-100">
        <button 
          onClick={() => setShowSmartPaste(!showSmartPaste)}
          className="flex items-center gap-2 text-indigo-700 font-semibold text-sm hover:text-indigo-900 transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          {showSmartPaste ? '关闭智能识别' : '智能识别 (AI Smart Fill)'}
        </button>
        
        {showSmartPaste && (
          <div className="mt-3 space-y-2">
            <textarea
              className="w-full p-3 text-sm border border-indigo-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
              rows={4}
              placeholder="在此粘贴案情描述、聊天记录或已有文档内容..."
              value={smartPasteContent}
              onChange={(e) => setSmartPasteContent(e.target.value)}
            />
            <button
              onClick={handleSmartFill}
              disabled={isAnalyzing || !smartPasteContent.trim()}
              className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md shadow-sm hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
            >
              {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin"/> : 'AI 识别并填充'}
            </button>
          </div>
        )}
      </div>

      {/* Case Info */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 border-b pb-2">基础案情 (Case Info)</h3>
        <div className="grid grid-cols-1 gap-4">
           <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">执行法院</label>
            <input 
              type="text" 
              className="w-full p-2 border rounded text-sm"
              value={data.courtName}
              onChange={(e) => handleChange('courtName', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">案号</label>
            <input 
              type="text" 
              className="w-full p-2 border rounded text-sm"
              value={data.caseNumber}
              onChange={(e) => handleChange('caseNumber', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Applicant / Client */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 border-b pb-2">当事人 (Client)</h3>
        <div className="grid grid-cols-2 gap-4">
          <input 
            type="text" placeholder="姓名" className="p-2 border rounded text-sm"
            value={data.clientName} onChange={(e) => handleChange('clientName', e.target.value)}
          />
           <select 
            className="p-2 border rounded text-sm"
            value={data.clientGender} onChange={(e) => handleChange('clientGender', e.target.value)}
          >
            <option value="男">男</option>
            <option value="女">女</option>
          </select>
          <input 
            type="text" placeholder="民族" className="p-2 border rounded text-sm"
            value={data.clientEthnicity} onChange={(e) => handleChange('clientEthnicity', e.target.value)}
          />
           <input 
            type="date" placeholder="出生日期" className="p-2 border rounded text-sm"
            value={data.clientDob} onChange={(e) => handleChange('clientDob', e.target.value)}
          />
        </div>
         <input 
            type="text" placeholder="身份证号" className="w-full p-2 border rounded text-sm mt-2"
            value={data.clientId} onChange={(e) => handleChange('clientId', e.target.value)}
          />
          <input 
            type="text" placeholder="住址" className="w-full p-2 border rounded text-sm mt-2"
            value={data.clientAddress} onChange={(e) => handleChange('clientAddress', e.target.value)}
          />
      </section>

       {/* Lawyers */}
      <section className="space-y-4">
        <div className="flex justify-between items-center border-b pb-2">
          <h3 className="text-lg font-bold text-gray-800">代理律师 (Lawyers)</h3>
          <button onClick={addLawyer} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Plus className="w-4 h-4"/></button>
        </div>
        {data.lawyers.map((lawyer, idx) => (
          <div key={idx} className="bg-gray-50 p-3 rounded border relative group">
            <button onClick={() => removeLawyer(idx)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4"/></button>
            <div className="grid grid-cols-2 gap-2 mb-2">
               <input 
                type="text" placeholder="姓名" className="p-2 border rounded text-sm"
                value={lawyer.name} onChange={(e) => handleLawyerChange(idx, 'name', e.target.value)}
              />
              <input 
                type="text" placeholder="电话" className="p-2 border rounded text-sm"
                value={lawyer.phone} onChange={(e) => handleLawyerChange(idx, 'phone', e.target.value)}
              />
            </div>
             <input 
                type="text" placeholder="执业证号" className="w-full p-2 border rounded text-sm mb-2"
                value={lawyer.licenseNo} onChange={(e) => handleLawyerChange(idx, 'licenseNo', e.target.value)}
              />
               <input 
                type="text" placeholder="律所名称" className="w-full p-2 border rounded text-sm"
                value={lawyer.firm} onChange={(e) => handleLawyerChange(idx, 'firm', e.target.value)}
              />
          </div>
        ))}
      </section>

      {/* Target */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 border-b pb-2">调查对象 (Target)</h3>
        <div className="space-y-2">
           <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">接受调查人 (机构)</label>
            <input 
              type="text" className="w-full p-2 border rounded text-sm"
              value={data.investigationTarget} onChange={(e) => handleChange('investigationTarget', e.target.value)}
            />
          </div>
           <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">被执行人姓名</label>
            <input 
              type="text" className="w-full p-2 border rounded text-sm"
              value={data.targetPersonName} onChange={(e) => handleChange('targetPersonName', e.target.value)}
            />
          </div>
           <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">被执行人身份证</label>
            <input 
              type="text" className="w-full p-2 border rounded text-sm"
              value={data.targetPersonId} onChange={(e) => handleChange('targetPersonId', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Request Details */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 border-b pb-2">请求详情 (Request)</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">开始日期</label>
            <input 
              type="date" className="w-full p-2 border rounded text-sm"
              value={data.dateStart} onChange={(e) => handleChange('dateStart', e.target.value)}
            />
          </div>
           <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">结束日期</label>
            <input 
              type="date" className="w-full p-2 border rounded text-sm"
              value={data.dateEnd} onChange={(e) => handleChange('dateEnd', e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">查询内容</label>
          <textarea 
            className="w-full p-2 border rounded text-sm"
            rows={4}
            value={data.requestItems} onChange={(e) => handleChange('requestItems', e.target.value)}
          />
        </div>
      </section>
    </div>
  );
};

export default FormEditor;