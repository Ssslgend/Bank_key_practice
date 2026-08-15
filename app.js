(function() {
  'use strict';

  var STORAGE_KEY = 'bank_business_records';
  var WRONG_KEY = 'bank_business_wrong';

  var QUESTIONS = [
    // 查询类业务 (10001-10020)
    { id: 'B001', businessCode: '10001', businessName: '账户余额查询', category: '查询类业务', difficulty: '初级', description: '客户到柜面查询本人储蓄账户余额。', reference: { accountName: '张伟', accountNumber: '6222000012345678', accountType: '一类户', currency: '人民币', balance: '58,320.00' }, fields: [{ name: '账号', type: 'text', value: '6222000012345678' }] },
    { id: 'B002', businessCode: '10002', businessName: '客户信息查询', category: '查询类业务', difficulty: '初级', description: '柜员根据客户要求查询客户基本信息。', reference: { customerName: '李娜', idType: '居民身份证', idNumber: '110101199003071234', phone: '13800138000', address: '北京市朝阳区建国路88号' }, fields: [{ name: '客户姓名', type: 'text', value: '李娜' }, { name: '身份证号', type: 'text', value: '110101199003071234' }] },
    { id: 'B003', businessCode: '10003', businessName: '交易明细查询', category: '查询类业务', difficulty: '初级', description: '客户查询指定时间段内的账户交易明细。', reference: { accountNumber: '6222000098765432', startDate: '20260101', endDate: '20260801', transactionCount: '15' }, fields: [{ name: '账号', type: 'text', value: '6222000098765432' }, { name: '开始日期', type: 'text', value: '20260101' }, { name: '结束日期', type: 'text', value: '20260801' }] },
    { id: 'B004', businessCode: '10004', businessName: '贷款余额查询', category: '查询类业务', difficulty: '中级', description: '客户查询个人住房贷款剩余本金和还款计划。', reference: { loanAccount: 'DK2023010001', borrower: '王强', loanType: '个人住房贷款', remainingPrincipal: '458,000.00', nextPaymentDate: '20260901' }, fields: [{ name: '贷款账号', type: 'text', value: 'DK2023010001' }, { name: '借款人', type: 'text', value: '王强' }] },
    { id: 'B005', businessCode: '10005', businessName: '账户状态查询', category: '查询类业务', difficulty: '初级', description: '查询账户当前状态及冻结信息。', reference: { accountNumber: '6222000055556666', status: '正常', openDate: '20200315', branch: '中国工商银行北京分行' }, fields: [{ name: '账号', type: 'text', value: '6222000055556666' }] },
    { id: 'B006', businessCode: '10006', businessName: '利率查询', category: '查询类业务', difficulty: '初级', description: '查询当前储蓄存款利率。', reference: { depositType: '整存整取', term: '一年', rate: '1.75%', effectiveDate: '20240101' }, fields: [{ name: '存款类型', type: 'select', value: '整存整取', options: ['整存整取', '零存整取', '活期'] }, { name: '期限', type: 'select', value: '一年', options: ['三个月', '半年', '一年', '三年', '五年'] }] },
    { id: 'B007', businessCode: '10007', businessName: '手续费查询', category: '查询类业务', difficulty: '初级', description: '查询跨行转账手续费标准。', reference: { transferType: '跨行转账', amount: '10000', fee: '5.00', channel: '柜台' }, fields: [{ name: '转账类型', type: 'select', value: '跨行转账', options: ['行内转账', '跨行转账', '同城转账'] }, { name: '金额', type: 'text', value: '10000' }] },
    { id: 'B008', businessCode: '10008', businessName: '信用卡账单查询', category: '查询类业务', difficulty: '中级', description: '客户查询信用卡当期账单明细。', reference: { cardNumber: '6225880112345678', billMonth: '202607', totalAmount: '12,580.00', minPayment: '1,258.00', dueDate: '20260825' }, fields: [{ name: '卡号', type: 'text', value: '6225880112345678' }, { name: '账单月份', type: 'text', value: '202607' }] },
    { id: 'B009', businessCode: '10009', businessName: '外汇牌价查询', category: '查询类业务', difficulty: '中级', description: '查询当日外汇买入卖出牌价。', reference: { currency: '美元', buyRate: '720.50', sellRate: '723.50', middleRate: '722.00', date: '20260801' }, fields: [{ name: '币种', type: 'select', value: '美元', options: ['美元', '欧元', '日元', '英镑'] }, { name: '日期', type: 'text', value: '20260801' }] },
    { id: 'B010', businessCode: '10010', businessName: '理财产品查询', category: '查询类业务', difficulty: '中级', description: '客户查询在售理财产品列表。', reference: { productName: '稳利宝90天', expectedReturn: '3.85%', riskLevel: '中低', minAmount: '10000', term: '90天' }, fields: [{ name: '产品名称', type: 'text', value: '稳利宝90天' }] },
    { id: 'B011', businessCode: '10011', businessName: '客户等级查询', category: '查询类业务', difficulty: '初级', description: '查询客户星级等级和权益。', reference: { customerName: '赵敏', level: '五星级', points: '28500', validUntil: '20270101' }, fields: [{ name: '客户姓名', type: 'text', value: '赵敏' }] },
    { id: 'B012', businessCode: '10012', businessName: '定期存款查询', category: '查询类业务', difficulty: '初级', description: '查询客户名下所有定期存款。', reference: { customerName: '刘洋', depositCount: '3', totalAmount: '150,000.00', maturityDate: '20270315' }, fields: [{ name: '客户姓名', type: 'text', value: '刘洋' }] },
    { id: 'B013', businessCode: '10013', businessName: '电子回单查询', category: '查询类业务', difficulty: '中级', description: '根据交易流水号查询电子回单。', reference: { transactionId: 'TXN20260801001', amount: '5000.00', date: '20260801', type: '转账' }, fields: [{ name: '交易流水号', type: 'text', value: 'TXN20260801001' }] },
    { id: 'B014', businessCode: '10014', businessName: '账户开户行查询', category: '查询类业务', difficulty: '初级', description: '查询账户的开户行信息。', reference: { accountNumber: '6222000011112222', branch: '中国工商银行北京朝阳支行', branchCode: '102100099999' }, fields: [{ name: '账号', type: 'text', value: '6222000011112222' }] },
    { id: 'B015', businessCode: '10015', businessName: '密码状态查询', category: '查询类业务', difficulty: '初级', description: '查询账户密码状态。', reference: { accountNumber: '6222000033334444', passwordStatus: '正常', lastChangeDate: '20260501' }, fields: [{ name: '账号', type: 'text', value: '6222000033334444' }] },
    { id: 'B016', businessCode: '10016', businessName: '签约关系查询', category: '查询类业务', difficulty: '中级', description: '查询账户的代扣代缴签约关系。', reference: { accountNumber: '6222000077778888', signType: '水电费代扣', signDate: '20240101', status: '正常' }, fields: [{ name: '账号', type: 'text', value: '6222000077778888' }] },
    { id: 'B017', businessCode: '10017', businessName: '对账单查询', category: '查询类业务', difficulty: '中级', description: '查询企业对账单信息。', reference: { companyName: '北京科技有限公司', accountNumber: '0200001234567890123', period: '202607', balance: '258,900.00' }, fields: [{ name: '企业名称', type: 'text', value: '北京科技有限公司' }, { name: '账号', type: 'text', value: '0200001234567890123' }] },
    { id: 'B018', businessCode: '10018', businessName: '征信报告查询', category: '查询类业务', difficulty: '高级', description: '客户授权查询个人征信报告。', reference: { customerName: '陈晨', idNumber: '310101198805156789', queryReason: '贷款审批', reportDate: '20260801' }, fields: [{ name: '客户姓名', type: 'text', value: '陈晨' }, { name: '身份证号', type: 'text', value: '310101198805156789' }, { name: '查询原因', type: 'select', value: '贷款审批', options: ['贷款审批', '信用卡审批', '本人查询'] }] },
    { id: 'B019', businessCode: '10019', businessName: '积分查询', category: '查询类业务', difficulty: '初级', description: '查询客户银行卡积分余额。', reference: { cardNumber: '6222000012349999', points: '15800', expiryDate: '20270101' }, fields: [{ name: '卡号', type: 'text', value: '6222000012349999' }] },
    { id: 'B020', businessCode: '10020', businessName: '限额查询', category: '查询类业务', difficulty: '初级', description: '查询账户转账限额设置。', reference: { accountNumber: '6222000055557777', dailyLimit: '50000', singleLimit: '20000', channel: '网银' }, fields: [{ name: '账号', type: 'text', value: '6222000055557777' }] },

    // 存取款业务 (20001-20020)
    { id: 'B021', businessCode: '20001', businessName: '现金存款', category: '存取款业务', difficulty: '初级', description: '客户到柜台办理现金存款业务。', reference: { accountNumber: '6222000012345678', accountName: '张伟', amount: '5000', currency: '人民币' }, fields: [{ name: '账号', type: 'text', value: '6222000012345678' }, { name: '金额', type: 'text', value: '5000' }, { name: '币种', type: 'select', value: '人民币', options: ['人民币', '美元', '欧元'] }] },
    { id: 'B022', businessCode: '20002', businessName: '现金取款', category: '存取款业务', difficulty: '初级', description: '客户持卡到柜台办理现金取款。', reference: { cardNumber: '6222000098765432', accountName: '李娜', amount: '2000', currency: '人民币' }, fields: [{ name: '卡号', type: 'text', value: '6222000098765432' }, { name: '金额', type: 'text', value: '2000' }] },
    { id: 'B023', businessCode: '20003', businessName: '定期存入', category: '存取款业务', difficulty: '中级', description: '客户办理定期存款开户。', reference: { accountNumber: '6222000055556666', accountName: '王强', amount: '100000', term: '一年', rate: '1.75%' }, fields: [{ name: '账号', type: 'text', value: '6222000055556666' }, { name: '金额', type: 'text', value: '100000' }, { name: '期限', type: 'select', value: '一年', options: ['三个月', '半年', '一年', '三年', '五年'] }] },
    { id: 'B024', businessCode: '20004', businessName: '定期支取', category: '存取款业务', difficulty: '中级', description: '客户提前支取定期存款。', reference: { depositAccount: 'DT2025010001', accountName: '赵敏', principal: '50000', interest: '437.50', penalty: '87.50' }, fields: [{ name: '定期账号', type: 'text', value: 'DT2025010001' }, { name: '本金', type: 'text', value: '50000' }] },
    { id: 'B025', businessCode: '20005', businessName: '零存整取', category: '存取款业务', difficulty: '中级', description: '客户办理零存整取业务。', reference: { accountNumber: '6222000011112222', accountName: '刘洋', monthlyAmount: '2000', term: '一年' }, fields: [{ name: '账号', type: 'text', value: '6222000011112222' }, { name: '月存金额', type: 'text', value: '2000' }, { name: '期限', type: 'select', value: '一年', options: ['一年', '三年', '五年'] }] },
    { id: 'B026', businessCode: '20006', businessName: '存本取息', category: '存取款业务', difficulty: '中级', description: '客户办理存本取息业务。', reference: { accountNumber: '6222000033334444', accountName: '陈晨', principal: '200000', term: '三年', monthlyInterest: '583.33' }, fields: [{ name: '账号', type: 'text', value: '6222000033334444' }, { name: '本金', type: 'text', value: '200000' }, { name: '期限', type: 'select', value: '三年', options: ['一年', '三年', '五年'] }] },
    { id: 'B027', businessCode: '20007', businessName: '大额现金存款', category: '存取款业务', difficulty: '高级', description: '客户存入大额现金需登记。', reference: { accountNumber: '6222000077778888', accountName: '周杰', amount: '200000', source: '经营收入', idType: '居民身份证', idNumber: '440101199208123456' }, fields: [{ name: '账号', type: 'text', value: '6222000077778888' }, { name: '金额', type: 'text', value: '200000' }, { name: '现金来源', type: 'text', value: '经营收入' }, { name: '身份证号', type: 'text', value: '440101199208123456' }] },
    { id: 'B028', businessCode: '20008', businessName: '大额现金取款', category: '存取款业务', difficulty: '高级', description: '客户支取大额现金需提前预约。', reference: { accountNumber: '6222000099990000', accountName: '吴磊', amount: '150000', appointmentId: 'APT20260801001' }, fields: [{ name: '账号', type: 'text', value: '6222000099990000' }, { name: '金额', type: 'text', value: '150000' }, { name: '预约编号', type: 'text', value: 'APT20260801001' }] },
    { id: 'B029', businessCode: '20009', businessName: '外币兑换', category: '存取款业务', difficulty: '高级', description: '客户将美元兑换为人民币。', reference: { customerName: '孙丽', idNumber: '110101199506071234', usdAmount: '5000', rate: '720.50', cnyAmount: '36025.00' }, fields: [{ name: '客户姓名', type: 'text', value: '孙丽' }, { name: '身份证号', type: 'text', value: '110101199506071234' }, { name: '美元金额', type: 'text', value: '5000' }, { name: '人民币金额', type: 'text', value: '36025' }] },
    { id: 'B030', businessCode: '20010', businessName: '整存零取', category: '存取款业务', difficulty: '中级', description: '客户办理整存零取业务。', reference: { accountNumber: '6222000022223333', accountName: '郑浩', principal: '60000', term: '一年', monthlyWithdraw: '5000' }, fields: [{ name: '账号', type: 'text', value: '6222000022223333' }, { name: '本金', type: 'text', value: '60000' }, { name: '期限', type: 'select', value: '一年', options: ['一年', '三年', '五年'] }] },
    { id: 'B031', businessCode: '20011', businessName: '通知存款', category: '存取款业务', difficulty: '高级', description: '客户办理一天通知存款。', reference: { accountNumber: '6222000044445555', accountName: '马超', amount: '500000', notifyType: '一天通知', rate: '0.80%' }, fields: [{ name: '账号', type: 'text', value: '6222000044445555' }, { name: '金额', type: 'text', value: '500000' }, { name: '通知类型', type: 'select', value: '一天通知', options: ['一天通知', '七天通知'] }] },
    { id: 'B032', businessCode: '20012', businessName: '协定存款', category: '存取款业务', difficulty: '高级', description: '企业办理协定存款业务。', reference: { accountNumber: '0200001234567890456', companyName: '上海贸易有限公司', basicAmount: '100000', agreementRate: '1.15%' }, fields: [{ name: '账号', type: 'text', value: '0200001234567890456' }, { name: '企业名称', type: 'text', value: '上海贸易有限公司' }, { name: '基本额度', type: 'text', value: '100000' }] },
    { id: 'B033', businessCode: '20013', businessName: '教育储蓄', category: '存取款业务', difficulty: '中级', description: '客户为子女办理教育储蓄。', reference: { accountNumber: '6222000066667777', accountName: '林峰', studentName: '林小明', school: '北京第一中学', monthlyAmount: '500' }, fields: [{ name: '账号', type: 'text', value: '6222000066667777' }, { name: '学生姓名', type: 'text', value: '林小明' }, { name: '月存金额', type: 'text', value: '500' }] },
    { id: 'B034', businessCode: '20014', businessName: '定活两便', category: '存取款业务', difficulty: '初级', description: '客户办理定活两便存款。', reference: { accountNumber: '6222000088889999', accountName: '黄磊', amount: '20000', rate: '按一年期定期六折' }, fields: [{ name: '账号', type: 'text', value: '6222000088889999' }, { name: '金额', type: 'text', value: '20000' }] },
    { id: 'B035', businessCode: '20015', businessName: '现金汇款', category: '存取款业务', difficulty: '中级', description: '客户以现金方式向异地汇款。', reference: { payeeName: '张三', payeeAccount: '6222000012340000', payeeBank: '中国工商银行上海分行', amount: '8000', fee: '8.00' }, fields: [{ name: '收款人', type: 'text', value: '张三' }, { name: '收款账号', type: 'text', value: '6222000012340000' }, { name: '金额', type: 'text', value: '8000' }] },
    { id: 'B036', businessCode: '20016', businessName: '零钱兑换', category: '存取款业务', difficulty: '初级', description: '客户兑换零钱。', reference: { accountNumber: '6222000010102020', amount: '1000', denomination: '10元' }, fields: [{ name: '账号', type: 'text', value: '6222000010102020' }, { name: '金额', type: 'text', value: '1000' }, { name: '面额', type: 'select', value: '10元', options: ['1元', '5元', '10元', '20元', '50元', '100元'] }] },
    { id: 'B037', businessCode: '20017', businessName: '残币兑换', category: '存取款业务', difficulty: '初级', description: '客户兑换残缺人民币。', reference: { amount: '500', condition: '残缺面积不超过1/5', exchangeAmount: '500' }, fields: [{ name: '金额', type: 'text', value: '500' }, { name: '残缺程度', type: 'select', value: '残缺面积不超过1/5', options: ['残缺面积不超过1/5', '残缺面积不超过1/2', '残缺面积超过1/2'] }] },
    { id: 'B038', businessCode: '20018', businessName: '定期到期支取', category: '存取款业务', difficulty: '初级', description: '客户支取到期定期存款。', reference: { depositAccount: 'DT20250801001', accountName: '周杰', principal: '100000', interest: '1750', maturityDate: '20260801' }, fields: [{ name: '定期账号', type: 'text', value: 'DT20250801001' }, { name: '本金', type: 'text', value: '100000' }] },
    { id: 'B039', businessCode: '20019', businessName: '利息税扣缴', category: '存取款业务', difficulty: '中级', description: '查询利息税扣缴情况。', reference: { accountNumber: '6222000020203030', taxYear: '2025', interestIncome: '3500', taxAmount: '700' }, fields: [{ name: '账号', type: 'text', value: '6222000020203030' }, { name: '税年', type: 'text', value: '2025' }] },
    { id: 'B040', businessCode: '20020', businessName: '存款证明', category: '存取款业务', difficulty: '中级', description: '客户申请开具存款证明。', reference: { accountNumber: '6222000040405050', accountName: '孙丽', balance: '200000', purpose: '签证申请', validUntil: '20270201' }, fields: [{ name: '账号', type: 'text', value: '6222000040405050' }, { name: '用途', type: 'text', value: '签证申请' }] },

    // 转账汇款业务 (30001-30020)
    { id: 'B041', businessCode: '30001', businessName: '行内转账', category: '转账汇款业务', difficulty: '初级', description: '客户办理本行账户间转账。', reference: { fromAccount: '6222000012345678', toAccount: '6222000098765432', amount: '10000', remark: '货款' }, fields: [{ name: '转出账号', type: 'text', value: '6222000012345678' }, { name: '转入账号', type: 'text', value: '6222000098765432' }, { name: '金额', type: 'text', value: '10000' }, { name: '摘要', type: 'text', value: '货款' }] },
    { id: 'B042', businessCode: '30002', businessName: '跨行转账', category: '转账汇款业务', difficulty: '中级', description: '客户办理跨行转账业务。', reference: { fromAccount: '6222000055556666', toAccount: '6217001234567890', toBank: '中国建设银行北京分行', amount: '25000', fee: '2.50' }, fields: [{ name: '转出账号', type: 'text', value: '6222000055556666' }, { name: '转入账号', type: 'text', value: '6217001234567890' }, { name: '收款银行', type: 'text', value: '中国建设银行北京分行' }, { name: '金额', type: 'text', value: '25000' }] },
    { id: 'B043', businessCode: '30003', businessName: '对公转账', category: '转账汇款业务', difficulty: '高级', description: '企业办理对公账户转账。', reference: { fromAccount: '0200001234567890123', companyName: '北京科技有限公司', toAccount: '0200009876543210987', toCompany: '上海贸易有限公司', amount: '150000', purpose: '采购款' }, fields: [{ name: '转出账号', type: 'text', value: '0200001234567890123' }, { name: '转入账号', type: 'text', value: '0200009876543210987' }, { name: '金额', type: 'text', value: '150000' }, { name: '用途', type: 'text', value: '采购款' }] },
    { id: 'B044', businessCode: '30004', businessName: '批量转账', category: '转账汇款业务', difficulty: '高级', description: '企业办理工资批量转账。', reference: { fromAccount: '0200001234567890123', totalCount: '50', totalAmount: '250000', batchId: 'BAT20260801001' }, fields: [{ name: '转出账号', type: 'text', value: '0200001234567890123' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '250000' }, { name: '批次号', type: 'text', value: 'BAT20260801001' }] },
    { id: 'B045', businessCode: '30005', businessName: '手机号转账', category: '转账汇款业务', difficulty: '初级', description: '通过手机号向他人转账。', reference: { fromAccount: '6222000011112222', toPhone: '13900139000', toName: '张三', amount: '3000' }, fields: [{ name: '转出账号', type: 'text', value: '6222000011112222' }, { name: '收款手机', type: 'text', value: '13900139000' }, { name: '金额', type: 'text', value: '3000' }] },
    { id: 'B046', businessCode: '30006', businessName: '预约转账', category: '转账汇款业务', difficulty: '中级', description: '设置定时预约转账。', reference: { fromAccount: '6222000033334444', toAccount: '6222000055556666', amount: '5000', executeDate: '20260901' }, fields: [{ name: '转出账号', type: 'text', value: '6222000033334444' }, { name: '转入账号', type: 'text', value: '6222000055556666' }, { name: '金额', type: 'text', value: '5000' }, { name: '执行日期', type: 'text', value: '20260901' }] },
    { id: 'B047', businessCode: '30007', businessName: '信用卡还款', category: '转账汇款业务', difficulty: '初级', description: '用储蓄卡为信用卡还款。', reference: { debitCard: '6222000077778888', creditCard: '6225880112345678', amount: '12580', type: '全额还款' }, fields: [{ name: '储蓄卡号', type: 'text', value: '6222000077778888' }, { name: '信用卡号', type: 'text', value: '6225880112345678' }, { name: '还款金额', type: 'text', value: '12580' }, { name: '还款类型', type: 'select', value: '全额还款', options: ['全额还款', '最低还款', '自定义金额'] }] },
    { id: 'B048', businessCode: '30008', businessName: '贷款发放', category: '转账汇款业务', difficulty: '高级', description: '发放个人消费贷款。', reference: { loanAccount: 'DK2026080001', borrower: '王强', idNumber: '110101199003071234', amount: '200000', term: '36个月', rate: '4.75%' }, fields: [{ name: '贷款账号', type: 'text', value: 'DK2026080001' }, { name: '借款人', type: 'text', value: '王强' }, { name: '身份证号', type: 'text', value: '110101199003071234' }, { name: '贷款金额', type: 'text', value: '200000' }, { name: '期限', type: 'select', value: '36个月', options: ['12个月', '24个月', '36个月', '60个月'] }] },
    { id: 'B049', businessCode: '30009', businessName: '贷款还款', category: '转账汇款业务', difficulty: '中级', description: '办理个人贷款提前还款。', reference: { loanAccount: 'DK2024010001', borrower: '李娜', remainingPrincipal: '350000', repayAmount: '100000', penalty: '500' }, fields: [{ name: '贷款账号', type: 'text', value: 'DK2024010001' }, { name: '还款金额', type: 'text', value: '100000' }] },
    { id: 'B050', businessCode: '30010', businessName: '外汇汇款', category: '转账汇款业务', difficulty: '高级', description: '办理跨境外汇汇款。', reference: { fromAccount: '6222000099990000', beneficiaryName: 'John Smith', beneficiaryBank: 'Bank of America', swiftCode: 'BOFAUS3N', usdAmount: '10000', purpose: '留学费用' }, fields: [{ name: '汇款账号', type: 'text', value: '6222000099990000' }, { name: '收款人', type: 'text', value: 'John Smith' }, { name: 'SWIFT代码', type: 'text', value: 'BOFAUS3N' }, { name: '美元金额', type: 'text', value: '10000' }, { name: '汇款用途', type: 'select', value: '留学费用', options: ['留学费用', '旅游消费', '赡家汇款', '贸易货款'] }] },
    { id: 'B051', businessCode: '30011', businessName: '定活互转', category: '转账汇款业务', difficulty: '中级', description: '定期与活期账户互转。', reference: { fromAccount: 'DT2025010001', toAccount: '6222000022223333', amount: '50000', direction: '定期转活期' }, fields: [{ name: '转出账号', type: 'text', value: 'DT2025010001' }, { name: '转入账号', type: 'text', value: '6222000022223333' }, { name: '金额', type: 'text', value: '50000' }, { name: '方向', type: 'select', value: '定期转活期', options: ['定期转活期', '活期转定期'] }] },
    { id: 'B052', businessCode: '30012', businessName: '基金申购', category: '转账汇款业务', difficulty: '高级', description: '客户申购基金产品。', reference: { accountNumber: '6222000044445555', fundCode: '000001', fundName: '华夏成长混合', amount: '10000', share: '5000.00' }, fields: [{ name: '账号', type: 'text', value: '6222000044445555' }, { name: '基金代码', type: 'text', value: '000001' }, { name: '申购金额', type: 'text', value: '10000' }] },
    { id: 'B053', businessCode: '30013', businessName: '基金赎回', category: '转账汇款业务', difficulty: '高级', description: '客户赎回基金产品。', reference: { accountNumber: '6222000044445555', fundCode: '000001', share: '5000.00', amount: '10500.00' }, fields: [{ name: '账号', type: 'text', value: '6222000044445555' }, { name: '基金代码', type: 'text', value: '000001' }, { name: '赎回份额', type: 'text', value: '5000' }] },
    { id: 'B054', businessCode: '30014', businessName: '理财产品购买', category: '转账汇款业务', difficulty: '高级', description: '客户购买银行理财产品。', reference: { accountNumber: '6222000066667777', productCode: 'FP202608001', productName: '稳利宝90天', amount: '50000', expectedReturn: '3.85%' }, fields: [{ name: '账号', type: 'text', value: '6222000066667777' }, { name: '产品代码', type: 'text', value: 'FP202608001' }, { name: '购买金额', type: 'text', value: '50000' }] },
    { id: 'B055', businessCode: '30015', businessName: '代扣代缴', category: '转账汇款业务', difficulty: '中级', description: '办理水电费代扣签约。', reference: { accountNumber: '6222000088889999', serviceType: '电费', customerNo: 'BJ20260001', companyName: '北京电力公司' }, fields: [{ name: '扣款账号', type: 'text', value: '6222000088889999' }, { name: '服务类型', type: 'select', value: '电费', options: ['电费', '水费', '燃气费', '话费'] }, { name: '客户编号', type: 'text', value: 'BJ20260001' }] },
    { id: 'B056', businessCode: '30016', businessName: '工资代发', category: '转账汇款业务', difficulty: '高级', description: '企业办理工资代发业务。', reference: { companyAccount: '0200001234567890123', companyName: '北京科技有限公司', totalCount: '35', totalAmount: '175000', period: '202607' }, fields: [{ name: '企业账号', type: 'text', value: '0200001234567890123' }, { name: '企业名称', type: 'text', value: '北京科技有限公司' }, { name: '发放人数', type: 'text', value: '35' }, { name: '发放总额', type: 'text', value: '175000' }] },
    { id: 'B057', businessCode: '30017', businessName: '社保缴费', category: '转账汇款业务', difficulty: '中级', description: '个人缴纳社会保险费。', reference: { accountNumber: '6222000010102020', socialSecurityNo: 'SB110101199003071234', amount: '1500', period: '202608' }, fields: [{ name: '扣款账号', type: 'text', value: '6222000010102020' }, { name: '社保号', type: 'text', value: 'SB110101199003071234' }, { name: '缴费金额', type: 'text', value: '1500' }, { name: '缴费月份', type: 'text', value: '202608' }] },
    { id: 'B058', businessCode: '30018', businessName: '税款缴纳', category: '转账汇款业务', difficulty: '高级', description: '企业缴纳增值税。', reference: { companyAccount: '0200001234567890123', taxType: '增值税', taxPeriod: '202607', amount: '35000', taxNo: '91110105MA0XXXXX' }, fields: [{ name: '缴税账号', type: 'text', value: '0200001234567890123' }, { name: '税种', type: 'select', value: '增值税', options: ['增值税', '企业所得税', '个人所得税'] }, { name: '税期', type: 'text', value: '202607' }, { name: '金额', type: 'text', value: '35000' }] },
    { id: 'B059', businessCode: '30019', businessName: '定期自动转存', category: '转账汇款业务', difficulty: '中级', description: '设置定期存款到期自动转存。', reference: { depositAccount: 'DT2026010001', accountName: '赵敏', principal: '100000', term: '一年', autoRenew: '是' }, fields: [{ name: '定期账号', type: 'text', value: 'DT2026010001' }, { name: '是否自动转存', type: 'select', value: '是', options: ['是', '否'] }] },
    { id: 'B060', businessCode: '30020', businessName: '跨行代收', category: '转账汇款业务', difficulty: '中级', description: '办理跨行代收业务。', reference: { fromAccount: '6222000020203030', toAccount: '6217001234567890', toBank: '中国农业银行', amount: '8000', purpose: '房租' }, fields: [{ name: '扣款账号', type: 'text', value: '6222000020203030' }, { name: '收款账号', type: 'text', value: '6217001234567890' }, { name: '收款银行', type: 'text', value: '中国农业银行' }, { name: '金额', type: 'text', value: '8000' }] },

    // 客户维护、卡业务、特殊业务 (40001-40020)
    { id: 'B061', businessCode: '40001', businessName: '手机号修改', category: '客户维护业务', difficulty: '初级', description: '客户修改预留手机号码。', reference: { accountNumber: '6222000012345678', customerName: '张伟', oldPhone: '13800138000', newPhone: '13900139000' }, fields: [{ name: '账号', type: 'text', value: '6222000012345678' }, { name: '客户姓名', type: 'text', value: '张伟' }, { name: '新手机号', type: 'text', value: '13900139000' }] },
    { id: 'B062', businessCode: '40002', businessName: '地址修改', category: '客户维护业务', difficulty: '初级', description: '客户修改联系地址。', reference: { accountNumber: '6222000098765432', customerName: '李娜', oldAddress: '北京市朝阳区建国路88号', newAddress: '北京市海淀区中关村大街1号' }, fields: [{ name: '账号', type: 'text', value: '6222000098765432' }, { name: '客户姓名', type: 'text', value: '李娜' }, { name: '新地址', type: 'text', value: '北京市海淀区中关村大街1号' }] },
    { id: 'B063', businessCode: '40003', businessName: '证件更新', category: '客户维护业务', difficulty: '中级', description: '客户更新身份证件信息。', reference: { accountNumber: '6222000055556666', customerName: '王强', oldIdNumber: '110101199003071234', newIdNumber: '110101199003075678', expiryDate: '20360801' }, fields: [{ name: '账号', type: 'text', value: '6222000055556666' }, { name: '客户姓名', type: 'text', value: '王强' }, { name: '新身份证号', type: 'text', value: '110101199003075678' }, { name: '有效期', type: 'text', value: '20360801' }] },
    { id: 'B064', businessCode: '40004', businessName: '客户等级维护', category: '客户维护业务', difficulty: '中级', description: '调整客户星级等级。', reference: { customerName: '赵敏', currentLevel: '四星级', newLevel: '五星级', reason: '资产达标' }, fields: [{ name: '客户姓名', type: 'text', value: '赵敏' }, { name: '新等级', type: 'select', value: '五星级', options: ['一星级', '二星级', '三星级', '四星级', '五星级', '六星级', '七星级'] }] },
    { id: 'B065', businessCode: '40005', businessName: '开卡', category: '卡业务', difficulty: '初级', description: '客户申请开立储蓄卡。', reference: { customerName: '刘洋', idNumber: '110101199205123456', cardType: '借记卡', accountType: '一类户' }, fields: [{ name: '客户姓名', type: 'text', value: '刘洋' }, { name: '身份证号', type: 'text', value: '110101199205123456' }, { name: '卡类型', type: 'select', value: '借记卡', options: ['借记卡', '信用卡'] }, { name: '账户类型', type: 'select', value: '一类户', options: ['一类户', '二类户', '三类户'] }] },
    { id: 'B066', businessCode: '40006', businessName: '挂失', category: '卡业务', difficulty: '初级', description: '客户办理银行卡挂失。', reference: { cardNumber: '6222000077778888', customerName: '陈晨', lostDate: '20260801', lostType: '口头挂失' }, fields: [{ name: '卡号', type: 'text', value: '6222000077778888' }, { name: '客户姓名', type: 'text', value: '陈晨' }, { name: '挂失类型', type: 'select', value: '口头挂失', options: ['口头挂失', '正式挂失'] }] },
    { id: 'B067', businessCode: '40007', businessName: '解挂', category: '卡业务', difficulty: '初级', description: '客户办理解除挂失。', reference: { cardNumber: '6222000077778888', customerName: '陈晨', reportDate: '20260801', status: '已挂失' }, fields: [{ name: '卡号', type: 'text', value: '6222000077778888' }, { name: '客户姓名', type: 'text', value: '陈晨' }] },
    { id: 'B068', businessCode: '40008', businessName: '补卡', category: '卡业务', difficulty: '初级', description: '客户申请补办新卡。', reference: { oldCardNumber: '6222000077778888', customerName: '陈晨', idNumber: '110101198805156789', reason: '卡片损坏' }, fields: [{ name: '原卡号', type: 'text', value: '6222000077778888' }, { name: '客户姓名', type: 'text', value: '陈晨' }, { name: '身份证号', type: 'text', value: '110101198805156789' }, { name: '补卡原因', type: 'select', value: '卡片损坏', options: ['卡片损坏', '卡片丢失', '磁条失效'] }] },
    { id: 'B069', businessCode: '40009', businessName: '销卡', category: '卡业务', difficulty: '中级', description: '客户申请注销银行卡。', reference: { cardNumber: '6222000099990000', customerName: '周杰', balance: '0.00', reason: '不再使用' }, fields: [{ name: '卡号', type: 'text', value: '6222000099990000' }, { name: '客户姓名', type: 'text', value: '周杰' }] },
    { id: 'B070', businessCode: '40010', businessName: '密码重置', category: '特殊业务', difficulty: '中级', description: '客户申请重置账户密码。', reference: { accountNumber: '6222000011112222', customerName: '马超', idNumber: '110101199308123456', resetType: '交易密码' }, fields: [{ name: '账号', type: 'text', value: '6222000011112222' }, { name: '客户姓名', type: 'text', value: '马超' }, { name: '身份证号', type: 'text', value: '110101199308123456' }, { name: '密码类型', type: 'select', value: '交易密码', options: ['交易密码', '查询密码', '登录密码'] }] },
    { id: 'B071', businessCode: '40011', businessName: '账户冻结', category: '特殊业务', difficulty: '高级', description: '根据司法文书冻结账户。', reference: { accountNumber: '6222000033334444', customerName: '林峰', freezeAmount: '100000', reason: '司法冻结', courtOrder: 'JD20260801001' }, fields: [{ name: '账号', type: 'text', value: '6222000033334444' }, { name: '客户姓名', type: 'text', value: '林峰' }, { name: '冻结金额', type: 'text', value: '100000' }, { name: '冻结原因', type: 'select', value: '司法冻结', options: ['司法冻结', '行政冻结', '银行冻结'] }, { name: '冻结文号', type: 'text', value: 'JD20260801001' }] },
    { id: 'B072', businessCode: '40012', businessName: '账户解冻', category: '特殊业务', difficulty: '高级', description: '根据司法文书解除账户冻结。', reference: { accountNumber: '6222000033334444', customerName: '林峰', unfreezeDate: '20260801', courtOrder: 'JD20260801002' }, fields: [{ name: '账号', type: 'text', value: '6222000033334444' }, { name: '客户姓名', type: 'text', value: '林峰' }, { name: '解冻文号', type: 'text', value: 'JD20260801002' }] },
    { id: 'B073', businessCode: '40013', businessName: '凭证补打', category: '特殊业务', difficulty: '初级', description: '客户申请补打交易凭证。', reference: { accountNumber: '6222000055556666', transactionId: 'TXN20260801005', transactionDate: '20260801', amount: '3000' }, fields: [{ name: '账号', type: 'text', value: '6222000055556666' }, { name: '交易流水号', type: 'text', value: 'TXN20260801005' }] },
    { id: 'B074', businessCode: '40014', businessName: '限额调整', category: '客户维护业务', difficulty: '中级', description: '客户申请调整转账限额。', reference: { accountNumber: '6222000077778888', customerName: '黄磊', currentDailyLimit: '50000', newDailyLimit: '100000', newSingleLimit: '50000' }, fields: [{ name: '账号', type: 'text', value: '6222000077778888' }, { name: '客户姓名', type: 'text', value: '黄磊' }, { name: '新日限额', type: 'text', value: '100000' }, { name: '新单笔限额', type: 'text', value: '50000' }] },
    { id: 'B075', businessCode: '40015', businessName: '电子银行签约', category: '客户维护业务', difficulty: '中级', description: '客户签约网上银行和手机银行。', reference: { accountNumber: '6222000088889999', customerName: '孙丽', services: '网上银行,手机银行', securityTool: 'U盾' }, fields: [{ name: '账号', type: 'text', value: '6222000088889999' }, { name: '客户姓名', type: 'text', value: '孙丽' }, { name: '签约服务', type: 'select', value: '网上银行', options: ['网上银行', '手机银行', '电话银行'] }, { name: '安全工具', type: 'select', value: 'U盾', options: ['U盾', '短信验证', '密码器'] }] },
    { id: 'B076', businessCode: '40016', businessName: '电子银行解约', category: '客户维护业务', difficulty: '中级', description: '客户解除电子银行签约。', reference: { accountNumber: '6222000088889999', customerName: '孙丽', services: '网上银行', reason: '不再使用' }, fields: [{ name: '账号', type: 'text', value: '6222000088889999' }, { name: '客户姓名', type: 'text', value: '孙丽' }, { name: '解约服务', type: 'select', value: '网上银行', options: ['网上银行', '手机银行', '电话银行'] }] },
    { id: 'B077', businessCode: '40017', businessName: '账户升降级', category: '客户维护业务', difficulty: '中级', description: '客户申请账户类型变更。', reference: { accountNumber: '6222000010102020', customerName: '郑浩', currentType: '二类户', newType: '一类户', reason: '需要更多功能' }, fields: [{ name: '账号', type: 'text', value: '6222000010102020' }, { name: '客户姓名', type: 'text', value: '郑浩' }, { name: '变更类型', type: 'select', value: '二类户升一类户', options: ['一类户降二类户', '二类户升一类户', '三类户升二类户'] }] },
    { id: 'B078', businessCode: '40018', businessName: '继承过户', category: '特殊业务', difficulty: '高级', description: '办理已故客户存款继承。', reference: { deceasedAccount: '6222000020203030', deceasedName: '吴磊', heirName: '吴明', heirIdNumber: '110101199605123456', amount: '150000', deathCertificate: 'DC20260801001' }, fields: [{ name: '被继承人账号', type: 'text', value: '6222000020203030' }, { name: '继承人姓名', type: 'text', value: '吴明' }, { name: '继承人身份证', type: 'text', value: '110101199605123456' }, { name: '金额', type: 'text', value: '150000' }] },
    { id: 'B079', businessCode: '40019', businessName: '反洗钱可疑交易报告', category: '特殊业务', difficulty: '高级', description: '发现可疑交易需报告。', reference: { accountNumber: '6222000040405050', customerName: '马超', transactionAmount: '499000', transactionCount: '5', suspiciousType: '频繁大额转账' }, fields: [{ name: '账号', type: 'text', value: '6222000040405050' }, { name: '客户姓名', type: 'text', value: '马超' }, { name: '交易金额', type: 'text', value: '499000' }, { name: '可疑类型', type: 'select', value: '频繁大额转账', options: ['频繁大额转账', '拆分交易', '异常时间交易', '与身份不符交易'] }] },
    { id: 'B080', businessCode: '40020', businessName: '客户信息新建', category: '客户维护业务', difficulty: '初级', description: '为新客户建立基本信息档案。', reference: { customerName: '张三', idType: '居民身份证', idNumber: '110101200001011234', phone: '13600136000', address: '北京市东城区长安街1号' }, fields: [{ name: '客户姓名', type: 'text', value: '张三' }, { name: '证件类型', type: 'select', value: '居民身份证', options: ['居民身份证', '护照', '军官证'] }, { name: '证件号码', type: 'text', value: '110101200001011234' }, { name: '手机号', type: 'text', value: '13600136000' }, { name: '地址', type: 'text', value: '北京市东城区长安街1号' }] },

    // 凭证类业务 (50001-50025) 以长数字串输入为主：卡号、凭证号、汇票号、流水号
    { id: 'B081', businessCode: '50001', businessName: '个人转账凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理个人转账后生成转账凭证，柜员核对并录入凭证要素。', reference: { cardNumber: '6222020200112233445', voucherNo: '2026080100000123', amount: '3500' }, fields: [{ name: '转出卡号', type: 'text', value: '6222020200112233445' }, { name: '凭证号', type: 'text', value: '2026080100000123' }, { name: '金额', type: 'text', value: '3500' }] },
    { id: 'B082', businessCode: '50002', businessName: '现金存款凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理现金存款后生成存款凭证，录入账号与凭证信息。', reference: { accountNumber: '6222020200334455667', voucherNo: '2026080100000456', amount: '5000' }, fields: [{ name: '账号', type: 'text', value: '6222020200334455667' }, { name: '凭证号', type: 'text', value: '2026080100000456' }, { name: '金额', type: 'text', value: '5000' }] },
    { id: 'B083', businessCode: '50003', businessName: '现金取款凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理现金取款后生成取款凭证，录入卡号与凭证信息。', reference: { cardNumber: '6222020200556677889', voucherNo: '2026080100000789', amount: '2000' }, fields: [{ name: '卡号', type: 'text', value: '6222020200556677889' }, { name: '凭证号', type: 'text', value: '2026080100000789' }, { name: '金额', type: 'text', value: '2000' }] },
    { id: 'B084', businessCode: '50004', businessName: '转账汇款回单', category: '凭证类业务', difficulty: '中级', description: '客户转账完成后打印汇款回单，柜员核对回单要素。', reference: { transactionId: '2026080100001234', payeeAccount: '6222020200778899001', amount: '12000', fee: '12' }, fields: [{ name: '交易流水号', type: 'text', value: '2026080100001234' }, { name: '收款账号', type: 'text', value: '6222020200778899001' }, { name: '金额', type: 'text', value: '12000' }] },
    { id: 'B085', businessCode: '50005', businessName: '跨行汇款回单', category: '凭证类业务', difficulty: '中级', description: '客户办理跨行汇款后打印回单，录入流水与收款信息。', reference: { transactionId: '2026080100002345', toAccount: '6217001212123434343', amount: '25000' }, fields: [{ name: '交易流水号', type: 'text', value: '2026080100002345' }, { name: '转入账号', type: 'text', value: '6217001212123434343' }, { name: '金额', type: 'text', value: '25000' }] },
    { id: 'B086', businessCode: '50006', businessName: '个人定期存单', category: '凭证类业务', difficulty: '中级', description: '客户办理定期存款开户，柜员打印定期存单并核对要素。', reference: { depositAccount: '2026010100005678', accountNumber: '6222020200990011223', amount: '100000', term: '一年' }, fields: [{ name: '存单账号', type: 'text', value: '2026010100005678' }, { name: '存款账号', type: 'text', value: '6222020200990011223' }, { name: '金额', type: 'text', value: '100000' }] },
    { id: 'B087', businessCode: '50007', businessName: '大额存单', category: '凭证类业务', difficulty: '高级', description: '客户购买大额存单，柜员录入存单账号与金额。', reference: { depositAccount: '2026010100006789', amount: '500000', term: '三年', rate: '2.15%' }, fields: [{ name: '存单账号', type: 'text', value: '2026010100006789' }, { name: '金额', type: 'text', value: '500000' }] },
    { id: 'B088', businessCode: '50008', businessName: '银行承兑汇票', category: '凭证类业务', difficulty: '高级', description: '企业持银行承兑汇票到柜面，柜员录入汇票要素。', reference: { billNumber: '2026080100000123', acceptorAccount: '0200001234567890123', amount: '300000', expiryDate: '20270201' }, fields: [{ name: '汇票号码', type: 'text', value: '2026080100000123' }, { name: '承兑人账号', type: 'text', value: '0200001234567890123' }, { name: '金额', type: 'text', value: '300000' }] },
    { id: 'B089', businessCode: '50009', businessName: '商业承兑汇票', category: '凭证类业务', difficulty: '高级', description: '企业持商业承兑汇票到柜面，录入汇票号码与收款信息。', reference: { billNumber: '2026080100000345', payeeAccount: '0200009876543210987', amount: '180000' }, fields: [{ name: '汇票号码', type: 'text', value: '2026080100000345' }, { name: '收款账号', type: 'text', value: '0200009876543210987' }, { name: '金额', type: 'text', value: '180000' }] },
    { id: 'B090', businessCode: '50010', businessName: '转账支票', category: '凭证类业务', difficulty: '中级', description: '客户持转账支票办理业务，柜员录入支票要素。', reference: { checkNumber: '2026080100000567', payerAccount: '6222020200112233445', amount: '80000' }, fields: [{ name: '支票号码', type: 'text', value: '2026080100000567' }, { name: '付款账号', type: 'text', value: '6222020200112233445' }, { name: '金额', type: 'text', value: '80000' }] },
    { id: 'B091', businessCode: '50011', businessName: '现金支票', category: '凭证类业务', difficulty: '中级', description: '客户持现金支票取现，柜员录入支票号码与收款账号。', reference: { checkNumber: '2026080100000789', payeeAccount: '6222020200334455667', amount: '50000' }, fields: [{ name: '支票号码', type: 'text', value: '2026080100000789' }, { name: '收款账号', type: 'text', value: '6222020200334455667' }, { name: '金额', type: 'text', value: '50000' }] },
    { id: 'B092', businessCode: '50012', businessName: '银行本票', category: '凭证类业务', difficulty: '高级', description: '客户持银行本票办理兑付，柜员录入本票要素。', reference: { draftNumber: '2026080100000910', payeeAccount: '6222020200556677889', amount: '200000' }, fields: [{ name: '本票号码', type: 'text', value: '2026080100000910' }, { name: '收款账号', type: 'text', value: '6222020200556677889' }, { name: '金额', type: 'text', value: '200000' }] },
    { id: 'B093', businessCode: '50013', businessName: '信用卡账单回单', category: '凭证类业务', difficulty: '中级', description: '客户信用卡还款后打印回单，柜员核对还款要素。', reference: { cardNumber: '6225880211223344556', billMonth: '202607', totalAmount: '12580', transactionId: '2026073100001234' }, fields: [{ name: '信用卡号', type: 'text', value: '6225880211223344556' }, { name: '账单月份', type: 'text', value: '202607' }, { name: '账单金额', type: 'text', value: '12580' }, { name: '还款流水号', type: 'text', value: '2026073100001234' }] },
    { id: 'B094', businessCode: '50014', businessName: '借记卡开卡凭证', category: '凭证类业务', difficulty: '初级', description: '客户新开借记卡，柜员录入新卡号与客户证件信息。', reference: { cardNumber: '6222020200889900112', idNumber: '110101199003071234' }, fields: [{ name: '新卡号', type: 'text', value: '6222020200889900112' }, { name: '身份证号', type: 'text', value: '110101199003071234' }] },
    { id: 'B095', businessCode: '50015', businessName: '银行卡挂失凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理银行卡挂失，柜员录入卡号与挂失凭证号。', reference: { cardNumber: '6222020200778899001', voucherNo: '2026080100001112' }, fields: [{ name: '卡号', type: 'text', value: '6222020200778899001' }, { name: '凭证号', type: 'text', value: '2026080100001112' }] },
    { id: 'B096', businessCode: '50016', businessName: '电子回单', category: '凭证类业务', difficulty: '中级', description: '客户申请打印电子回单，柜员录入回单编号与流水号。', reference: { receiptNumber: '2026080100001314', transactionId: '2026080100001516', amount: '6800' }, fields: [{ name: '回单编号', type: 'text', value: '2026080100001314' }, { name: '交易流水号', type: 'text', value: '2026080100001516' }, { name: '金额', type: 'text', value: '6800' }] },
    { id: 'B097', businessCode: '50017', businessName: '批量转账凭证', category: '凭证类业务', difficulty: '高级', description: '企业办理批量转账生成凭证，柜员录入批次与金额信息。', reference: { batchId: '2026080100001718', fromAccount: '0200001234567890123', totalCount: '50', totalAmount: '250000' }, fields: [{ name: '批次号', type: 'text', value: '2026080100001718' }, { name: '转出账号', type: 'text', value: '0200001234567890123' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '250000' }] },
    { id: 'B098', businessCode: '50018', businessName: '工资代发回单', category: '凭证类业务', difficulty: '高级', description: '企业工资代发完成后打印回单，柜员核对发放信息。', reference: { batchId: '2026080100001920', companyAccount: '0200001234567890123', totalCount: '35', totalAmount: '175000' }, fields: [{ name: '批次号', type: 'text', value: '2026080100001920' }, { name: '企业账号', type: 'text', value: '0200001234567890123' }, { name: '发放人数', type: 'text', value: '35' }, { name: '发放总额', type: 'text', value: '175000' }] },
    { id: 'B099', businessCode: '50019', businessName: '外汇汇款回单', category: '凭证类业务', difficulty: '高级', description: '客户办理跨境汇款后打印回单，柜员录入汇款要素。', reference: { transactionId: '2026080100002122', swiftCode: 'BOFAUS3N', usdAmount: '10000' }, fields: [{ name: '汇款流水号', type: 'text', value: '2026080100002122' }, { name: 'SWIFT代码', type: 'text', value: 'BOFAUS3N' }, { name: '美元金额', type: 'text', value: '10000' }] },
    { id: 'B100', businessCode: '50020', businessName: '贷款放款凭证', category: '凭证类业务', difficulty: '高级', description: '个人贷款审批通过后放款，柜员录入放款凭证要素。', reference: { loanAccount: '2026010100002324', accountNumber: '6222020200334455667', amount: '200000', term: '36个月' }, fields: [{ name: '贷款账号', type: 'text', value: '2026010100002324' }, { name: '收款账号', type: 'text', value: '6222020200334455667' }, { name: '贷款金额', type: 'text', value: '200000' }] },
    { id: 'B101', businessCode: '50021', businessName: '贷款还款回单', category: '凭证类业务', difficulty: '中级', description: '客户提前还款后打印回单，柜员录入还款信息。', reference: { transactionId: '2026080100002526', loanAccount: '2026010100002728', repayAmount: '100000' }, fields: [{ name: '还款流水号', type: 'text', value: '2026080100002526' }, { name: '贷款账号', type: 'text', value: '2026010100002728' }, { name: '还款金额', type: 'text', value: '100000' }] },
    { id: 'B102', businessCode: '50022', businessName: '社保缴费回单', category: '凭证类业务', difficulty: '中级', description: '个人缴纳社保后打印回单，柜员录入缴费信息。', reference: { transactionId: '2026080100002829', socialSecurityNo: '110101199003071234', amount: '1500' }, fields: [{ name: '缴费流水号', type: 'text', value: '2026080100002829' }, { name: '社保号', type: 'text', value: '110101199003071234' }, { name: '缴费金额', type: 'text', value: '1500' }] },
    { id: 'B103', businessCode: '50023', businessName: '税款缴纳回单', category: '凭证类业务', difficulty: '高级', description: '企业缴纳税款后打印回单，柜员录入缴税信息。', reference: { transactionId: '2026080100003031', companyAccount: '0200001234567890123', taxPeriod: '202607', amount: '35000' }, fields: [{ name: '缴税流水号', type: 'text', value: '2026080100003031' }, { name: '缴税账号', type: 'text', value: '0200001234567890123' }, { name: '税期', type: 'text', value: '202607' }, { name: '金额', type: 'text', value: '35000' }] },
    { id: 'B104', businessCode: '50024', businessName: '凭证补打', category: '凭证类业务', difficulty: '中级', description: '客户申请补打交易凭证，柜员录入原凭证号与流水号。', reference: { voucherNo: '2026080100003233', transactionId: '2026080100003435', amount: '3000' }, fields: [{ name: '原凭证号', type: 'text', value: '2026080100003233' }, { name: '交易流水号', type: 'text', value: '2026080100003435' }, { name: '金额', type: 'text', value: '3000' }] },
    { id: 'B105', businessCode: '50025', businessName: '存单挂失凭证', category: '凭证类业务', difficulty: '高级', description: '客户定期存单遗失办理挂失，柜员录入存单与凭证信息。', reference: { depositAccount: '2026010100003637', cardNumber: '6222020200556677889', voucherNo: '2026080100003839' }, fields: [{ name: '存单账号', type: 'text', value: '2026010100003637' }, { name: '卡号', type: 'text', value: '6222020200556677889' }, { name: '凭证号', type: 'text', value: '2026080100003839' }] },
    { id: 'B106', businessCode: '60001', businessName: '大额协定存款', category: '高级业务', difficulty: '高级', description: '企业办理协定存款，柜员录入企业账号与存款金额。', reference: { companyAccount: '0200930538499735419', amount: '837794' }, fields: [{ name: '企业账号', type: 'text', value: '0200930538499735419' }, { name: '金额', type: 'text', value: '837794' }] },
    { id: 'B107', businessCode: '60002', businessName: '大额协定存款', category: '高级业务', difficulty: '高级', description: '企业办理协定存款，柜员录入企业账号与存款金额。', reference: { companyAccount: '0200313875615940739', amount: '765661' }, fields: [{ name: '企业账号', type: 'text', value: '0200313875615940739' }, { name: '金额', type: 'text', value: '765661' }] },
    { id: 'B108', businessCode: '60003', businessName: '单位通知存款', category: '高级业务', difficulty: '高级', description: '单位办理七天通知存款，柜员录入账号与凭证要素。', reference: { accountNumber: '0200221703395477555', voucherNo: '2026080182000096', amount: '57766' }, fields: [{ name: '单位账号', type: 'text', value: '0200221703395477555' }, { name: '凭证号', type: 'text', value: '2026080182000096' }, { name: '金额', type: 'text', value: '57766' }] },
    { id: 'B109', businessCode: '60004', businessName: '单位通知存款', category: '高级业务', difficulty: '高级', description: '单位办理七天通知存款，柜员录入账号与凭证要素。', reference: { accountNumber: '0200789704776109216', voucherNo: '2026080145877907', amount: '201726' }, fields: [{ name: '单位账号', type: 'text', value: '0200789704776109216' }, { name: '凭证号', type: 'text', value: '2026080145877907' }, { name: '金额', type: 'text', value: '201726' }] },
    { id: 'B110', businessCode: '60005', businessName: '大额存单转让', category: '高级业务', difficulty: '高级', description: '客户将大额存单转让给他人，柜员录入存单与受让信息。', reference: { depositAccount: '0705376134579745', assigneeAccount: '6222818869000577672', amount: '5085638' }, fields: [{ name: '存单账号', type: 'text', value: '0705376134579745' }, { name: '受让账号', type: 'text', value: '6222818869000577672' }, { name: '金额', type: 'text', value: '5085638' }] },
    { id: 'B111', businessCode: '60006', businessName: '大额存单转让', category: '高级业务', difficulty: '高级', description: '客户将大额存单转让给他人，柜员录入存单与受让信息。', reference: { depositAccount: '3596479804606920', assigneeAccount: '6222646063498796966', amount: '7408814' }, fields: [{ name: '存单账号', type: 'text', value: '3596479804606920' }, { name: '受让账号', type: 'text', value: '6222646063498796966' }, { name: '金额', type: 'text', value: '7408814' }] },
    { id: 'B112', businessCode: '60007', businessName: '银行承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持银承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026080139575377', discounterAccount: '0200524192078658727', amount: '5998121' }, fields: [{ name: '汇票号码', type: 'text', value: '2026080139575377' }, { name: '贴现账号', type: 'text', value: '0200524192078658727' }, { name: '金额', type: 'text', value: '5998121' }] },
    { id: 'B113', businessCode: '60008', businessName: '银行承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持银承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026080153258287', discounterAccount: '0200960535097415598', amount: '1109908' }, fields: [{ name: '汇票号码', type: 'text', value: '2026080153258287' }, { name: '贴现账号', type: 'text', value: '0200960535097415598' }, { name: '金额', type: 'text', value: '1109908' }] },
    { id: 'B114', businessCode: '60009', businessName: '商业承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持商承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026080149600415', discounterAccount: '0200483701241331466', amount: '3431794' }, fields: [{ name: '汇票号码', type: 'text', value: '2026080149600415' }, { name: '贴现账号', type: 'text', value: '0200483701241331466' }, { name: '金额', type: 'text', value: '3431794' }] },
    { id: 'B115', businessCode: '60010', businessName: '商业承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持商承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026080110982510', discounterAccount: '0200150658144063277', amount: '2027860' }, fields: [{ name: '汇票号码', type: 'text', value: '2026080110982510' }, { name: '贴现账号', type: 'text', value: '0200150658144063277' }, { name: '金额', type: 'text', value: '2027860' }] },
    { id: 'B116', businessCode: '60011', businessName: '票据转贴现', category: '高级业务', difficulty: '高级', description: '银行之间办理票据转贴现，柜员录入票据信息。', reference: { billNumber: '2026080194012821', fromAccount: '0200844708856680511', amount: '4309334' }, fields: [{ name: '票据号码', type: 'text', value: '2026080194012821' }, { name: '转出账号', type: 'text', value: '0200844708856680511' }, { name: '金额', type: 'text', value: '4309334' }] },
    { id: 'B117', businessCode: '60012', businessName: '票据转贴现', category: '高级业务', difficulty: '高级', description: '银行之间办理票据转贴现，柜员录入票据信息。', reference: { billNumber: '2026080180516044', fromAccount: '0200433126511271012', amount: '9976749' }, fields: [{ name: '票据号码', type: 'text', value: '2026080180516044' }, { name: '转出账号', type: 'text', value: '0200433126511271012' }, { name: '金额', type: 'text', value: '9976749' }] },
    { id: 'B118', businessCode: '60013', businessName: '票据质押', category: '高级业务', difficulty: '高级', description: '企业以票据质押融资，柜员录入质押要素。', reference: { billNumber: '2026080180886919', pledgeAccount: '0200682519452341417', amount: '3786283' }, fields: [{ name: '票据号码', type: 'text', value: '2026080180886919' }, { name: '质押账号', type: 'text', value: '0200682519452341417' }, { name: '金额', type: 'text', value: '3786283' }] },
    { id: 'B119', businessCode: '60014', businessName: '票据质押', category: '高级业务', difficulty: '高级', description: '企业以票据质押融资，柜员录入质押要素。', reference: { billNumber: '2026080144947862', pledgeAccount: '0200194451001194223', amount: '9275949' }, fields: [{ name: '票据号码', type: 'text', value: '2026080144947862' }, { name: '质押账号', type: 'text', value: '0200194451001194223' }, { name: '金额', type: 'text', value: '9275949' }] },
    { id: 'B120', businessCode: '60015', businessName: '出口信用证', category: '高级业务', difficulty: '高级', description: '企业出口收汇凭信用证结算，柜员录入信用证要素。', reference: { letterCreditNo: '2026080179400608', beneficiaryAccount: '0200182737998807729', amount: '4370320' }, fields: [{ name: '信用证号', type: 'text', value: '2026080179400608' }, { name: '受益人账号', type: 'text', value: '0200182737998807729' }, { name: '金额', type: 'text', value: '4370320' }] },
    { id: 'B121', businessCode: '60016', businessName: '出口信用证', category: '高级业务', difficulty: '高级', description: '企业出口收汇凭信用证结算，柜员录入信用证要素。', reference: { letterCreditNo: '2026080103102052', beneficiaryAccount: '0200990778180449225', amount: '9246103' }, fields: [{ name: '信用证号', type: 'text', value: '2026080103102052' }, { name: '受益人账号', type: 'text', value: '0200990778180449225' }, { name: '金额', type: 'text', value: '9246103' }] },
    { id: 'B122', businessCode: '60017', businessName: '进口信用证', category: '高级业务', difficulty: '高级', description: '企业进口开立信用证，柜员录入开证要素。', reference: { letterCreditNo: '2026080124455466', issuingAccount: '0200617356337946087', amount: '3723110' }, fields: [{ name: '信用证号', type: 'text', value: '2026080124455466' }, { name: '开证账号', type: 'text', value: '0200617356337946087' }, { name: '金额', type: 'text', value: '3723110' }] },
    { id: 'B123', businessCode: '60018', businessName: '进口信用证', category: '高级业务', difficulty: '高级', description: '企业进口开立信用证，柜员录入开证要素。', reference: { letterCreditNo: '2026080165273165', issuingAccount: '0200207617912096157', amount: '1041241' }, fields: [{ name: '信用证号', type: 'text', value: '2026080165273165' }, { name: '开证账号', type: 'text', value: '0200207617912096157' }, { name: '金额', type: 'text', value: '1041241' }] },
    { id: 'B124', businessCode: '60019', businessName: '跟单托收', category: '高级业务', difficulty: '高级', description: '企业办理出口跟单托收，柜员录入托收要素。', reference: { collectionNo: '2026080176202414', payeeAccount: '0200535184985702042', amount: '358599' }, fields: [{ name: '托收号', type: 'text', value: '2026080176202414' }, { name: '收款账号', type: 'text', value: '0200535184985702042' }, { name: '金额', type: 'text', value: '358599' }] },
    { id: 'B125', businessCode: '60020', businessName: '跟单托收', category: '高级业务', difficulty: '高级', description: '企业办理出口跟单托收，柜员录入托收要素。', reference: { collectionNo: '2026080157617415', payeeAccount: '0200144422148414725', amount: '4020408' }, fields: [{ name: '托收号', type: 'text', value: '2026080157617415' }, { name: '收款账号', type: 'text', value: '0200144422148414725' }, { name: '金额', type: 'text', value: '4020408' }] },
    { id: 'B126', businessCode: '60021', businessName: '光票托收', category: '高级业务', difficulty: '高级', description: '客户办理光票托收业务，柜员录入托收信息。', reference: { collectionNo: '2026080135884480', payeeAccount: '6222122652998952909', amount: '894238' }, fields: [{ name: '托收号', type: 'text', value: '2026080135884480' }, { name: '收款账号', type: 'text', value: '6222122652998952909' }, { name: '金额', type: 'text', value: '894238' }] },
    { id: 'B127', businessCode: '60022', businessName: '光票托收', category: '高级业务', difficulty: '高级', description: '客户办理光票托收业务，柜员录入托收信息。', reference: { collectionNo: '2026080167484255', payeeAccount: '6222682148965543608', amount: '219030' }, fields: [{ name: '托收号', type: 'text', value: '2026080167484255' }, { name: '收款账号', type: 'text', value: '6222682148965543608' }, { name: '金额', type: 'text', value: '219030' }] },
    { id: 'B128', businessCode: '60023', businessName: '银行保函', category: '高级业务', difficulty: '高级', description: '企业申请银行保函，柜员录入保函要素。', reference: { guaranteeNo: '2026080135697910', applicantAccount: '0200213340591680727', amount: '3154869' }, fields: [{ name: '保函编号', type: 'text', value: '2026080135697910' }, { name: '申请人账号', type: 'text', value: '0200213340591680727' }, { name: '金额', type: 'text', value: '3154869' }] },
    { id: 'B129', businessCode: '60024', businessName: '银行保函', category: '高级业务', difficulty: '高级', description: '企业申请银行保函，柜员录入保函要素。', reference: { guaranteeNo: '2026080149377584', applicantAccount: '0200401889049270610', amount: '498272' }, fields: [{ name: '保函编号', type: 'text', value: '2026080149377584' }, { name: '申请人账号', type: 'text', value: '0200401889049270610' }, { name: '金额', type: 'text', value: '498272' }] },
    { id: 'B130', businessCode: '60025', businessName: '履约保函', category: '高级业务', difficulty: '高级', description: '企业申请履约保函，柜员录入保函要素。', reference: { guaranteeNo: '2026080183053314', applicantAccount: '0200553520340535321', amount: '1974885' }, fields: [{ name: '保函编号', type: 'text', value: '2026080183053314' }, { name: '申请人账号', type: 'text', value: '0200553520340535321' }, { name: '金额', type: 'text', value: '1974885' }] },
    { id: 'B131', businessCode: '60026', businessName: '履约保函', category: '高级业务', difficulty: '高级', description: '企业申请履约保函，柜员录入保函要素。', reference: { guaranteeNo: '2026080128604602', applicantAccount: '0200052270997136166', amount: '3601737' }, fields: [{ name: '保函编号', type: 'text', value: '2026080128604602' }, { name: '申请人账号', type: 'text', value: '0200052270997136166' }, { name: '金额', type: 'text', value: '3601737' }] },
    { id: 'B132', businessCode: '60027', businessName: '结汇', category: '高级业务', difficulty: '高级', description: '客户将外汇结汇为人民币，柜员录入结汇要素。', reference: { settleNo: '2026080122253445', accountNumber: '6222982309213711707', usdAmount: '527787', cnyAmount: '206129' }, fields: [{ name: '结汇流水号', type: 'text', value: '2026080122253445' }, { name: '账号', type: 'text', value: '6222982309213711707' }, { name: '美元金额', type: 'text', value: '527787' }, { name: '人民币金额', type: 'text', value: '206129' }] },
    { id: 'B133', businessCode: '60028', businessName: '结汇', category: '高级业务', difficulty: '高级', description: '客户将外汇结汇为人民币，柜员录入结汇要素。', reference: { settleNo: '2026080119579480', accountNumber: '6222970249907784203', usdAmount: '131759', cnyAmount: '848238' }, fields: [{ name: '结汇流水号', type: 'text', value: '2026080119579480' }, { name: '账号', type: 'text', value: '6222970249907784203' }, { name: '美元金额', type: 'text', value: '131759' }, { name: '人民币金额', type: 'text', value: '848238' }] },
    { id: 'B134', businessCode: '60029', businessName: '售汇', category: '高级业务', difficulty: '高级', description: '客户购汇用于境外支付，柜员录入售汇要素。', reference: { sellNo: '2026080191023859', accountNumber: '6222519368119054432', usdAmount: '729851', cnyAmount: '206234' }, fields: [{ name: '售汇流水号', type: 'text', value: '2026080191023859' }, { name: '账号', type: 'text', value: '6222519368119054432' }, { name: '美元金额', type: 'text', value: '729851' }, { name: '人民币金额', type: 'text', value: '206234' }] },
    { id: 'B135', businessCode: '60030', businessName: '售汇', category: '高级业务', difficulty: '高级', description: '客户购汇用于境外支付，柜员录入售汇要素。', reference: { sellNo: '2026080189288657', accountNumber: '6222115101876442531', usdAmount: '791109', cnyAmount: '965551' }, fields: [{ name: '售汇流水号', type: 'text', value: '2026080189288657' }, { name: '账号', type: 'text', value: '6222115101876442531' }, { name: '美元金额', type: 'text', value: '791109' }, { name: '人民币金额', type: 'text', value: '965551' }] },
    { id: 'B136', businessCode: '60031', businessName: '出口收汇', category: '高级业务', difficulty: '高级', description: '企业出口货款到账办理入账，柜员录入收汇要素。', reference: { remitNo: '2026080145152777', receivingAccount: '0200410819627639447', amount: '7700876' }, fields: [{ name: '收汇流水号', type: 'text', value: '2026080145152777' }, { name: '收汇账号', type: 'text', value: '0200410819627639447' }, { name: '金额', type: 'text', value: '7700876' }] },
    { id: 'B137', businessCode: '60032', businessName: '出口收汇', category: '高级业务', difficulty: '高级', description: '企业出口货款到账办理入账，柜员录入收汇要素。', reference: { remitNo: '2026080103240962', receivingAccount: '0200986009810528734', amount: '1725594' }, fields: [{ name: '收汇流水号', type: 'text', value: '2026080103240962' }, { name: '收汇账号', type: 'text', value: '0200986009810528734' }, { name: '金额', type: 'text', value: '1725594' }] },
    { id: 'B138', businessCode: '60033', businessName: '进口付汇', category: '高级业务', difficulty: '高级', description: '企业进口对外付汇，柜员录入付汇要素。', reference: { remitNo: '2026080136838272', payingAccount: '0200581709756998197', amount: '1083748' }, fields: [{ name: '付汇流水号', type: 'text', value: '2026080136838272' }, { name: '付汇账号', type: 'text', value: '0200581709756998197' }, { name: '金额', type: 'text', value: '1083748' }] },
    { id: 'B139', businessCode: '60034', businessName: '进口付汇', category: '高级业务', difficulty: '高级', description: '企业进口对外付汇，柜员录入付汇要素。', reference: { remitNo: '2026080136505108', payingAccount: '0200019789493134995', amount: '4068815' }, fields: [{ name: '付汇流水号', type: 'text', value: '2026080136505108' }, { name: '付汇账号', type: 'text', value: '0200019789493134995' }, { name: '金额', type: 'text', value: '4068815' }] },
    { id: 'B140', businessCode: '60035', businessName: '跨境人民币结算', category: '高级业务', difficulty: '高级', description: '企业办理跨境人民币结算，柜员录入结算要素。', reference: { settleNo: '2026080179666537', settlementAccount: '0200311992492049169', amount: '260163' }, fields: [{ name: '结算流水号', type: 'text', value: '2026080179666537' }, { name: '结算账号', type: 'text', value: '0200311992492049169' }, { name: '金额', type: 'text', value: '260163' }] },
    { id: 'B141', businessCode: '60036', businessName: '跨境人民币结算', category: '高级业务', difficulty: '高级', description: '企业办理跨境人民币结算，柜员录入结算要素。', reference: { settleNo: '2026080131810047', settlementAccount: '0200055231194048837', amount: '1312487' }, fields: [{ name: '结算流水号', type: 'text', value: '2026080131810047' }, { name: '结算账号', type: 'text', value: '0200055231194048837' }, { name: '金额', type: 'text', value: '1312487' }] },
    { id: 'B142', businessCode: '60037', businessName: '远期结售汇', category: '高级业务', difficulty: '高级', description: '企业与银行签订远期结售汇合约，柜员录入合约要素。', reference: { swapNo: '2026080148084635', accountNumber: '0200797342081447865', amount: '7407935' }, fields: [{ name: '远期编号', type: 'text', value: '2026080148084635' }, { name: '账号', type: 'text', value: '0200797342081447865' }, { name: '金额', type: 'text', value: '7407935' }] },
    { id: 'B143', businessCode: '60038', businessName: '远期结售汇', category: '高级业务', difficulty: '高级', description: '企业与银行签订远期结售汇合约，柜员录入合约要素。', reference: { swapNo: '2026080115537615', accountNumber: '0200682668086315313', amount: '5675374' }, fields: [{ name: '远期编号', type: 'text', value: '2026080115537615' }, { name: '账号', type: 'text', value: '0200682668086315313' }, { name: '金额', type: 'text', value: '5675374' }] },
    { id: 'B144', businessCode: '60039', businessName: '外汇期权', category: '高级业务', difficulty: '高级', description: '企业买入外汇期权，柜员录入期权要素。', reference: { optionNo: '2026080138997820', accountNumber: '0200921561119992685', amount: '3090767' }, fields: [{ name: '期权编号', type: 'text', value: '2026080138997820' }, { name: '账号', type: 'text', value: '0200921561119992685' }, { name: '金额', type: 'text', value: '3090767' }] },
    { id: 'B145', businessCode: '60040', businessName: '外汇期权', category: '高级业务', difficulty: '高级', description: '企业买入外汇期权，柜员录入期权要素。', reference: { optionNo: '2026080132506945', accountNumber: '0200358268407982195', amount: '2505448' }, fields: [{ name: '期权编号', type: 'text', value: '2026080132506945' }, { name: '账号', type: 'text', value: '0200358268407982195' }, { name: '金额', type: 'text', value: '2505448' }] },
    { id: 'B146', businessCode: '60041', businessName: '批量代发工资', category: '高级业务', difficulty: '高级', description: '企业批量代发工资，柜员录入批次与金额信息。', reference: { batchId: '2026080127652668', companyAccount: '0200519124625511162', totalCount: '34', totalAmount: '8721939' }, fields: [{ name: '批次号', type: 'text', value: '2026080127652668' }, { name: '企业账号', type: 'text', value: '0200519124625511162' }, { name: '总笔数', type: 'text', value: '34' }, { name: '总金额', type: 'text', value: '8721939' }] },
    { id: 'B147', businessCode: '60042', businessName: '批量代发工资', category: '高级业务', difficulty: '高级', description: '企业批量代发工资，柜员录入批次与金额信息。', reference: { batchId: '2026080112158251', companyAccount: '0200796153652437822', totalCount: '50', totalAmount: '2871946' }, fields: [{ name: '批次号', type: 'text', value: '2026080112158251' }, { name: '企业账号', type: 'text', value: '0200796153652437822' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '2871946' }] },
    { id: 'B148', businessCode: '60043', businessName: '批量代扣', category: '高级业务', difficulty: '高级', description: '企业委托银行批量代扣，柜员录入批次信息。', reference: { batchId: '2026080139425026', companyAccount: '0200615339330524413', totalCount: '11', totalAmount: '8623242' }, fields: [{ name: '批次号', type: 'text', value: '2026080139425026' }, { name: '企业账号', type: 'text', value: '0200615339330524413' }, { name: '总笔数', type: 'text', value: '11' }, { name: '总金额', type: 'text', value: '8623242' }] },
    { id: 'B149', businessCode: '60044', businessName: '批量代扣', category: '高级业务', difficulty: '高级', description: '企业委托银行批量代扣，柜员录入批次信息。', reference: { batchId: '2026080156792709', companyAccount: '0200279494201312086', totalCount: '12', totalAmount: '9028765' }, fields: [{ name: '批次号', type: 'text', value: '2026080156792709' }, { name: '企业账号', type: 'text', value: '0200279494201312086' }, { name: '总笔数', type: 'text', value: '12' }, { name: '总金额', type: 'text', value: '9028765' }] },
    { id: 'B150', businessCode: '60045', businessName: '银企直连转账', category: '高级业务', difficulty: '高级', description: '企业通过银企直连发起大额转账，柜员核对划款要素。', reference: { transferNo: '2026080190695581', transferAccount: '0200018636429988962', amount: '723329' }, fields: [{ name: '划款流水号', type: 'text', value: '2026080190695581' }, { name: '划款账号', type: 'text', value: '0200018636429988962' }, { name: '金额', type: 'text', value: '723329' }] },
    { id: 'B151', businessCode: '60046', businessName: '银企直连转账', category: '高级业务', difficulty: '高级', description: '企业通过银企直连发起大额转账，柜员核对划款要素。', reference: { transferNo: '2026080197062407', transferAccount: '0200383549114253451', amount: '3685909' }, fields: [{ name: '划款流水号', type: 'text', value: '2026080197062407' }, { name: '划款账号', type: 'text', value: '0200383549114253451' }, { name: '金额', type: 'text', value: '3685909' }] },
    { id: 'B152', businessCode: '60047', businessName: '大额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过大额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026080144468244', payeeAccount: '0200329204867677137', amount: '2496054' }, fields: [{ name: '支付流水号', type: 'text', value: '2026080144468244' }, { name: '收款账号', type: 'text', value: '0200329204867677137' }, { name: '金额', type: 'text', value: '2496054' }] },
    { id: 'B153', businessCode: '60048', businessName: '大额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过大额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026080108354066', payeeAccount: '0200408582532066956', amount: '2220017' }, fields: [{ name: '支付流水号', type: 'text', value: '2026080108354066' }, { name: '收款账号', type: 'text', value: '0200408582532066956' }, { name: '金额', type: 'text', value: '2220017' }] },
    { id: 'B154', businessCode: '60049', businessName: '小额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过小额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026080130561750', payeeAccount: '0200111836150999902', amount: '395940' }, fields: [{ name: '支付流水号', type: 'text', value: '2026080130561750' }, { name: '收款账号', type: 'text', value: '0200111836150999902' }, { name: '金额', type: 'text', value: '395940' }] },
    { id: 'B155', businessCode: '60050', businessName: '小额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过小额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026080118222821', payeeAccount: '0200656256612530431', amount: '854160' }, fields: [{ name: '支付流水号', type: 'text', value: '2026080118222821' }, { name: '收款账号', type: 'text', value: '0200656256612530431' }, { name: '金额', type: 'text', value: '854160' }] },
    { id: 'B156', businessCode: '60051', businessName: '同城票据交换', category: '高级业务', difficulty: '高级', description: '企业票据通过同城交换清算，柜员录入交换要素。', reference: { exchangeNo: '2026080110690047', payeeAccount: '0200749048052931969', amount: '3527063' }, fields: [{ name: '交换流水号', type: 'text', value: '2026080110690047' }, { name: '收款账号', type: 'text', value: '0200749048052931969' }, { name: '金额', type: 'text', value: '3527063' }] },
    { id: 'B157', businessCode: '60052', businessName: '同城票据交换', category: '高级业务', difficulty: '高级', description: '企业票据通过同城交换清算，柜员录入交换要素。', reference: { exchangeNo: '2026080189980585', payeeAccount: '0200157752901360869', amount: '2613236' }, fields: [{ name: '交换流水号', type: 'text', value: '2026080189980585' }, { name: '收款账号', type: 'text', value: '0200157752901360869' }, { name: '金额', type: 'text', value: '2613236' }] },
    { id: 'B158', businessCode: '60053', businessName: '集中代收付', category: '高级业务', difficulty: '高级', description: '单位委托银行集中代收付，柜员录入批次信息。', reference: { batchId: '2026080192334485', accountNumber: '0200074154274985635', totalCount: '64', totalAmount: '8269303' }, fields: [{ name: '批次号', type: 'text', value: '2026080192334485' }, { name: '单位账号', type: 'text', value: '0200074154274985635' }, { name: '总笔数', type: 'text', value: '64' }, { name: '总金额', type: 'text', value: '8269303' }] },
    { id: 'B159', businessCode: '60054', businessName: '集中代收付', category: '高级业务', difficulty: '高级', description: '单位委托银行集中代收付，柜员录入批次信息。', reference: { batchId: '2026080107437556', accountNumber: '0200966626623988625', totalCount: '54', totalAmount: '6390375' }, fields: [{ name: '批次号', type: 'text', value: '2026080107437556' }, { name: '单位账号', type: 'text', value: '0200966626623988625' }, { name: '总笔数', type: 'text', value: '54' }, { name: '总金额', type: 'text', value: '6390375' }] },
    { id: 'B160', businessCode: '60055', businessName: '财政集中支付', category: '高级业务', difficulty: '高级', description: '财政资金集中支付，柜员录入支付凭证要素。', reference: { paymentNo: '2026080182427326', budgetAccount: '0200037326805003638', amount: '359305' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026080182427326' }, { name: '预算单位账号', type: 'text', value: '0200037326805003638' }, { name: '金额', type: 'text', value: '359305' }] },
    { id: 'B161', businessCode: '60056', businessName: '财政集中支付', category: '高级业务', difficulty: '高级', description: '财政资金集中支付，柜员录入支付凭证要素。', reference: { paymentNo: '2026080110770065', budgetAccount: '0200508681848081218', amount: '8424245' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026080110770065' }, { name: '预算单位账号', type: 'text', value: '0200508681848081218' }, { name: '金额', type: 'text', value: '8424245' }] },
    { id: 'B162', businessCode: '60057', businessName: '国库集中支付', category: '高级业务', difficulty: '高级', description: '国库资金集中支付，柜员录入支付要素。', reference: { paymentNo: '2026080185685275', budgetAccount: '0200096228937880421', amount: '8014787' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026080185685275' }, { name: '预算单位账号', type: 'text', value: '0200096228937880421' }, { name: '金额', type: 'text', value: '8014787' }] },
    { id: 'B163', businessCode: '60058', businessName: '国库集中支付', category: '高级业务', difficulty: '高级', description: '国库资金集中支付，柜员录入支付要素。', reference: { paymentNo: '2026080109279149', budgetAccount: '0200544893601373151', amount: '3694307' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026080109279149' }, { name: '预算单位账号', type: 'text', value: '0200544893601373151' }, { name: '金额', type: 'text', value: '3694307' }] },
    { id: 'B164', businessCode: '60059', businessName: '现金管理池归集', category: '高级业务', difficulty: '高级', description: '集团资金通过现金管理池归集，柜员录入归集要素。', reference: { fundPoolNo: '2026080101504142', groupAccount: '0200927324744678279', subAccount: '0200940092873266967', amount: '3422488' }, fields: [{ name: '归集流水号', type: 'text', value: '2026080101504142' }, { name: '集团账号', type: 'text', value: '0200927324744678279' }, { name: '下挂账号', type: 'text', value: '0200940092873266967' }, { name: '金额', type: 'text', value: '3422488' }] },
    { id: 'B165', businessCode: '60060', businessName: '现金管理池归集', category: '高级业务', difficulty: '高级', description: '集团资金通过现金管理池归集，柜员录入归集要素。', reference: { fundPoolNo: '2026080113309960', groupAccount: '0200568572277819731', subAccount: '0200981093189059840', amount: '5676874' }, fields: [{ name: '归集流水号', type: 'text', value: '2026080113309960' }, { name: '集团账号', type: 'text', value: '0200568572277819731' }, { name: '下挂账号', type: 'text', value: '0200981093189059840' }, { name: '金额', type: 'text', value: '5676874' }] },
    { id: 'B166', businessCode: '60061', businessName: '集团资金归集', category: '高级业务', difficulty: '高级', description: '集团下属单位资金上划，柜员录入归集要素。', reference: { fundPoolNo: '2026080138320895', groupAccount: '0200363259987636265', amount: '6895707' }, fields: [{ name: '归集流水号', type: 'text', value: '2026080138320895' }, { name: '集团账号', type: 'text', value: '0200363259987636265' }, { name: '金额', type: 'text', value: '6895707' }] },
    { id: 'B167', businessCode: '60062', businessName: '集团资金归集', category: '高级业务', difficulty: '高级', description: '集团下属单位资金上划，柜员录入归集要素。', reference: { fundPoolNo: '2026080136781096', groupAccount: '0200809227206220997', amount: '2377288' }, fields: [{ name: '归集流水号', type: 'text', value: '2026080136781096' }, { name: '集团账号', type: 'text', value: '0200809227206220997' }, { name: '金额', type: 'text', value: '2377288' }] },
    { id: 'B168', businessCode: '60063', businessName: '法人透支', category: '高级业务', difficulty: '高级', description: '企业法人账户透支，柜员录入透支要素。', reference: { overdraftAccount: '0200446188355065292', amount: '5729340', overdraftLimit: '750609' }, fields: [{ name: '透支账号', type: 'text', value: '0200446188355065292' }, { name: '金额', type: 'text', value: '5729340' }, { name: '透支额度', type: 'text', value: '750609' }] },
    { id: 'B169', businessCode: '60064', businessName: '法人透支', category: '高级业务', difficulty: '高级', description: '企业法人账户透支，柜员录入透支要素。', reference: { overdraftAccount: '0200557598958040691', amount: '1492768', overdraftLimit: '456027' }, fields: [{ name: '透支账号', type: 'text', value: '0200557598958040691' }, { name: '金额', type: 'text', value: '1492768' }, { name: '透支额度', type: 'text', value: '456027' }] },
    { id: 'B170', businessCode: '60065', businessName: '同业存放', category: '高级业务', difficulty: '高级', description: '他行资金存放本行，柜员录入同业要素。', reference: { interbankAccount: '0200361069360772167', amount: '9252540' }, fields: [{ name: '同业账号', type: 'text', value: '0200361069360772167' }, { name: '金额', type: 'text', value: '9252540' }] },
    { id: 'B171', businessCode: '60066', businessName: '同业存放', category: '高级业务', difficulty: '高级', description: '他行资金存放本行，柜员录入同业要素。', reference: { interbankAccount: '0200980356623928461', amount: '451008' }, fields: [{ name: '同业账号', type: 'text', value: '0200980356623928461' }, { name: '金额', type: 'text', value: '451008' }] },
    { id: 'B172', businessCode: '60067', businessName: '存放同业', category: '高级业务', difficulty: '高级', description: '本行资金存放他行，柜员录入同业要素。', reference: { interbankAccount: '0200851061666233356', amount: '3436689' }, fields: [{ name: '存放账号', type: 'text', value: '0200851061666233356' }, { name: '金额', type: 'text', value: '3436689' }] },
    { id: 'B173', businessCode: '60068', businessName: '存放同业', category: '高级业务', difficulty: '高级', description: '本行资金存放他行，柜员录入同业要素。', reference: { interbankAccount: '0200537372365624753', amount: '1753783' }, fields: [{ name: '存放账号', type: 'text', value: '0200537372365624753' }, { name: '金额', type: 'text', value: '1753783' }] },
    { id: 'B174', businessCode: '60069', businessName: '同业拆借', category: '高级业务', difficulty: '高级', description: '银行间拆借资金，柜员录入拆借要素。', reference: { borrowingNo: '2026080166563718', interbankAccount: '0200813307169251584', amount: '7608787' }, fields: [{ name: '拆借流水号', type: 'text', value: '2026080166563718' }, { name: '拆借账号', type: 'text', value: '0200813307169251584' }, { name: '金额', type: 'text', value: '7608787' }] },
    { id: 'B175', businessCode: '60070', businessName: '同业拆借', category: '高级业务', difficulty: '高级', description: '银行间拆借资金，柜员录入拆借要素。', reference: { borrowingNo: '2026080169948141', interbankAccount: '0200075819016289031', amount: '8712613' }, fields: [{ name: '拆借流水号', type: 'text', value: '2026080169948141' }, { name: '拆借账号', type: 'text', value: '0200075819016289031' }, { name: '金额', type: 'text', value: '8712613' }] },
    { id: 'B176', businessCode: '60071', businessName: '债券买入', category: '高级业务', difficulty: '高级', description: '银行间市场买入债券，柜员录入债券要素。', reference: { bondNo: '2026080112818239', fundAccount: '0200187355564735413', amount: '2496433' }, fields: [{ name: '债券托管号', type: 'text', value: '2026080112818239' }, { name: '资金账号', type: 'text', value: '0200187355564735413' }, { name: '金额', type: 'text', value: '2496433' }] },
    { id: 'B177', businessCode: '60072', businessName: '债券买入', category: '高级业务', difficulty: '高级', description: '银行间市场买入债券，柜员录入债券要素。', reference: { bondNo: '2026080136990161', fundAccount: '0200513652022016134', amount: '3660548' }, fields: [{ name: '债券托管号', type: 'text', value: '2026080136990161' }, { name: '资金账号', type: 'text', value: '0200513652022016134' }, { name: '金额', type: 'text', value: '3660548' }] },
    { id: 'B178', businessCode: '60073', businessName: '债券卖出', category: '高级业务', difficulty: '高级', description: '银行间市场卖出债券，柜员录入债券要素。', reference: { bondNo: '2026080137425157', fundAccount: '0200794007854343635', amount: '325995' }, fields: [{ name: '债券托管号', type: 'text', value: '2026080137425157' }, { name: '资金账号', type: 'text', value: '0200794007854343635' }, { name: '金额', type: 'text', value: '325995' }] },
    { id: 'B179', businessCode: '60074', businessName: '债券卖出', category: '高级业务', difficulty: '高级', description: '银行间市场卖出债券，柜员录入债券要素。', reference: { bondNo: '2026080150623271', fundAccount: '0200921823768772183', amount: '8680225' }, fields: [{ name: '债券托管号', type: 'text', value: '2026080150623271' }, { name: '资金账号', type: 'text', value: '0200921823768772183' }, { name: '金额', type: 'text', value: '8680225' }] },
    { id: 'B180', businessCode: '60075', businessName: '债券回购', category: '高级业务', difficulty: '高级', description: '银行间债券质押式回购，柜员录入回购要素。', reference: { repoNo: '2026080169113338', fundAccount: '0200233322111447771', amount: '8696142' }, fields: [{ name: '回购编号', type: 'text', value: '2026080169113338' }, { name: '资金账号', type: 'text', value: '0200233322111447771' }, { name: '金额', type: 'text', value: '8696142' }] },
    { id: 'B181', businessCode: '60076', businessName: '债券回购', category: '高级业务', difficulty: '高级', description: '银行间债券质押式回购，柜员录入回购要素。', reference: { repoNo: '2026080154641203', fundAccount: '0200104114500899530', amount: '6242292' }, fields: [{ name: '回购编号', type: 'text', value: '2026080154641203' }, { name: '资金账号', type: 'text', value: '0200104114500899530' }, { name: '金额', type: 'text', value: '6242292' }] },
    { id: 'B182', businessCode: '60077', businessName: '基金专户划款', category: '高级业务', difficulty: '高级', description: '基金专户资金划转，柜员录入划款要素。', reference: { transferNo: '2026080178576874', custodianAccount: '0200422065827913972', amount: '3364404' }, fields: [{ name: '划款流水号', type: 'text', value: '2026080178576874' }, { name: '托管账号', type: 'text', value: '0200422065827913972' }, { name: '金额', type: 'text', value: '3364404' }] },
    { id: 'B183', businessCode: '60078', businessName: '基金专户划款', category: '高级业务', difficulty: '高级', description: '基金专户资金划转，柜员录入划款要素。', reference: { transferNo: '2026080176445549', custodianAccount: '0200509583437465043', amount: '2437892' }, fields: [{ name: '划款流水号', type: 'text', value: '2026080176445549' }, { name: '托管账号', type: 'text', value: '0200509583437465043' }, { name: '金额', type: 'text', value: '2437892' }] },
    { id: 'B184', businessCode: '60079', businessName: '理财转让', category: '高级业务', difficulty: '高级', description: '客户转让持有的理财产品，柜员录入转让要素。', reference: { assignNo: '2026080148842089', fromAccount: '6222927746904128829', amount: '7377032' }, fields: [{ name: '转让编号', type: 'text', value: '2026080148842089' }, { name: '转出账号', type: 'text', value: '6222927746904128829' }, { name: '金额', type: 'text', value: '7377032' }] },
    { id: 'B185', businessCode: '60080', businessName: '理财转让', category: '高级业务', difficulty: '高级', description: '客户转让持有的理财产品，柜员录入转让要素。', reference: { assignNo: '2026080157692189', fromAccount: '6222999566636682164', amount: '4211817' }, fields: [{ name: '转让编号', type: 'text', value: '2026080157692189' }, { name: '转出账号', type: 'text', value: '6222999566636682164' }, { name: '金额', type: 'text', value: '4211817' }] },
    { id: 'B186', businessCode: '60081', businessName: '大额理财申购', category: '高级业务', difficulty: '高级', description: '客户大额申购理财产品，柜员录入申购要素。', reference: { purchaseNo: '2026080156538824', accountNumber: '6222162395088733727', amount: '9683120' }, fields: [{ name: '申购流水号', type: 'text', value: '2026080156538824' }, { name: '账号', type: 'text', value: '6222162395088733727' }, { name: '金额', type: 'text', value: '9683120' }] },
    { id: 'B187', businessCode: '60082', businessName: '大额理财申购', category: '高级业务', difficulty: '高级', description: '客户大额申购理财产品，柜员录入申购要素。', reference: { purchaseNo: '2026080170107098', accountNumber: '6222554449912781057', amount: '3717917' }, fields: [{ name: '申购流水号', type: 'text', value: '2026080170107098' }, { name: '账号', type: 'text', value: '6222554449912781057' }, { name: '金额', type: 'text', value: '3717917' }] },
    { id: 'B188', businessCode: '60083', businessName: '信托划款', category: '高级业务', difficulty: '高级', description: '信托计划资金划付，柜员录入划款要素。', reference: { transferNo: '2026080181024496', trustAccount: '0200973047911915697', amount: '7660218' }, fields: [{ name: '划款流水号', type: 'text', value: '2026080181024496' }, { name: '信托账号', type: 'text', value: '0200973047911915697' }, { name: '金额', type: 'text', value: '7660218' }] },
    { id: 'B189', businessCode: '60084', businessName: '信托划款', category: '高级业务', difficulty: '高级', description: '信托计划资金划付，柜员录入划款要素。', reference: { transferNo: '2026080110484979', trustAccount: '0200692642814227170', amount: '9267016' }, fields: [{ name: '划款流水号', type: 'text', value: '2026080110484979' }, { name: '信托账号', type: 'text', value: '0200692642814227170' }, { name: '金额', type: 'text', value: '9267016' }] },
    { id: 'B190', businessCode: '60085', businessName: '保证金存入', category: '高级业务', difficulty: '高级', description: '客户存入保证金，柜员录入保证金要素。', reference: { marginAccount: '0200120816521016015', amount: '5938237', voucherNo: '2026080158320273' }, fields: [{ name: '保证金账号', type: 'text', value: '0200120816521016015' }, { name: '金额', type: 'text', value: '5938237' }, { name: '凭证号', type: 'text', value: '2026080158320273' }] },
    { id: 'B191', businessCode: '60086', businessName: '保证金存入', category: '高级业务', difficulty: '高级', description: '客户存入保证金，柜员录入保证金要素。', reference: { marginAccount: '0200049810963041580', amount: '1524347', voucherNo: '2026080165013066' }, fields: [{ name: '保证金账号', type: 'text', value: '0200049810963041580' }, { name: '金额', type: 'text', value: '1524347' }, { name: '凭证号', type: 'text', value: '2026080165013066' }] },
    { id: 'B192', businessCode: '60087', businessName: '保证金退还', category: '高级业务', difficulty: '高级', description: '业务完结退还保证金，柜员录入退还要素。', reference: { marginAccount: '0200277893689365859', amount: '9411186', voucherNo: '2026080191571679' }, fields: [{ name: '保证金账号', type: 'text', value: '0200277893689365859' }, { name: '金额', type: 'text', value: '9411186' }, { name: '凭证号', type: 'text', value: '2026080191571679' }] },
    { id: 'B193', businessCode: '60088', businessName: '保证金退还', category: '高级业务', difficulty: '高级', description: '业务完结退还保证金，柜员录入退还要素。', reference: { marginAccount: '0200081255183840567', amount: '8192794', voucherNo: '2026080150734333' }, fields: [{ name: '保证金账号', type: 'text', value: '0200081255183840567' }, { name: '金额', type: 'text', value: '8192794' }, { name: '凭证号', type: 'text', value: '2026080150734333' }] },
    { id: 'B194', businessCode: '60089', businessName: '司法冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结账户，柜员录入冻结要素。', reference: { frozenAccount: '6222041231023215536', freezeAmount: '1412136', courtOrder: '2026080140317133' }, fields: [{ name: '冻结账号', type: 'text', value: '6222041231023215536' }, { name: '冻结金额', type: 'text', value: '1412136' }, { name: '司法文号', type: 'text', value: '2026080140317133' }] },
    { id: 'B195', businessCode: '60090', businessName: '司法冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结账户，柜员录入冻结要素。', reference: { frozenAccount: '6222025369024124444', freezeAmount: '6666128', courtOrder: '2026080119639036' }, fields: [{ name: '冻结账号', type: 'text', value: '6222025369024124444' }, { name: '冻结金额', type: 'text', value: '6666128' }, { name: '司法文号', type: 'text', value: '2026080119639036' }] },
    { id: 'B196', businessCode: '60091', businessName: '司法扣划', category: '高级业务', difficulty: '高级', description: '根据司法文书扣划款项，柜员录入扣划要素。', reference: { deductNo: '2026080119362831', deductAccount: '6222533631495833415', amount: '4585684' }, fields: [{ name: '扣划文号', type: 'text', value: '2026080119362831' }, { name: '扣划账号', type: 'text', value: '6222533631495833415' }, { name: '金额', type: 'text', value: '4585684' }] },
    { id: 'B197', businessCode: '60092', businessName: '司法扣划', category: '高级业务', difficulty: '高级', description: '根据司法文书扣划款项，柜员录入扣划要素。', reference: { deductNo: '2026080180121364', deductAccount: '6222002873579287878', amount: '8066907' }, fields: [{ name: '扣划文号', type: 'text', value: '2026080180121364' }, { name: '扣划账号', type: 'text', value: '6222002873579287878' }, { name: '金额', type: 'text', value: '8066907' }] },
    { id: 'B198', businessCode: '60093', businessName: '账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知办理账户止付，柜员录入止付要素。', reference: { stopPayNo: '2026080117314032', accountNumber: '6222835092744359646', amount: '7771807' }, fields: [{ name: '止付编号', type: 'text', value: '2026080117314032' }, { name: '账号', type: 'text', value: '6222835092744359646' }, { name: '金额', type: 'text', value: '7771807' }] },
    { id: 'B199', businessCode: '60094', businessName: '账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知办理账户止付，柜员录入止付要素。', reference: { stopPayNo: '2026080111828201', accountNumber: '6222193501505999853', amount: '2519975' }, fields: [{ name: '止付编号', type: 'text', value: '2026080111828201' }, { name: '账号', type: 'text', value: '6222193501505999853' }, { name: '金额', type: 'text', value: '2519975' }] },
    { id: 'B200', businessCode: '60095', businessName: '挂账处理', category: '高级业务', difficulty: '高级', description: '处理无法入账的挂账款项，柜员录入挂账要素。', reference: { suspenseNo: '2026080114780261', accountNumber: '0200173507509797758', amount: '831168' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026080114780261' }, { name: '账号', type: 'text', value: '0200173507509797758' }, { name: '金额', type: 'text', value: '831168' }] },
    { id: 'B201', businessCode: '60096', businessName: '挂账处理', category: '高级业务', difficulty: '高级', description: '处理无法入账的挂账款项，柜员录入挂账要素。', reference: { suspenseNo: '2026080185947034', accountNumber: '0200321312104514146', amount: '250336' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026080185947034' }, { name: '账号', type: 'text', value: '0200321312104514146' }, { name: '金额', type: 'text', value: '250336' }] },
    { id: 'B202', businessCode: '60097', businessName: '呆账核销', category: '高级业务', difficulty: '高级', description: '核销经批准的呆账，柜员录入核销要素。', reference: { writeoffNo: '2026080199032318', accountNumber: '0200549976248691140', amount: '4672543' }, fields: [{ name: '核销凭证号', type: 'text', value: '2026080199032318' }, { name: '账号', type: 'text', value: '0200549976248691140' }, { name: '金额', type: 'text', value: '4672543' }] },
    { id: 'B203', businessCode: '60098', businessName: '呆账核销', category: '高级业务', difficulty: '高级', description: '核销经批准的呆账，柜员录入核销要素。', reference: { writeoffNo: '2026080160083675', accountNumber: '0200637808997174083', amount: '2502422' }, fields: [{ name: '核销凭证号', type: 'text', value: '2026080160083675' }, { name: '账号', type: 'text', value: '0200637808997174083' }, { name: '金额', type: 'text', value: '2502422' }] },
    { id: 'B204', businessCode: '60099', businessName: '批量开户', category: '高级业务', difficulty: '高级', description: '企业批量开立账户，柜员录入批次与机构信息。', reference: { batchId: '2026080185255895', institutionCode: '0593457378540116', totalCount: '86' }, fields: [{ name: '批次号', type: 'text', value: '2026080185255895' }, { name: '机构代码', type: 'text', value: '0593457378540116' }, { name: '总笔数', type: 'text', value: '86' }] },
    { id: 'B205', businessCode: '60100', businessName: '批量开户', category: '高级业务', difficulty: '高级', description: '企业批量开立账户，柜员录入批次与机构信息。', reference: { batchId: '2026080131420949', institutionCode: '6345247468234192', totalCount: '49' }, fields: [{ name: '批次号', type: 'text', value: '2026080131420949' }, { name: '机构代码', type: 'text', value: '6345247468234192' }, { name: '总笔数', type: 'text', value: '49' }] },
  ];

  var state = {
    practiceMode: 'random',
    categoryFilter: '',
    currentQuestion: null,
    currentFieldIndex: 0,
    userInput: {},
    codeWrongCount: 0,
    startTime: null,
    isRunning: false,
    questionQueue: [],
    queueIndex: 0,
    sessionStartTime: null,
    timerId: null,
    codeUnlocked: false
  };

  function init() {
    bindEvents();
    state.categoryFilter = document.getElementById('categorySelect').value;
    loadStats();
    startSessionTimer();
    generateQueue();
    showCodeInputScreen();
  }

  function startSessionTimer() {
    if (state.timerId !== null) return;
    state.sessionStartTime = Date.now();
    updateSessionTimer();
    state.timerId = setInterval(updateSessionTimer, 1000);
  }

  function updateSessionTimer() {
    var timer = document.getElementById('sessionTimer');
    if (!timer || state.sessionStartTime === null) return;
    var elapsed = Math.floor((Date.now() - state.sessionStartTime) / 1000);
    timer.textContent = PracticeCore.formatElapsed(elapsed);
  }

  function stopSessionTimer() {
    if (state.timerId !== null) clearInterval(state.timerId);
    state.timerId = null;
  }

  function bindEvents() {
    var modeBtns = document.querySelectorAll('[data-practice]');
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].addEventListener('click', function() {
        setPracticeMode(this.dataset.practice);
      });
    }

    document.getElementById('categorySelect').addEventListener('change', function() {
      state.categoryFilter = this.value;
      generateQueue();
      showCodeInputScreen();
    });

    document.getElementById('codeInput').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        checkBusinessCode();
      }
    });

    document.getElementById('submitBtn').addEventListener('click', submitEntry);
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('reviewBtn').addEventListener('click', startWrongReview);

    document.getElementById('codeInput').addEventListener('input', function() {
      this.value = this.value.replace(/[^0-9]/g, '').slice(0, 5);
      this.classList.remove('error');
    });

    window.addEventListener('beforeunload', stopSessionTimer);
  }

  function setPracticeMode(mode) {
    state.practiceMode = mode;
    var btns = document.querySelectorAll('[data-practice]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].dataset.practice === mode);
    }

    var categorySelect = document.getElementById('categorySelect');
    categorySelect.hidden = mode !== 'category';
    if (mode === 'category' && !state.categoryFilter) {
      state.categoryFilter = categorySelect.value;
    }

    generateQueue();
    showCodeInputScreen();
  }

  function generateQueue() {
    var wrongCodes = getWrongRecords().map(function(record) {
      return record.businessCode;
    });
    state.questionQueue = PracticeCore.buildQuestionQueue(QUESTIONS, state.practiceMode, {
      category: state.categoryFilter,
      wrongCodes: wrongCodes
    });
    state.queueIndex = 0;
  }

  function getNextQuestion() {
    if (state.queueIndex >= state.questionQueue.length) {
      generateQueue();
    }
    if (state.questionQueue.length === 0) return null;
    var q = state.questionQueue[state.queueIndex];
    state.queueIndex++;
    return q;
  }

  function showCodeInputScreen() {
    state.currentQuestion = getNextQuestion();
    state.codeWrongCount = 0;
    state.codeUnlocked = false;
    state.isRunning = false;
    state.userInput = {};

    document.getElementById('practiceWorkbench').classList.remove('hidden');
    document.getElementById('resultScreen').classList.add('hidden');
    document.getElementById('businessLock').classList.remove('hidden');
    document.getElementById('entryWorkspace').classList.add('hidden');

    var codeInput = document.getElementById('codeInput');
    codeInput.readOnly = false;
    codeInput.value = '';
    codeInput.classList.remove('correct', 'error');
    document.getElementById('codeFeedback').textContent = '';

    if (!state.currentQuestion) {
      document.getElementById('businessName').textContent = '暂无可练习题目';
      document.getElementById('businessDesc').textContent = '请切换练习模式后重试';
      document.getElementById('questionNumber').textContent = '-';
      document.getElementById('infoCategory').textContent = '-';
      document.getElementById('infoDifficulty').textContent = '-';
      document.getElementById('codeFeedback').textContent = '当前模式暂无可练习题目';
      document.getElementById('referencePanel').replaceChildren();
      codeInput.disabled = true;
      return;
    }

    codeInput.disabled = false;

    document.getElementById('questionNumber').textContent = '第 ' + (state.queueIndex) + ' 题';
    document.getElementById('businessName').textContent = state.currentQuestion.businessName;
    document.getElementById('businessDesc').textContent = state.currentQuestion.description;
    document.getElementById('infoCategory').textContent = state.currentQuestion.category;
    document.getElementById('infoDifficulty').textContent = state.currentQuestion.difficulty;

    document.getElementById('entryTitle').textContent = state.currentQuestion.businessName;
    document.getElementById('entrySubtitle').textContent = state.currentQuestion.description;
    renderReference();
    codeInput.focus();
  }

  function checkBusinessCode() {
    if (!state.currentQuestion || state.codeUnlocked) return;
    var codeInput = document.getElementById('codeInput');
    var attempt = PracticeCore.evaluateCodeAttempt(
      codeInput.value,
      state.currentQuestion.businessCode,
      state.codeWrongCount
    );

    if (!attempt.checked) return;
    state.codeWrongCount = attempt.wrongCount;

    if (!attempt.isCorrect) {
      codeInput.classList.add('error');
      document.getElementById('codeFeedback').textContent =
        '代码错误，正确业务代码：' + state.currentQuestion.businessCode;
      codeInput.value = '';
      codeInput.focus();
      return;
    }

    state.codeUnlocked = true;
    state.startTime = Date.now();
    codeInput.readOnly = true;
    codeInput.classList.remove('error');
    codeInput.classList.add('correct');
    document.getElementById('codeFeedback').textContent = '代码正确，业务界面已解锁';
    unlockBusinessWorkspace();
  }

  function unlockBusinessWorkspace() {
    state.currentFieldIndex = 0;
    state.userInput = {};
    state.isRunning = true;

    document.getElementById('businessLock').classList.add('hidden');
    document.getElementById('entryWorkspace').classList.remove('hidden');
    renderForm();
    focusFirstField();
  }

  function renderForm() {
    var form = document.getElementById('entryForm');
    var html = '';
    var fields = state.currentQuestion.fields;

    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      html += '<div class="form-group">';
      html += '<label class="form-label">' + field.name + '</label>';

      if (field.type === 'select') {
        html += '<select class="form-select" data-field="' + i + '">';
        html += '<option value="">请选择</option>';
        for (var j = 0; j < field.options.length; j++) {
          html += '<option value="' + field.options[j] + '">' + field.options[j] + '</option>';
        }
        html += '</select>';
      } else {
        html += '<input type="text" class="form-input" data-field="' + i + '" autocomplete="off">';
      }

      html += '</div>';
    }

    form.innerHTML = html;

    var inputs = form.querySelectorAll('.form-input, .form-select');
    for (var k = 0; k < inputs.length; k++) {
      inputs[k].addEventListener('keydown', function(e) {
        handleFieldKeydown(e, this);
      });
      inputs[k].addEventListener('focus', function() {
        highlightReferenceForField(parseInt(this.dataset.field, 10));
      });
      if (inputs[k].classList.contains('form-input')) {
        inputs[k].addEventListener('input', function() {
          applyInputFilter(this);
        });
      }
    }
  }

  function applyInputFilter(input) {
    var fieldIndex = parseInt(input.dataset.field);
    var field = state.currentQuestion.fields[fieldIndex];
    var value = input.value;

    switch (field.name) {
      case '账号':
      case '卡号':
      case '转出账号':
      case '转入账号':
      case '收款账号':
      case '贷款账号':
      case '定期账号':
      case '扣款账号':
      case '储蓄卡号':
      case '信用卡号':
      case '企业账号':
      case '缴税账号':
      case '原卡号':
      case '被继承人账号':
      case '金额':
      case '贷款金额':
      case '申购金额':
      case '赎回份额':
      case '购买金额':
      case '还款金额':
      case '还款金额':
      case '冻结金额':
      case '月存金额':
      case '月存金额':
      case '美元金额':
      case '人民币金额':
      case '基本额度':
      case '新日限额':
      case '新单笔限额':
      case '发放人数':
      case '发放总额':
      case '缴费金额':
      case '税款金额':
      case '总笔数':
      case '总金额':
      case '交易金额':
        if (/[A-Za-z]/.test(field.value)) {
          input.value = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
        } else {
          input.value = value.replace(/[^0-9]/g, '');
        }
        break;
      case '身份证号':
      case '新身份证号':
      case '继承人身份证':
      case '证件号码':
        input.value = value.replace(/[^0-9Xx]/g, '').toUpperCase();
        break;
      case '手机号':
      case '新手机号':
      case '收款手机':
        input.value = value.replace(/[^0-9]/g, '').slice(0, 11);
        break;
      case '开始日期':
      case '结束日期':
      case '日期':
      case '执行日期':
      case '有效期':
      case '缴费月份':
      case '税期':
      case '账单月份':
        input.value = value.replace(/[^0-9]/g, '').slice(0, 8);
        break;
      case 'SWIFT代码':
        input.value = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
        break;
    }
  }

  function handleFieldKeydown(e, el) {
    if (e.key === 'Enter') {
      e.preventDefault();
      var fieldIndex = parseInt(el.dataset.field);

      if (el.tagName === 'SELECT') {
        el.blur();
      }

      if (fieldIndex < state.currentQuestion.fields.length - 1) {
        var nextField = document.querySelector('[data-field="' + (fieldIndex + 1) + '"]');
        if (nextField) nextField.focus();
      } else {
        submitEntry();
      }
    }

    if (e.key === 'ArrowDown' && el.tagName === 'SELECT') {
      e.preventDefault();
      var options = el.options;
      var current = el.selectedIndex;
      if (current < options.length - 1) {
        el.selectedIndex = current + 1;
      }
    }

    if (e.key === 'ArrowUp' && el.tagName === 'SELECT') {
      e.preventDefault();
      var options = el.options;
      var current = el.selectedIndex;
      if (current > 0) {
        el.selectedIndex = current - 1;
      }
    }
  }

  function focusFirstField() {
    var first = document.querySelector('[data-field="0"]');
    if (first) first.focus();
  }

  function highlightReferenceForField(fieldIndex) {
    var rows = document.querySelectorAll('.ref-item[data-ref-key]');
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.remove('active');
    }

    if (!state.currentQuestion || !state.currentQuestion.fields[fieldIndex]) return;
    var field = state.currentQuestion.fields[fieldIndex];
    var key = PracticeCore.resolveReferenceKey(field, state.currentQuestion.reference);
    if (!key) return;

    var active = document.querySelector('.ref-item[data-ref-key="' + key + '"]');
    if (!active) return;
    active.classList.add('active');
    active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function renderReference() {
    var panel = document.getElementById('referencePanel');
    var ref = state.currentQuestion.reference;
    panel.replaceChildren();

    var sections = [
      { title: '客户资料', keys: ['customerName', 'accountName', 'borrower', 'deceasedName', 'heirName', 'companyName'] },
      { title: '账户资料', keys: ['accountNumber', 'cardNumber', 'debitCard', 'creditCard', 'fromAccount', 'toAccount', 'depositAccount', 'loanAccount', 'oldCardNumber', 'deceasedAccount', 'companyAccount'] },
      { title: '业务资料', keys: ['amount', 'principal', 'balance', 'remainingPrincipal', 'repayAmount', 'share', 'totalAmount', 'monthlyAmount', 'fee', 'rate', 'term', 'interest', 'penalty'] },
      { title: '其他信息', keys: null }
    ];

    var usedKeys = {};

    for (var s = 0; s < sections.length; s++) {
      var section = sections[s];
      var items = [];

      if (section.keys === null) {
        for (var key in ref) {
          if (!usedKeys[key] && ref.hasOwnProperty(key)) {
            items.push({ key: key, value: ref[key] });
          }
        }
      } else {
        for (var k = 0; k < section.keys.length; k++) {
          if (ref[section.keys[k]] !== undefined) {
            items.push({ key: section.keys[k], value: ref[section.keys[k]] });
            usedKeys[section.keys[k]] = true;
          }
        }
      }

      if (items.length > 0) {
        var card = document.createElement('section');
        card.className = 'ref-card';
        var heading = document.createElement('div');
        heading.className = 'ref-header';
        heading.textContent = section.title;
        card.appendChild(heading);

        for (var i = 0; i < items.length; i++) {
          var row = document.createElement('div');
          row.className = 'ref-item';
          row.dataset.refKey = items[i].key;

          var label = document.createElement('span');
          label.className = 'ref-label';
          label.textContent = formatRefKey(items[i].key);

          var value = document.createElement('span');
          value.className = 'ref-value';
          value.textContent = items[i].value;

          row.appendChild(label);
          row.appendChild(value);
          card.appendChild(row);
        }
        panel.appendChild(card);
      }
    }
  }

  function formatRefKey(key) {
    var map = {
      customerName: '客户姓名', accountName: '账户姓名', borrower: '借款人',
      companyName: '企业名称', deceasedName: '被继承人', heirName: '继承人',
      accountNumber: '账号', cardNumber: '卡号', debitCard: '储蓄卡',
      creditCard: '信用卡', fromAccount: '转出账号', toAccount: '转入账号',
      depositAccount: '定期账号', loanAccount: '贷款账号', oldCardNumber: '原卡号',
      deceasedAccount: '被继承人账号', companyAccount: '企业账号',
      amount: '金额', principal: '本金', balance: '余额',
      remainingPrincipal: '剩余本金', repayAmount: '还款金额', share: '份额',
      totalAmount: '总金额', monthlyAmount: '月存金额', fee: '手续费',
      rate: '利率', term: '期限', interest: '利息', penalty: '违约金',
      idType: '证件类型', idNumber: '身份证号', newIdNumber: '新身份证号',
      heirIdNumber: '继承人身份证', phone: '手机号', newPhone: '新手机号',
      toPhone: '收款手机', address: '地址', newAddress: '新地址',
      oldAddress: '旧地址', oldPhone: '旧手机号', toName: '收款人',
      toBank: '收款银行', payeeName: '收款人', payeeAccount: '收款账号',
      payeeBank: '收款银行', beneficiaryName: '收款人', beneficiaryBank: '收款银行',
      swiftCode: 'SWIFT代码', usdAmount: '美元金额', cnyAmount: '人民币金额',
      purpose: '用途', remark: '摘要', transferType: '转账类型',
      channel: '渠道', depositType: '存款类型', productName: '产品名称',
      productCode: '产品代码', fundCode: '基金代码', fundName: '基金名称',
      serviceType: '服务类型', customerNo: '客户编号', services: '签约服务',
      securityTool: '安全工具', batchId: '批次号', totalCount: '总笔数',
      period: '期数', notifyType: '通知类型', agreementRate: '协定利率',
      basicAmount: '基本额度', studentName: '学生姓名', school: '学校',
      denomination: '面额', condition: '残缺程度', exchangeAmount: '兑换金额',
      maturityDate: '到期日', signType: '签约类型', signDate: '签约日期',
      passwordStatus: '密码状态', lastChangeDate: '上次修改日期',
      branch: '开户行', branchCode: '行号', status: '状态',
      openDate: '开户日期', transactionId: '交易流水号',
      transactionCount: '交易笔数', transactionDate: '交易日期',
      transactionAmount: '交易金额', startDate: '开始日期', endDate: '结束日期',
      effectiveDate: '生效日期', validUntil: '有效期至', expiryDate: '有效期',
      expiryDate: '有效期', billMonth: '账单月份', totalAmount: '总金额',
      minPayment: '最低还款', dueDate: '还款日', reportDate: '报告日期',
      reportDate: '报告日期', queryReason: '查询原因', points: '积分',
      level: '等级', currentLevel: '当前等级', newLevel: '新等级',
      reason: '原因', lostDate: '挂失日期', lostType: '挂失类型',
      currentType: '当前类型', newType: '新类型', resetType: '密码类型',
      freezeAmount: '冻结金额', freezeReason: '冻结原因', courtOrder: '文号',
      unfreezeDate: '解冻日期', newDailyLimit: '新日限额',
      newSingleLimit: '新单笔限额', currentDailyLimit: '当前日限额',
      dailyLimit: '日限额', singleLimit: '单笔限额',
      expectedReturn: '预期收益', riskLevel: '风险等级', minAmount: '起购金额',
      term: '期限', month: '月', term: '期限', autoRenew: '自动转存',
      direction: '方向', suspendType: '挂失类型', suspendDate: '挂失日期',
      remainingPrincipal: '剩余本金', repayAmount: '还款金额',
      principal: '本金', interest: '利息', penalty: '违约金',
      amount: '金额', totalCount: '总笔数', totalAmount: '总金额',
      batchId: '批次号', period: '期数', customerNo: '客户编号',
      companyName: '企业名称', companyAccount: '企业账号',
      deceasedAccount: '被继承人账号', deceasedName: '被继承人',
      heirName: '继承人', heirIdNumber: '继承人身份证',
      deathCertificate: '死亡证明', suspiciousType: '可疑类型',
      transactionAmount: '交易金额', transactionCount: '交易笔数',
      voucherNo: '凭证号', billNumber: '汇票号码', checkNumber: '支票号码',
      draftNumber: '本票号码', receiptNumber: '回单编号',
      payerAccount: '付款账号', acceptorAccount: '承兑人账号',
      socialSecurityNo: '社保号', taxPeriod: '税期',
      letterCreditNo: '信用证号', collectionNo: '托收号', guaranteeNo: '保函编号',
      bondNo: '债券托管号', repoNo: '回购编号', transferNo: '划款流水号',
      settleNo: '结算流水号', sellNo: '售汇流水号', paymentNo: '支付流水号',
      exchangeNo: '交换流水号', remitNo: '汇款流水号', fundPoolNo: '归集流水号',
      borrowingNo: '拆借流水号', purchaseNo: '申购流水号', assignNo: '转让编号',
      deductNo: '扣划文号', stopPayNo: '止付编号', suspenseNo: '挂账流水号',
      writeoffNo: '核销凭证号', beneficiaryAccount: '受益人账号',
      applicantAccount: '申请人账号', discounterAccount: '贴现账号',
      pledgeAccount: '质押账号', issuingAccount: '开证账号',
      receivingAccount: '收汇账号', payingAccount: '付汇账号',
      settlementAccount: '结算账号', budgetAccount: '预算单位账号',
      groupAccount: '集团账号', subAccount: '下挂账号', overdraftAccount: '透支账号',
      interbankAccount: '同业账号', custodianAccount: '托管账号',
      fundAccount: '资金账号', trustAccount: '信托账号', marginAccount: '保证金账号',
      frozenAccount: '冻结账号', deductAccount: '扣划账号',
      assigneeAccount: '受让账号', swapNo: '远期编号', optionNo: '期权编号',
      transferAccount: '划款账号', overdraftLimit: '透支额度',
      institutionCode: '机构代码',
      accountType: '账户类型', currency: '币种', loanType: '贷款类型',
      nextPaymentDate: '下次还款日', buyRate: '买入价', sellRate: '卖出价',
      middleRate: '中间价', date: '日期', depositCount: '存款笔数', type: '类型',
      monthlyInterest: '月利息', source: '现金来源', appointmentId: '预约编号',
      monthlyWithdraw: '月取金额', taxYear: '税年', interestIncome: '利息收入',
      taxAmount: '税额', toCompany: '收款企业', executeDate: '执行日期',
      taxType: '税种', taxNo: '税号', oldIdNumber: '原身份证号',
      cardType: '卡类型'
    };
    return map[key] || key;
  }

  function submitEntry() {
    if (!state.isRunning) return;

    state.isRunning = false;
    var elapsed = (Date.now() - state.startTime) / 1000;
    var fields = state.currentQuestion.fields;
    var results = [];
    var correctCount = 0;

    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      var el = document.querySelector('[data-field="' + i + '"]');
      var userValue = '';

      if (field.type === 'select') {
        userValue = el.value;
      } else {
        userValue = el.value.trim();
      }

      var isCorrect = userValue === field.value;
      if (isCorrect) correctCount++;

      results.push({
        name: field.name,
        userValue: userValue,
        correctValue: field.value,
        isCorrect: isCorrect
      });
    }

    var record = {
      id: 'R' + generateId(),
      businessCode: state.currentQuestion.businessCode,
      businessName: state.currentQuestion.businessName,
      category: state.currentQuestion.category,
      codeFirstTryCorrect: state.codeWrongCount === 0,
      codeWrongCount: state.codeWrongCount,
      totalFields: fields.length,
      correctFields: correctCount,
      wrongFields: fields.length - correctCount,
      accuracy: fields.length > 0 ? Math.round(correctCount / fields.length * 100) : 0,
      durationSeconds: Math.round(elapsed),
      createdAt: formatTime(new Date())
    };

    saveRecord(record);

    if (correctCount < fields.length) {
      addWrongRecord(state.currentQuestion.businessCode);
    }

    showResult(record, results);
  }

  function showResult(record, results) {
    document.getElementById('practiceWorkbench').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');

    var summary = document.getElementById('resultSummary');
    summary.replaceChildren();
    appendSummaryItem(summary, record.durationSeconds + 's', '本题用时');
    appendSummaryItem(summary, record.correctFields + '/' + record.totalFields, '正确字段');
    appendSummaryItem(summary, record.accuracy + '%', '准确率');
    appendSummaryItem(summary, record.codeFirstTryCorrect ? '是' : '否', '代码一次正确');

    var resultFields = document.getElementById('resultFields');
    resultFields.replaceChildren();
    for (var i = 0; i < results.length; i++) {
      var r = results[i];
      var row = document.createElement('div');
      row.className = 'result-field ' + (r.isCorrect ? 'correct' : 'wrong');

      var name = document.createElement('div');
      name.className = 'result-field-name';
      name.textContent = r.name;

      var user = document.createElement('div');
      user.className = 'result-field-user';
      user.textContent = r.userValue || '(空)';

      var answer = document.createElement('div');
      answer.className = 'result-field-answer';
      answer.textContent = r.correctValue;

      var status = document.createElement('div');
      status.className = 'result-field-status';
      status.textContent = r.isCorrect ? '✅' : '❌';

      row.appendChild(name);
      row.appendChild(user);
      row.appendChild(answer);
      row.appendChild(status);
      resultFields.appendChild(row);
    }

    loadStats();
  }

  function appendSummaryItem(container, valueText, labelText) {
    var item = document.createElement('div');
    item.className = 'summary-item';

    var value = document.createElement('div');
    value.className = 'summary-value';
    value.textContent = valueText;

    var label = document.createElement('div');
    label.className = 'summary-label';
    label.textContent = labelText;

    item.appendChild(value);
    item.appendChild(label);
    container.appendChild(item);
  }

  function nextQuestion() {
    showCodeInputScreen();
  }

  function startWrongReview() {
    setPracticeMode('wrong');
  }

  function generateId() {
    var now = new Date();
    return now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') +
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0') +
      String(now.getSeconds()).padStart(2, '0');
  }

  function formatTime(d) {
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0') + ' ' +
      String(d.getHours()).padStart(2, '0') + ':' +
      String(d.getMinutes()).padStart(2, '0') + ':' +
      String(d.getSeconds()).padStart(2, '0');
  }

  function saveRecord(record) {
    try {
      var records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      records.unshift(record);
      if (records.length > 200) records.length = 200;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (e) {}
  }

  function getRecords() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function addWrongRecord(code) {
    try {
      var wrong = JSON.parse(localStorage.getItem(WRONG_KEY)) || {};
      if (!wrong[code]) wrong[code] = { count: 0 };
      wrong[code].count++;
      wrong[code].lastTime = new Date().toISOString();
      localStorage.setItem(WRONG_KEY, JSON.stringify(wrong));
    } catch (e) {}
  }

  function getWrongRecords() {
    try {
      var wrong = JSON.parse(localStorage.getItem(WRONG_KEY)) || {};
      var result = [];
      for (var code in wrong) {
        if (wrong.hasOwnProperty(code)) {
          result.push({ businessCode: code, count: wrong[code].count, lastTime: wrong[code].lastTime });
        }
      }
      return result.sort(function(a, b) { return b.count - a.count; });
    } catch (e) {
      return [];
    }
  }

  function removeWrongRecord(code) {
    try {
      var wrong = JSON.parse(localStorage.getItem(WRONG_KEY)) || {};
      delete wrong[code];
      localStorage.setItem(WRONG_KEY, JSON.stringify(wrong));
    } catch (e) {}
  }

  function loadStats() {
    var records = getRecords();
    var el = document.getElementById('statTotal');
    if (el) el.textContent = records.length;

    if (records.length > 0) {
      var codeCorrect = 0;
      var totalFields = 0;
      var correctFields = 0;
      var totalTime = 0;

      for (var i = 0; i < records.length; i++) {
        if (records[i].codeFirstTryCorrect) codeCorrect++;
        totalFields += records[i].totalFields;
        correctFields += records[i].correctFields;
        totalTime += records[i].durationSeconds;
      }

      var codeAccuracy = Math.round(codeCorrect / records.length * 100);
      var fieldAccuracy = totalFields > 0 ? Math.round(correctFields / totalFields * 100) : 0;
      var avgTime = Math.round(totalTime / records.length);

      document.getElementById('statCodeAccuracy').textContent = codeAccuracy + '%';
      document.getElementById('statFieldAccuracy').textContent = fieldAccuracy + '%';
      document.getElementById('statAvgTime').textContent = avgTime + 's';
    }

    renderRecentList(records.slice(0, 10));
    renderWrongList();
  }

  function renderRecentList(records) {
    var el = document.getElementById('recentList');
    if (records.length === 0) {
      el.innerHTML = '<div class="empty-state">暂无记录</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      html += '<div class="recent-item">';
      html += '<div class="recent-item-header">';
      html += '<span class="recent-item-code">' + r.businessCode + '</span>';
      html += '<span class="recent-item-accuracy ' + (r.accuracy >= 80 ? 'good' : 'bad') + '">' + r.accuracy + '%</span>';
      html += '</div>';
      html += '<div class="recent-item-name">' + r.businessName + ' | ' + r.durationSeconds + 's</div>';
      html += '</div>';
    }
    el.innerHTML = html;
  }

  function renderWrongList() {
    var wrongRecords = getWrongRecords();
    var el = document.getElementById('wrongList');

    if (wrongRecords.length === 0) {
      el.innerHTML = '<div class="empty-state">暂无错题</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < wrongRecords.length; i++) {
      var w = wrongRecords[i];
      var question = QUESTIONS.find(function(q) { return q.businessCode === w.businessCode; });
      if (!question) continue;

      html += '<div class="wrong-item" data-code="' + w.businessCode + '">';
      html += '<div class="wrong-item-header">';
      html += '<span class="wrong-item-code">' + w.businessCode + '</span>';
      html += '<span class="wrong-item-count">' + w.count + '次</span>';
      html += '</div>';
      html += '<div class="wrong-item-name">' + question.businessName + '</div>';
      html += '</div>';
    }
    el.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
