import React from 'react';
import { CaseData } from '../types';

interface DocumentPreviewProps {
  data: CaseData;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ data }) => {
  
  const formatDate = (dateStr: string) => {
    if(!dateStr) return '    年  月  日';
    const d = new Date(dateStr);
    if(isNaN(d.getTime())) return dateStr;
    return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
  };

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const currentDay = new Date().getDate();

  return (
    <>
      {/* PAGE 1: Investigation Order Application */}
      <div className="legal-doc bg-white shadow-lg mx-auto p-[20mm] w-[210mm] min-h-[297mm] text-lg font-serif leading-loose mb-8 text-justify relative print:shadow-none print:w-full print:mb-0 print:mx-0">
        
        <h1 className="text-3xl font-bold text-center mb-10 mt-4 font-serif tracking-widest">调查令申请书</h1>

        <div className="space-y-2 mb-6">
          <p><span className="font-bold">当事人：</span>{data.clientName}，{data.clientGender}，{data.clientEthnicity}，{formatDate(data.clientDob)}出生，住{data.clientAddress}，身份证：{data.clientId}。</p>
        </div>

        <div className="space-y-4 mb-6">
          {data.lawyers.map((lawyer, index) => (
            <div key={index}>
              <p><span className="font-bold">申请人：</span>姓名：{lawyer.name} &nbsp;&nbsp;&nbsp; 职务：律师</p>
              <p>工作单位：{lawyer.firm}，联系电话：{lawyer.phone}</p>
              <p>律师执业证号码：{lawyer.licenseNo}</p>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <p><span className="font-bold">接受调查人：</span>{data.investigationTarget}</p>
          <p><span className="font-bold">被执行人：</span>{data.targetPersonName}，身份证号：{data.targetPersonId}</p>
        </div>

        <div className="mb-6">
          <p>
            <span className="font-bold">请求事项：</span>请求贵院出具调查令，以便申请人持调查令前往{data.investigationTarget}查询以下被执行人的{data.requestItems}（自 {formatDate(data.dateStart)} 起至 {formatDate(data.dateEnd)} 止）。
          </p>
        </div>

        <div className="mb-12">
          <p><span className="font-bold">事实和理由：</span>{data.clientName}与{data.targetPersonName}民间借贷纠纷一案，贵院已经执行立案，案号为{data.caseNumber}。申请人初步了解被执行人在{data.investigationTarget}有实名认证账户，但需调查令才能前往{data.investigationTarget}查询账户信息、交易记录。</p>
          <p className="indent-9 mt-2">为维护当事人的合法权益，特依法申请贵院对以上事项开出调查令，以便申请人能持令前往当地调查取得上述财产线索。</p>
        </div>

        <div className="mb-16">
          <p>此致</p>
          <p>{data.courtName}</p>
        </div>

        <div className="text-right mt-24">
          <p className="mr-24">申请人：______________</p>
          <br/>
          <p className="mr-12">{currentYear} 年 {currentMonth} 月 {currentDay} 日</p>
        </div>

      </div>

      {/* PAGE 2: Commitment Letter */}
      <div className="legal-doc bg-white shadow-lg mx-auto p-[20mm] w-[210mm] min-h-[297mm] text-lg font-serif leading-loose text-justify print:shadow-none print:w-full print:mx-0">
        
        <h1 className="text-3xl font-bold text-center mb-16 mt-8 font-serif tracking-widest">调查令使用承诺书</h1>

        <div className="mb-8">
          <p>{data.courtName}：</p>
        </div>

        <p className="indent-9 mb-6">作为律师调查令申请人，在使用律师调查令过程中，将遵守相关法律规定，并作出以下承诺：</p>

        <div className="space-y-6 pl-2">
          <p>1. 持令调查时，主动出示律师调查令和执业证等证件，交由接受调查人核对。</p>
          <p>2. 在律师调查令的有效期间调查取证，有效期限届满，不得使用律师调查令。</p>
          <p>3. 持令取证后，在调查结束后五个工作日内将调查收集证据、调查令回执交回人民法院。</p>
          <p>4. 因自身原因未使用调查令或接受调查人未提供证据，在调查令载明的有效期限届满后五个工作日内，将调查令和回执退还人民法院。</p>
          <p>5. 对调查获得的证据和信息，仅限于本案审判(执行)工作使用，不对外泄露和擅作他用。</p>
        </div>

        <p className="indent-9 mt-12">如违反上述内容，按照《关于在民事审判程序和执行程序中实行律师调查令的若干规定(试行)》第十六条处理。</p>

        <div className="text-right mt-32">
          <p className="mr-24">申请人：______________</p>
          <br/>
          <p className="mr-12">{currentYear} 年 {currentMonth} 月 {currentDay} 日</p>
        </div>

      </div>
    </>
  );
};

export default DocumentPreview;