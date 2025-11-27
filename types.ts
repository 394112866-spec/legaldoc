export interface Lawyer {
  name: string;
  licenseNo: string;
  phone: string;
  firm: string;
}

export interface CaseData {
  id: string;
  // Party (Client) Info
  clientName: string;
  clientGender: '男' | '女';
  clientEthnicity: string;
  clientDob: string; // YYYY-MM-DD
  clientAddress: string;
  clientId: string;

  // Lawyers (can be 1 or 2)
  lawyers: Lawyer[];

  // Target of Investigation
  investigationTarget: string; // e.g. Alipay

  // Person Subject to Execution
  targetPersonName: string;
  targetPersonId: string;

  // Request Details
  dateStart: string;
  dateEnd: string;
  requestItems: string; // Free text for now, or structured checkboxes

  // Case Info
  caseNumber: string; // (2010) 杭富执民字第 583 号
  courtName: string;
  
  // Meta
  applicationDate: string;
}

export const DEFAULT_CASE: CaseData = {
  id: 'default',
  clientName: '徐国庆',
  clientGender: '男',
  clientEthnicity: '汉族',
  clientDob: '1969-11-03',
  clientAddress: '富阳市常安镇东风村 202 号',
  clientId: '33012319691103381X',
  lawyers: [
    {
      name: '谢文峰',
      licenseNo: '13601202410801391',
      phone: '18170851109',
      firm: '江西中恩信律师事务所'
    },
    {
      name: '张瑞康',
      licenseNo: '13601202010174384',
      phone: '15921526879',
      firm: '江西中恩信律师事务所'
    }
  ],
  investigationTarget: '支付宝支付科技有限公司',
  targetPersonName: '章立刚',
  targetPersonId: '330123197703292512',
  dateStart: '2009-10-09',
  dateEnd: '2025-10-31',
  requestItems: '账户信息、账户余额、绑定银行卡信息、购买基金、理财产品、保险产品信息及交易流水。',
  caseNumber: '（2010）杭富执民字第 583 号',
  courtName: '浙江省杭州市富阳区人民法院',
  applicationDate: new Date().toISOString().split('T')[0]
};