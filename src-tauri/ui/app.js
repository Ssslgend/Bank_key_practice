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
    { id: 'B081', businessCode: '50001', businessName: '个人转账凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理个人转账后生成转账凭证，柜员核对并录入凭证要素。', reference: { cardNumber: '6228489473289597866', voucherNo: '2026110607341469', amount: '3500' }, fields: [{ name: '转出卡号', type: 'text', value: '6228489473289597866' }, { name: '凭证号', type: 'text', value: '2026110607341469' }, { name: '金额', type: 'text', value: '3500' }] },
    { id: 'B082', businessCode: '50002', businessName: '现金存款凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理现金存款后生成存款凭证，录入账号与凭证信息。', reference: { accountNumber: '6225881229392891954', voucherNo: '2026122867106759', amount: '5000' }, fields: [{ name: '账号', type: 'text', value: '6225881229392891954' }, { name: '凭证号', type: 'text', value: '2026122867106759' }, { name: '金额', type: 'text', value: '5000' }] },
    { id: 'B083', businessCode: '50003', businessName: '现金取款凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理现金取款后生成取款凭证，录入卡号与凭证信息。', reference: { cardNumber: '6222001625893138666', voucherNo: '2026030568434841', amount: '2000' }, fields: [{ name: '卡号', type: 'text', value: '6222001625893138666' }, { name: '凭证号', type: 'text', value: '2026030568434841' }, { name: '金额', type: 'text', value: '2000' }] },
    { id: 'B084', businessCode: '50004', businessName: '转账汇款回单', category: '凭证类业务', difficulty: '中级', description: '客户转账完成后打印汇款回单，柜员核对回单要素。', reference: { transactionId: '2026032752237776', payeeAccount: '6217002647640103602', amount: '12000', fee: '12' }, fields: [{ name: '交易流水号', type: 'text', value: '2026032752237776' }, { name: '收款账号', type: 'text', value: '6217002647640103602' }, { name: '金额', type: 'text', value: '12000' }] },
    { id: 'B085', businessCode: '50005', businessName: '跨行汇款回单', category: '凭证类业务', difficulty: '中级', description: '客户办理跨行汇款后打印回单，录入流水与收款信息。', reference: { transactionId: '2026010531950484', toAccount: '6222024325384970585', amount: '25000' }, fields: [{ name: '交易流水号', type: 'text', value: '2026010531950484' }, { name: '转入账号', type: 'text', value: '6222024325384970585' }, { name: '金额', type: 'text', value: '25000' }] },
    { id: 'B086', businessCode: '50006', businessName: '个人定期存单', category: '凭证类业务', difficulty: '中级', description: '客户办理定期存款开户，柜员打印定期存单并核对要素。', reference: { depositAccount: '6764942261513523', accountNumber: '6226214570160459946', amount: '47733724', term: '一年' }, fields: [{ name: '存单账号', type: 'text', value: '6764942261513523' }, { name: '存款账号', type: 'text', value: '6226214570160459946' }, { name: '金额', type: 'text', value: '47733724' }] },
    { id: 'B087', businessCode: '50007', businessName: '大额存单', category: '凭证类业务', difficulty: '高级', description: '客户购买大额存单，柜员录入存单账号与金额。', reference: { depositAccount: '1951413021119410', amount: '24294251', term: '三年', rate: '2.15%' }, fields: [{ name: '存单账号', type: 'text', value: '1951413021119410' }, { name: '金额', type: 'text', value: '24294251' }] },
    { id: 'B088', businessCode: '50008', businessName: '银行承兑汇票', category: '凭证类业务', difficulty: '高级', description: '企业持银行承兑汇票到柜面，柜员录入汇票要素。', reference: { billNumber: '2026032299767543', acceptorAccount: '6225759305815552362', amount: '24816212', expiryDate: '20270201' }, fields: [{ name: '汇票号码', type: 'text', value: '2026032299767543' }, { name: '承兑人账号', type: 'text', value: '6225759305815552362' }, { name: '金额', type: 'text', value: '24816212' }] },
    { id: 'B089', businessCode: '50009', businessName: '商业承兑汇票', category: '凭证类业务', difficulty: '高级', description: '企业持商业承兑汇票到柜面，录入汇票号码与收款信息。', reference: { billNumber: '2026061889630323', payeeAccount: '6217005934214552480', amount: '57939320' }, fields: [{ name: '汇票号码', type: 'text', value: '2026061889630323' }, { name: '收款账号', type: 'text', value: '6217005934214552480' }, { name: '金额', type: 'text', value: '57939320' }] },
    { id: 'B090', businessCode: '50010', businessName: '转账支票', category: '凭证类业务', difficulty: '中级', description: '客户持转账支票办理业务，柜员录入支票要素。', reference: { checkNumber: '2026101194576010', payerAccount: '6222007448325498168', amount: '80000' }, fields: [{ name: '支票号码', type: 'text', value: '2026101194576010' }, { name: '付款账号', type: 'text', value: '6222007448325498168' }, { name: '金额', type: 'text', value: '80000' }] },
    { id: 'B091', businessCode: '50011', businessName: '现金支票', category: '凭证类业务', difficulty: '中级', description: '客户持现金支票取现，柜员录入支票号码与收款账号。', reference: { checkNumber: '2026041940125875', payeeAccount: '6212260117622215996', amount: '50000' }, fields: [{ name: '支票号码', type: 'text', value: '2026041940125875' }, { name: '收款账号', type: 'text', value: '6212260117622215996' }, { name: '金额', type: 'text', value: '50000' }] },
    { id: 'B092', businessCode: '50012', businessName: '银行本票', category: '凭证类业务', difficulty: '高级', description: '客户持银行本票办理兑付，柜员录入本票要素。', reference: { draftNumber: '2026031713386330', payeeAccount: '6216612597312602510', amount: '32314544' }, fields: [{ name: '本票号码', type: 'text', value: '2026031713386330' }, { name: '收款账号', type: 'text', value: '6216612597312602510' }, { name: '金额', type: 'text', value: '32314544' }] },
    { id: 'B093', businessCode: '50013', businessName: '信用卡账单回单', category: '凭证类业务', difficulty: '中级', description: '客户信用卡还款后打印回单，柜员核对还款要素。', reference: { cardNumber: '6226213528791880089', billMonth: '202607', totalAmount: '12580', transactionId: '2026050956915957' }, fields: [{ name: '信用卡号', type: 'text', value: '6226213528791880089' }, { name: '账单月份', type: 'text', value: '202607' }, { name: '账单金额', type: 'text', value: '12580' }, { name: '还款流水号', type: 'text', value: '2026050956915957' }] },
    { id: 'B094', businessCode: '50014', businessName: '借记卡开卡凭证', category: '凭证类业务', difficulty: '初级', description: '客户新开借记卡，柜员录入新卡号与客户证件信息。', reference: { cardNumber: '6225750034174807154', idNumber: '052653198288341831' }, fields: [{ name: '新卡号', type: 'text', value: '6225750034174807154' }, { name: '身份证号', type: 'text', value: '052653198288341831' }] },
    { id: 'B095', businessCode: '50015', businessName: '银行卡挂失凭证', category: '凭证类业务', difficulty: '初级', description: '客户办理银行卡挂失，柜员录入卡号与挂失凭证号。', reference: { cardNumber: '6225884698590231048', voucherNo: '2026061910743491' }, fields: [{ name: '卡号', type: 'text', value: '6225884698590231048' }, { name: '凭证号', type: 'text', value: '2026061910743491' }] },
    { id: 'B096', businessCode: '50016', businessName: '电子回单', category: '凭证类业务', difficulty: '中级', description: '客户申请打印电子回单，柜员录入回单编号与流水号。', reference: { receiptNumber: '2026010651992999', transactionId: '2026072609853725', amount: '6800' }, fields: [{ name: '回单编号', type: 'text', value: '2026010651992999' }, { name: '交易流水号', type: 'text', value: '2026072609853725' }, { name: '金额', type: 'text', value: '6800' }] },
    { id: 'B097', businessCode: '50017', businessName: '批量转账凭证', category: '凭证类业务', difficulty: '高级', description: '企业办理批量转账生成凭证，柜员录入批次与金额信息。', reference: { batchId: '2026060690337952', fromAccount: '2100718761465470011', totalCount: '50', totalAmount: '90778077' }, fields: [{ name: '批次号', type: 'text', value: '2026060690337952' }, { name: '转出账号', type: 'text', value: '2100718761465470011' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '90778077' }] },
    { id: 'B098', businessCode: '50018', businessName: '工资代发回单', category: '凭证类业务', difficulty: '高级', description: '企业工资代发完成后打印回单，柜员核对发放信息。', reference: { batchId: '2026121550362535', companyAccount: '6228488188321334984', totalCount: '35', totalAmount: '99890184' }, fields: [{ name: '批次号', type: 'text', value: '2026121550362535' }, { name: '企业账号', type: 'text', value: '6228488188321334984' }, { name: '发放人数', type: 'text', value: '35' }, { name: '发放总额', type: 'text', value: '99890184' }] },
    { id: 'B099', businessCode: '50019', businessName: '外汇汇款回单', category: '凭证类业务', difficulty: '高级', description: '客户办理跨境汇款后打印回单，柜员录入汇款要素。', reference: { transactionId: '2026011296971561', swiftCode: 'BOFAUS3N', usdAmount: '10000' }, fields: [{ name: '汇款流水号', type: 'text', value: '2026011296971561' }, { name: 'SWIFT代码', type: 'text', value: 'BOFAUS3N' }, { name: '美元金额', type: 'text', value: '10000' }] },
    { id: 'B100', businessCode: '50020', businessName: '贷款放款凭证', category: '凭证类业务', difficulty: '高级', description: '个人贷款审批通过后放款，柜员录入放款凭证要素。', reference: { loanAccount: '5193976518543133', accountNumber: '6228486505710454010', amount: '24732709', term: '36个月' }, fields: [{ name: '贷款账号', type: 'text', value: '5193976518543133' }, { name: '收款账号', type: 'text', value: '6228486505710454010' }, { name: '贷款金额', type: 'text', value: '24732709' }] },
    { id: 'B101', businessCode: '50021', businessName: '贷款还款回单', category: '凭证类业务', difficulty: '中级', description: '客户提前还款后打印回单，柜员录入还款信息。', reference: { transactionId: '2026081014780554', loanAccount: '5012082856240399', repayAmount: '19507669' }, fields: [{ name: '还款流水号', type: 'text', value: '2026081014780554' }, { name: '贷款账号', type: 'text', value: '5012082856240399' }, { name: '还款金额', type: 'text', value: '19507669' }] },
    { id: 'B102', businessCode: '50022', businessName: '社保缴费回单', category: '凭证类业务', difficulty: '中级', description: '个人缴纳社保后打印回单，柜员录入缴费信息。', reference: { transactionId: '2026072788014825', socialSecurityNo: '346721194599874000', amount: '1500' }, fields: [{ name: '缴费流水号', type: 'text', value: '2026072788014825' }, { name: '社保号', type: 'text', value: '346721194599874000' }, { name: '缴费金额', type: 'text', value: '1500' }] },
    { id: 'B103', businessCode: '50023', businessName: '税款缴纳回单', category: '凭证类业务', difficulty: '高级', description: '企业缴纳税款后打印回单，柜员录入缴税信息。', reference: { transactionId: '2026031217697071', companyAccount: '6226216894256031015', taxPeriod: '202607', amount: '35000' }, fields: [{ name: '缴税流水号', type: 'text', value: '2026031217697071' }, { name: '缴税账号', type: 'text', value: '6226216894256031015' }, { name: '税期', type: 'text', value: '202607' }, { name: '金额', type: 'text', value: '35000' }] },
    { id: 'B104', businessCode: '50024', businessName: '凭证补打', category: '凭证类业务', difficulty: '中级', description: '客户申请补打交易凭证，柜员录入原凭证号与流水号。', reference: { voucherNo: '2026031035343630', transactionId: '2026030717242463', amount: '3000' }, fields: [{ name: '原凭证号', type: 'text', value: '2026031035343630' }, { name: '交易流水号', type: 'text', value: '2026030717242463' }, { name: '金额', type: 'text', value: '3000' }] },
    { id: 'B105', businessCode: '50025', businessName: '存单挂失凭证', category: '凭证类业务', difficulty: '高级', description: '客户定期存单遗失办理挂失，柜员录入存单与凭证信息。', reference: { depositAccount: '8645175699579402', cardNumber: '6212266216426003956', voucherNo: '2026120232856892' }, fields: [{ name: '存单账号', type: 'text', value: '8645175699579402' }, { name: '卡号', type: 'text', value: '6212266216426003956' }, { name: '凭证号', type: 'text', value: '2026120232856892' }] },
    { id: 'B106', businessCode: '60001', businessName: '大额协定存款', category: '高级业务', difficulty: '高级', description: '企业办理协定存款，柜员录入企业账号与存款金额。', reference: { companyAccount: '6212269242207241026', amount: '61992287' }, fields: [{ name: '企业账号', type: 'text', value: '6212269242207241026' }, { name: '金额', type: 'text', value: '61992287' }] },
    { id: 'B107', businessCode: '60002', businessName: '大额协定存款', category: '高级业务', difficulty: '高级', description: '企业办理协定存款，柜员录入企业账号与存款金额。', reference: { companyAccount: '6225756822216129908', amount: '81544402' }, fields: [{ name: '企业账号', type: 'text', value: '6225756822216129908' }, { name: '金额', type: 'text', value: '81544402' }] },
    { id: 'B108', businessCode: '60003', businessName: '单位通知存款', category: '高级业务', difficulty: '高级', description: '单位办理七天通知存款，柜员录入账号与凭证要素。', reference: { accountNumber: '6225758174026964365', voucherNo: '2026061633095340', amount: '57766' }, fields: [{ name: '单位账号', type: 'text', value: '6225758174026964365' }, { name: '凭证号', type: 'text', value: '2026061633095340' }, { name: '金额', type: 'text', value: '57766' }] },
    { id: 'B109', businessCode: '60004', businessName: '单位通知存款', category: '高级业务', difficulty: '高级', description: '单位办理七天通知存款，柜员录入账号与凭证要素。', reference: { accountNumber: '2100921166707451877', voucherNo: '2026112742008790', amount: '38683507' }, fields: [{ name: '单位账号', type: 'text', value: '2100921166707451877' }, { name: '凭证号', type: 'text', value: '2026112742008790' }, { name: '金额', type: 'text', value: '38683507' }] },
    { id: 'B110', businessCode: '60005', businessName: '大额存单转让', category: '高级业务', difficulty: '高级', description: '客户将大额存单转让给他人，柜员录入存单与受让信息。', reference: { depositAccount: '3654605705743483', assigneeAccount: '6217001426838830982', amount: '96589432' }, fields: [{ name: '存单账号', type: 'text', value: '3654605705743483' }, { name: '受让账号', type: 'text', value: '6217001426838830982' }, { name: '金额', type: 'text', value: '96589432' }] },
    { id: 'B111', businessCode: '60006', businessName: '大额存单转让', category: '高级业务', difficulty: '高级', description: '客户将大额存单转让给他人，柜员录入存单与受让信息。', reference: { depositAccount: '4825873689450865', assigneeAccount: '6228485850952375692', amount: '19460462' }, fields: [{ name: '存单账号', type: 'text', value: '4825873689450865' }, { name: '受让账号', type: 'text', value: '6228485850952375692' }, { name: '金额', type: 'text', value: '19460462' }] },
    { id: 'B112', businessCode: '60007', businessName: '银行承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持银承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026061757039885', discounterAccount: '6226213976659666332', amount: '86594048' }, fields: [{ name: '汇票号码', type: 'text', value: '2026061757039885' }, { name: '贴现账号', type: 'text', value: '6226213976659666332' }, { name: '金额', type: 'text', value: '86594048' }] },
    { id: 'B113', businessCode: '60008', businessName: '银行承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持银承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026061908100453', discounterAccount: '6225884410045398335', amount: '12576401' }, fields: [{ name: '汇票号码', type: 'text', value: '2026061908100453' }, { name: '贴现账号', type: 'text', value: '6225884410045398335' }, { name: '金额', type: 'text', value: '12576401' }] },
    { id: 'B114', businessCode: '60009', businessName: '商业承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持商承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026090660917639', discounterAccount: '6225751922823715654', amount: '53718801' }, fields: [{ name: '汇票号码', type: 'text', value: '2026090660917639' }, { name: '贴现账号', type: 'text', value: '6225751922823715654' }, { name: '金额', type: 'text', value: '53718801' }] },
    { id: 'B115', businessCode: '60010', businessName: '商业承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持商承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026121812348112', discounterAccount: '6226218971469889583', amount: '30123150' }, fields: [{ name: '汇票号码', type: 'text', value: '2026121812348112' }, { name: '贴现账号', type: 'text', value: '6226218971469889583' }, { name: '金额', type: 'text', value: '30123150' }] },
    { id: 'B116', businessCode: '60011', businessName: '票据转贴现', category: '高级业务', difficulty: '高级', description: '银行之间办理票据转贴现，柜员录入票据信息。', reference: { billNumber: '2026091872075308', fromAccount: '6226214087239374709', amount: '72287499' }, fields: [{ name: '票据号码', type: 'text', value: '2026091872075308' }, { name: '转出账号', type: 'text', value: '6226214087239374709' }, { name: '金额', type: 'text', value: '72287499' }] },
    { id: 'B117', businessCode: '60012', businessName: '票据转贴现', category: '高级业务', difficulty: '高级', description: '银行之间办理票据转贴现，柜员录入票据信息。', reference: { billNumber: '2026082078251320', fromAccount: '1100694412404831055', amount: '52181225' }, fields: [{ name: '票据号码', type: 'text', value: '2026082078251320' }, { name: '转出账号', type: 'text', value: '1100694412404831055' }, { name: '金额', type: 'text', value: '52181225' }] },
    { id: 'B118', businessCode: '60013', businessName: '票据质押', category: '高级业务', difficulty: '高级', description: '企业以票据质押融资，柜员录入质押要素。', reference: { billNumber: '2026010131424985', pledgeAccount: '6222005073562708202', amount: '37417855' }, fields: [{ name: '票据号码', type: 'text', value: '2026010131424985' }, { name: '质押账号', type: 'text', value: '6222005073562708202' }, { name: '金额', type: 'text', value: '37417855' }] },
    { id: 'B119', businessCode: '60014', businessName: '票据质押', category: '高级业务', difficulty: '高级', description: '企业以票据质押融资，柜员录入质押要素。', reference: { billNumber: '2026022430570910', pledgeAccount: '6225882689630855765', amount: '91544716' }, fields: [{ name: '票据号码', type: 'text', value: '2026022430570910' }, { name: '质押账号', type: 'text', value: '6225882689630855765' }, { name: '金额', type: 'text', value: '91544716' }] },
    { id: 'B120', businessCode: '60015', businessName: '出口信用证', category: '高级业务', difficulty: '高级', description: '企业出口收汇凭信用证结算，柜员录入信用证要素。', reference: { letterCreditNo: '2026061809958237', beneficiaryAccount: '6225886516168058551', amount: '13178076' }, fields: [{ name: '信用证号', type: 'text', value: '2026061809958237' }, { name: '受益人账号', type: 'text', value: '6225886516168058551' }, { name: '金额', type: 'text', value: '13178076' }] },
    { id: 'B121', businessCode: '60016', businessName: '出口信用证', category: '高级业务', difficulty: '高级', description: '企业出口收汇凭信用证结算，柜员录入信用证要素。', reference: { letterCreditNo: '2026071536644769', beneficiaryAccount: '6222002708087292504', amount: '35217059' }, fields: [{ name: '信用证号', type: 'text', value: '2026071536644769' }, { name: '受益人账号', type: 'text', value: '6222002708087292504' }, { name: '金额', type: 'text', value: '35217059' }] },
    { id: 'B122', businessCode: '60017', businessName: '进口信用证', category: '高级业务', difficulty: '高级', description: '企业进口开立信用证，柜员录入开证要素。', reference: { letterCreditNo: '2026010303887933', issuingAccount: '6217004431775770941', amount: '1980534' }, fields: [{ name: '信用证号', type: 'text', value: '2026010303887933' }, { name: '开证账号', type: 'text', value: '6217004431775770941' }, { name: '金额', type: 'text', value: '1980534' }] },
    { id: 'B123', businessCode: '60018', businessName: '进口信用证', category: '高级业务', difficulty: '高级', description: '企业进口开立信用证，柜员录入开证要素。', reference: { letterCreditNo: '2026052422397933', issuingAccount: '6226216863711570545', amount: '29916443' }, fields: [{ name: '信用证号', type: 'text', value: '2026052422397933' }, { name: '开证账号', type: 'text', value: '6226216863711570545' }, { name: '金额', type: 'text', value: '29916443' }] },
    { id: 'B124', businessCode: '60019', businessName: '跟单托收', category: '高级业务', difficulty: '高级', description: '企业办理出口跟单托收，柜员录入托收要素。', reference: { collectionNo: '2026041933881690', payeeAccount: '6216619510517216690', amount: '23808239' }, fields: [{ name: '托收号', type: 'text', value: '2026041933881690' }, { name: '收款账号', type: 'text', value: '6216619510517216690' }, { name: '金额', type: 'text', value: '23808239' }] },
    { id: 'B125', businessCode: '60020', businessName: '跟单托收', category: '高级业务', difficulty: '高级', description: '企业办理出口跟单托收，柜员录入托收要素。', reference: { collectionNo: '2026011133742240', payeeAccount: '6222001595747195099', amount: '33240256' }, fields: [{ name: '托收号', type: 'text', value: '2026011133742240' }, { name: '收款账号', type: 'text', value: '6222001595747195099' }, { name: '金额', type: 'text', value: '33240256' }] },
    { id: 'B126', businessCode: '60021', businessName: '光票托收', category: '高级业务', difficulty: '高级', description: '客户办理光票托收业务，柜员录入托收信息。', reference: { collectionNo: '2026022536401427', payeeAccount: '6226210201384201450', amount: '9114520' }, fields: [{ name: '托收号', type: 'text', value: '2026022536401427' }, { name: '收款账号', type: 'text', value: '6226210201384201450' }, { name: '金额', type: 'text', value: '9114520' }] },
    { id: 'B127', businessCode: '60022', businessName: '光票托收', category: '高级业务', difficulty: '高级', description: '客户办理光票托收业务，柜员录入托收信息。', reference: { collectionNo: '2026120945875948', payeeAccount: '6225887927783671679', amount: '19834281' }, fields: [{ name: '托收号', type: 'text', value: '2026120945875948' }, { name: '收款账号', type: 'text', value: '6225887927783671679' }, { name: '金额', type: 'text', value: '19834281' }] },
    { id: 'B128', businessCode: '60023', businessName: '银行保函', category: '高级业务', difficulty: '高级', description: '企业申请银行保函，柜员录入保函要素。', reference: { guaranteeNo: '2026071553087104', applicantAccount: '6225883826831363103', amount: '44551077' }, fields: [{ name: '保函编号', type: 'text', value: '2026071553087104' }, { name: '申请人账号', type: 'text', value: '6225883826831363103' }, { name: '金额', type: 'text', value: '44551077' }] },
    { id: 'B129', businessCode: '60024', businessName: '银行保函', category: '高级业务', difficulty: '高级', description: '企业申请银行保函，柜员录入保函要素。', reference: { guaranteeNo: '2026122345905120', applicantAccount: '6212261187570511216', amount: '84705924' }, fields: [{ name: '保函编号', type: 'text', value: '2026122345905120' }, { name: '申请人账号', type: 'text', value: '6212261187570511216' }, { name: '金额', type: 'text', value: '84705924' }] },
    { id: 'B130', businessCode: '60025', businessName: '履约保函', category: '高级业务', difficulty: '高级', description: '企业申请履约保函，柜员录入保函要素。', reference: { guaranteeNo: '2026102342135602', applicantAccount: '6222026486826001039', amount: '99655147' }, fields: [{ name: '保函编号', type: 'text', value: '2026102342135602' }, { name: '申请人账号', type: 'text', value: '6222026486826001039' }, { name: '金额', type: 'text', value: '99655147' }] },
    { id: 'B131', businessCode: '60026', businessName: '履约保函', category: '高级业务', difficulty: '高级', description: '企业申请履约保函，柜员录入保函要素。', reference: { guaranteeNo: '2026080809526015', applicantAccount: '6222003403886453403', amount: '6589285' }, fields: [{ name: '保函编号', type: 'text', value: '2026080809526015' }, { name: '申请人账号', type: 'text', value: '6222003403886453403' }, { name: '金额', type: 'text', value: '6589285' }] },
    { id: 'B132', businessCode: '60027', businessName: '结汇', category: '高级业务', difficulty: '高级', description: '客户将外汇结汇为人民币，柜员录入结汇要素。', reference: { settleNo: '2026092773091798', accountNumber: '6216616258662608518', usdAmount: '26481497', cnyAmount: '89022524' }, fields: [{ name: '结汇流水号', type: 'text', value: '2026092773091798' }, { name: '账号', type: 'text', value: '6216616258662608518' }, { name: '美元金额', type: 'text', value: '26481497' }, { name: '人民币金额', type: 'text', value: '89022524' }] },
    { id: 'B133', businessCode: '60028', businessName: '结汇', category: '高级业务', difficulty: '高级', description: '客户将外汇结汇为人民币，柜员录入结汇要素。', reference: { settleNo: '2026022217561451', accountNumber: '6217009274195150541', usdAmount: '11824867', cnyAmount: '33057391' }, fields: [{ name: '结汇流水号', type: 'text', value: '2026022217561451' }, { name: '账号', type: 'text', value: '6217009274195150541' }, { name: '美元金额', type: 'text', value: '11824867' }, { name: '人民币金额', type: 'text', value: '33057391' }] },
    { id: 'B134', businessCode: '60029', businessName: '售汇', category: '高级业务', difficulty: '高级', description: '客户购汇用于境外支付，柜员录入售汇要素。', reference: { sellNo: '2026021310161385', accountNumber: '6216613264687667441', usdAmount: '62605920', cnyAmount: '80822299' }, fields: [{ name: '售汇流水号', type: 'text', value: '2026021310161385' }, { name: '账号', type: 'text', value: '6216613264687667441' }, { name: '美元金额', type: 'text', value: '62605920' }, { name: '人民币金额', type: 'text', value: '80822299' }] },
    { id: 'B135', businessCode: '60030', businessName: '售汇', category: '高级业务', difficulty: '高级', description: '客户购汇用于境外支付，柜员录入售汇要素。', reference: { sellNo: '2026041696377639', accountNumber: '6217000690611527401', usdAmount: '84377205', cnyAmount: '26354460' }, fields: [{ name: '售汇流水号', type: 'text', value: '2026041696377639' }, { name: '账号', type: 'text', value: '6217000690611527401' }, { name: '美元金额', type: 'text', value: '84377205' }, { name: '人民币金额', type: 'text', value: '26354460' }] },
    { id: 'B136', businessCode: '60031', businessName: '出口收汇', category: '高级业务', difficulty: '高级', description: '企业出口货款到账办理入账，柜员录入收汇要素。', reference: { remitNo: '2026092111638045', receivingAccount: '6228488590012089167', amount: '46667226' }, fields: [{ name: '收汇流水号', type: 'text', value: '2026092111638045' }, { name: '收汇账号', type: 'text', value: '6228488590012089167' }, { name: '金额', type: 'text', value: '46667226' }] },
    { id: 'B137', businessCode: '60032', businessName: '出口收汇', category: '高级业务', difficulty: '高级', description: '企业出口货款到账办理入账，柜员录入收汇要素。', reference: { remitNo: '2026110222436186', receivingAccount: '6222027663560510412', amount: '30613190' }, fields: [{ name: '收汇流水号', type: 'text', value: '2026110222436186' }, { name: '收汇账号', type: 'text', value: '6222027663560510412' }, { name: '金额', type: 'text', value: '30613190' }] },
    { id: 'B138', businessCode: '60033', businessName: '进口付汇', category: '高级业务', difficulty: '高级', description: '企业进口对外付汇，柜员录入付汇要素。', reference: { remitNo: '2026021263852226', payingAccount: '6212267844506829195', amount: '95789040' }, fields: [{ name: '付汇流水号', type: 'text', value: '2026021263852226' }, { name: '付汇账号', type: 'text', value: '6212267844506829195' }, { name: '金额', type: 'text', value: '95789040' }] },
    { id: 'B139', businessCode: '60034', businessName: '进口付汇', category: '高级业务', difficulty: '高级', description: '企业进口对外付汇，柜员录入付汇要素。', reference: { remitNo: '2026021818325169', payingAccount: '6228484165285360670', amount: '8325669' }, fields: [{ name: '付汇流水号', type: 'text', value: '2026021818325169' }, { name: '付汇账号', type: 'text', value: '6228484165285360670' }, { name: '金额', type: 'text', value: '8325669' }] },
    { id: 'B140', businessCode: '60035', businessName: '跨境人民币结算', category: '高级业务', difficulty: '高级', description: '企业办理跨境人民币结算，柜员录入结算要素。', reference: { settleNo: '2026101211687730', settlementAccount: '6226214731898381436', amount: '38047804' }, fields: [{ name: '结算流水号', type: 'text', value: '2026101211687730' }, { name: '结算账号', type: 'text', value: '6226214731898381436' }, { name: '金额', type: 'text', value: '38047804' }] },
    { id: 'B141', businessCode: '60036', businessName: '跨境人民币结算', category: '高级业务', difficulty: '高级', description: '企业办理跨境人民币结算，柜员录入结算要素。', reference: { settleNo: '2026021373967539', settlementAccount: '6226217986576476174', amount: '65410918' }, fields: [{ name: '结算流水号', type: 'text', value: '2026021373967539' }, { name: '结算账号', type: 'text', value: '6226217986576476174' }, { name: '金额', type: 'text', value: '65410918' }] },
    { id: 'B142', businessCode: '60037', businessName: '远期结售汇', category: '高级业务', difficulty: '高级', description: '企业与银行签订远期结售汇合约，柜员录入合约要素。', reference: { swapNo: '2026040776167673', accountNumber: '6226215155765565211', amount: '86936174' }, fields: [{ name: '远期编号', type: 'text', value: '2026040776167673' }, { name: '账号', type: 'text', value: '6226215155765565211' }, { name: '金额', type: 'text', value: '86936174' }] },
    { id: 'B143', businessCode: '60038', businessName: '远期结售汇', category: '高级业务', difficulty: '高级', description: '企业与银行签订远期结售汇合约，柜员录入合约要素。', reference: { swapNo: '2026012598856557', accountNumber: '6225759581621882678', amount: '53233821' }, fields: [{ name: '远期编号', type: 'text', value: '2026012598856557' }, { name: '账号', type: 'text', value: '6225759581621882678' }, { name: '金额', type: 'text', value: '53233821' }] },
    { id: 'B144', businessCode: '60039', businessName: '外汇期权', category: '高级业务', difficulty: '高级', description: '企业买入外汇期权，柜员录入期权要素。', reference: { optionNo: '2026041266333172', accountNumber: '6217002673238616227', amount: '47003356' }, fields: [{ name: '期权编号', type: 'text', value: '2026041266333172' }, { name: '账号', type: 'text', value: '6217002673238616227' }, { name: '金额', type: 'text', value: '47003356' }] },
    { id: 'B145', businessCode: '60040', businessName: '外汇期权', category: '高级业务', difficulty: '高级', description: '企业买入外汇期权，柜员录入期权要素。', reference: { optionNo: '2026050527646664', accountNumber: '6222002389480394724', amount: '54947773' }, fields: [{ name: '期权编号', type: 'text', value: '2026050527646664' }, { name: '账号', type: 'text', value: '6222002389480394724' }, { name: '金额', type: 'text', value: '54947773' }] },
    { id: 'B146', businessCode: '60041', businessName: '批量代发工资', category: '高级业务', difficulty: '高级', description: '企业批量代发工资，柜员录入批次与金额信息。', reference: { batchId: '2026010691900216', companyAccount: '6228489469579116334', totalCount: '34', totalAmount: '40441630' }, fields: [{ name: '批次号', type: 'text', value: '2026010691900216' }, { name: '企业账号', type: 'text', value: '6228489469579116334' }, { name: '总笔数', type: 'text', value: '34' }, { name: '总金额', type: 'text', value: '40441630' }] },
    { id: 'B147', businessCode: '60042', businessName: '批量代发工资', category: '高级业务', difficulty: '高级', description: '企业批量代发工资，柜员录入批次与金额信息。', reference: { batchId: '2026012488027945', companyAccount: '6216610311276881660', totalCount: '50', totalAmount: '12199584' }, fields: [{ name: '批次号', type: 'text', value: '2026012488027945' }, { name: '企业账号', type: 'text', value: '6216610311276881660' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '12199584' }] },
    { id: 'B148', businessCode: '60043', businessName: '批量代扣', category: '高级业务', difficulty: '高级', description: '企业委托银行批量代扣，柜员录入批次信息。', reference: { batchId: '2026021795216385', companyAccount: '6216619124663575733', totalCount: '11', totalAmount: '98977900' }, fields: [{ name: '批次号', type: 'text', value: '2026021795216385' }, { name: '企业账号', type: 'text', value: '6216619124663575733' }, { name: '总笔数', type: 'text', value: '11' }, { name: '总金额', type: 'text', value: '98977900' }] },
    { id: 'B149', businessCode: '60044', businessName: '批量代扣', category: '高级业务', difficulty: '高级', description: '企业委托银行批量代扣，柜员录入批次信息。', reference: { batchId: '2026011634861768', companyAccount: '6217005486382094159', totalCount: '12', totalAmount: '87079418' }, fields: [{ name: '批次号', type: 'text', value: '2026011634861768' }, { name: '企业账号', type: 'text', value: '6217005486382094159' }, { name: '总笔数', type: 'text', value: '12' }, { name: '总金额', type: 'text', value: '87079418' }] },
    { id: 'B150', businessCode: '60045', businessName: '银企直连转账', category: '高级业务', difficulty: '高级', description: '企业通过银企直连发起大额转账，柜员核对划款要素。', reference: { transferNo: '2026032391520745', transferAccount: '6222024940066771091', amount: '71878059' }, fields: [{ name: '划款流水号', type: 'text', value: '2026032391520745' }, { name: '划款账号', type: 'text', value: '6222024940066771091' }, { name: '金额', type: 'text', value: '71878059' }] },
    { id: 'B151', businessCode: '60046', businessName: '银企直连转账', category: '高级业务', difficulty: '高级', description: '企业通过银企直连发起大额转账，柜员核对划款要素。', reference: { transferNo: '2026121313515391', transferAccount: '6212262670597914850', amount: '89518975' }, fields: [{ name: '划款流水号', type: 'text', value: '2026121313515391' }, { name: '划款账号', type: 'text', value: '6212262670597914850' }, { name: '金额', type: 'text', value: '89518975' }] },
    { id: 'B152', businessCode: '60047', businessName: '大额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过大额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026082253629628', payeeAccount: '6216614291925103979', amount: '8258718' }, fields: [{ name: '支付流水号', type: 'text', value: '2026082253629628' }, { name: '收款账号', type: 'text', value: '6216614291925103979' }, { name: '金额', type: 'text', value: '8258718' }] },
    { id: 'B153', businessCode: '60048', businessName: '大额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过大额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026102242784307', payeeAccount: '6226215776755880664', amount: '48616870' }, fields: [{ name: '支付流水号', type: 'text', value: '2026102242784307' }, { name: '收款账号', type: 'text', value: '6226215776755880664' }, { name: '金额', type: 'text', value: '48616870' }] },
    { id: 'B154', businessCode: '60049', businessName: '小额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过小额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026012251950831', payeeAccount: '0200026686971873834', amount: '40501854' }, fields: [{ name: '支付流水号', type: 'text', value: '2026012251950831' }, { name: '收款账号', type: 'text', value: '0200026686971873834' }, { name: '金额', type: 'text', value: '40501854' }] },
    { id: 'B155', businessCode: '60050', businessName: '小额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过小额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026121136902367', payeeAccount: '6222008759452832998', amount: '77339140' }, fields: [{ name: '支付流水号', type: 'text', value: '2026121136902367' }, { name: '收款账号', type: 'text', value: '6222008759452832998' }, { name: '金额', type: 'text', value: '77339140' }] },
    { id: 'B156', businessCode: '60051', businessName: '同城票据交换', category: '高级业务', difficulty: '高级', description: '企业票据通过同城交换清算，柜员录入交换要素。', reference: { exchangeNo: '2026030657248457', payeeAccount: '6212266728814879904', amount: '76619380' }, fields: [{ name: '交换流水号', type: 'text', value: '2026030657248457' }, { name: '收款账号', type: 'text', value: '6212266728814879904' }, { name: '金额', type: 'text', value: '76619380' }] },
    { id: 'B157', businessCode: '60052', businessName: '同城票据交换', category: '高级业务', difficulty: '高级', description: '企业票据通过同城交换清算，柜员录入交换要素。', reference: { exchangeNo: '2026050979779730', payeeAccount: '6217001324866702845', amount: '37770665' }, fields: [{ name: '交换流水号', type: 'text', value: '2026050979779730' }, { name: '收款账号', type: 'text', value: '6217001324866702845' }, { name: '金额', type: 'text', value: '37770665' }] },
    { id: 'B158', businessCode: '60053', businessName: '集中代收付', category: '高级业务', difficulty: '高级', description: '单位委托银行集中代收付，柜员录入批次信息。', reference: { batchId: '2026080499066991', accountNumber: '6212262083765773753', totalCount: '64', totalAmount: '97923747' }, fields: [{ name: '批次号', type: 'text', value: '2026080499066991' }, { name: '单位账号', type: 'text', value: '6212262083765773753' }, { name: '总笔数', type: 'text', value: '64' }, { name: '总金额', type: 'text', value: '97923747' }] },
    { id: 'B159', businessCode: '60054', businessName: '集中代收付', category: '高级业务', difficulty: '高级', description: '单位委托银行集中代收付，柜员录入批次信息。', reference: { batchId: '2026041456681396', accountNumber: '6222003804031797752', totalCount: '54', totalAmount: '67420125' }, fields: [{ name: '批次号', type: 'text', value: '2026041456681396' }, { name: '单位账号', type: 'text', value: '6222003804031797752' }, { name: '总笔数', type: 'text', value: '54' }, { name: '总金额', type: 'text', value: '67420125' }] },
    { id: 'B160', businessCode: '60055', businessName: '财政集中支付', category: '高级业务', difficulty: '高级', description: '财政资金集中支付，柜员录入支付凭证要素。', reference: { paymentNo: '2026071002653007', budgetAccount: '6225882623125271147', amount: '71529619' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026071002653007' }, { name: '预算单位账号', type: 'text', value: '6225882623125271147' }, { name: '金额', type: 'text', value: '71529619' }] },
    { id: 'B161', businessCode: '60056', businessName: '财政集中支付', category: '高级业务', difficulty: '高级', description: '财政资金集中支付，柜员录入支付凭证要素。', reference: { paymentNo: '2026080522547419', budgetAccount: '0201108538029824535', amount: '90661547' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026080522547419' }, { name: '预算单位账号', type: 'text', value: '0201108538029824535' }, { name: '金额', type: 'text', value: '90661547' }] },
    { id: 'B162', businessCode: '60057', businessName: '国库集中支付', category: '高级业务', difficulty: '高级', description: '国库资金集中支付，柜员录入支付要素。', reference: { paymentNo: '2026060607108806', budgetAccount: '6228486633646673527', amount: '77522530' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026060607108806' }, { name: '预算单位账号', type: 'text', value: '6228486633646673527' }, { name: '金额', type: 'text', value: '77522530' }] },
    { id: 'B163', businessCode: '60058', businessName: '国库集中支付', category: '高级业务', difficulty: '高级', description: '国库资金集中支付，柜员录入支付要素。', reference: { paymentNo: '2026031273073297', budgetAccount: '6225756484586747551', amount: '49595752' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026031273073297' }, { name: '预算单位账号', type: 'text', value: '6225756484586747551' }, { name: '金额', type: 'text', value: '49595752' }] },
    { id: 'B164', businessCode: '60059', businessName: '现金管理池归集', category: '高级业务', difficulty: '高级', description: '集团资金通过现金管理池归集，柜员录入归集要素。', reference: { fundPoolNo: '2026071833959518', groupAccount: '6225756622251201137', subAccount: '6222003939553016460', amount: '53880272' }, fields: [{ name: '归集流水号', type: 'text', value: '2026071833959518' }, { name: '集团账号', type: 'text', value: '6225756622251201137' }, { name: '下挂账号', type: 'text', value: '6222003939553016460' }, { name: '金额', type: 'text', value: '53880272' }] },
    { id: 'B165', businessCode: '60060', businessName: '现金管理池归集', category: '高级业务', difficulty: '高级', description: '集团资金通过现金管理池归集，柜员录入归集要素。', reference: { fundPoolNo: '2026011211864125', groupAccount: '6222008057156008456', subAccount: '2100701927387895386', amount: '83960436' }, fields: [{ name: '归集流水号', type: 'text', value: '2026011211864125' }, { name: '集团账号', type: 'text', value: '6222008057156008456' }, { name: '下挂账号', type: 'text', value: '2100701927387895386' }, { name: '金额', type: 'text', value: '83960436' }] },
    { id: 'B166', businessCode: '60061', businessName: '集团资金归集', category: '高级业务', difficulty: '高级', description: '集团下属单位资金上划，柜员录入归集要素。', reference: { fundPoolNo: '2026071610002342', groupAccount: '6216615234701439653', amount: '19690619' }, fields: [{ name: '归集流水号', type: 'text', value: '2026071610002342' }, { name: '集团账号', type: 'text', value: '6216615234701439653' }, { name: '金额', type: 'text', value: '19690619' }] },
    { id: 'B167', businessCode: '60062', businessName: '集团资金归集', category: '高级业务', difficulty: '高级', description: '集团下属单位资金上划，柜员录入归集要素。', reference: { fundPoolNo: '2026042175876318', groupAccount: '6226215993017780075', amount: '75739228' }, fields: [{ name: '归集流水号', type: 'text', value: '2026042175876318' }, { name: '集团账号', type: 'text', value: '6226215993017780075' }, { name: '金额', type: 'text', value: '75739228' }] },
    { id: 'B168', businessCode: '60063', businessName: '法人透支', category: '高级业务', difficulty: '高级', description: '企业法人账户透支，柜员录入透支要素。', reference: { overdraftAccount: '6222026152792884226', amount: '89501048', overdraftLimit: '27865104' }, fields: [{ name: '透支账号', type: 'text', value: '6222026152792884226' }, { name: '金额', type: 'text', value: '89501048' }, { name: '透支额度', type: 'text', value: '27865104' }] },
    { id: 'B169', businessCode: '60064', businessName: '法人透支', category: '高级业务', difficulty: '高级', description: '企业法人账户透支，柜员录入透支要素。', reference: { overdraftAccount: '6222024102194533386', amount: '34372430', overdraftLimit: '12043766' }, fields: [{ name: '透支账号', type: 'text', value: '6222024102194533386' }, { name: '金额', type: 'text', value: '34372430' }, { name: '透支额度', type: 'text', value: '12043766' }] },
    { id: 'B170', businessCode: '60065', businessName: '同业存放', category: '高级业务', difficulty: '高级', description: '他行资金存放本行，柜员录入同业要素。', reference: { interbankAccount: '6222023328519463766', amount: '90121299' }, fields: [{ name: '同业账号', type: 'text', value: '6222023328519463766' }, { name: '金额', type: 'text', value: '90121299' }] },
    { id: 'B171', businessCode: '60066', businessName: '同业存放', category: '高级业务', difficulty: '高级', description: '他行资金存放本行，柜员录入同业要素。', reference: { interbankAccount: '6212269351169104989', amount: '86201146' }, fields: [{ name: '同业账号', type: 'text', value: '6212269351169104989' }, { name: '金额', type: 'text', value: '86201146' }] },
    { id: 'B172', businessCode: '60067', businessName: '存放同业', category: '高级业务', difficulty: '高级', description: '本行资金存放他行，柜员录入同业要素。', reference: { interbankAccount: '6225885617539340057', amount: '89334337' }, fields: [{ name: '存放账号', type: 'text', value: '6225885617539340057' }, { name: '金额', type: 'text', value: '89334337' }] },
    { id: 'B173', businessCode: '60068', businessName: '存放同业', category: '高级业务', difficulty: '高级', description: '本行资金存放他行，柜员录入同业要素。', reference: { interbankAccount: '6225883125827614698', amount: '76549605' }, fields: [{ name: '存放账号', type: 'text', value: '6225883125827614698' }, { name: '金额', type: 'text', value: '76549605' }] },
    { id: 'B174', businessCode: '60069', businessName: '同业拆借', category: '高级业务', difficulty: '高级', description: '银行间拆借资金，柜员录入拆借要素。', reference: { borrowingNo: '2026031925570500', interbankAccount: '6216611166707446536', amount: '54243316' }, fields: [{ name: '拆借流水号', type: 'text', value: '2026031925570500' }, { name: '拆借账号', type: 'text', value: '6216611166707446536' }, { name: '金额', type: 'text', value: '54243316' }] },
    { id: 'B175', businessCode: '60070', businessName: '同业拆借', category: '高级业务', difficulty: '高级', description: '银行间拆借资金，柜员录入拆借要素。', reference: { borrowingNo: '2026081549641330', interbankAccount: '6226211669156794440', amount: '26281927' }, fields: [{ name: '拆借流水号', type: 'text', value: '2026081549641330' }, { name: '拆借账号', type: 'text', value: '6226211669156794440' }, { name: '金额', type: 'text', value: '26281927' }] },
    { id: 'B176', businessCode: '60071', businessName: '债券买入', category: '高级业务', difficulty: '高级', description: '银行间市场买入债券，柜员录入债券要素。', reference: { bondNo: '2026110872611761', fundAccount: '6228487251965967781', amount: '90948553' }, fields: [{ name: '债券托管号', type: 'text', value: '2026110872611761' }, { name: '资金账号', type: 'text', value: '6228487251965967781' }, { name: '金额', type: 'text', value: '90948553' }] },
    { id: 'B177', businessCode: '60072', businessName: '债券买入', category: '高级业务', difficulty: '高级', description: '银行间市场买入债券，柜员录入债券要素。', reference: { bondNo: '2026021505933534', fundAccount: '6216610140273473365', amount: '53159541' }, fields: [{ name: '债券托管号', type: 'text', value: '2026021505933534' }, { name: '资金账号', type: 'text', value: '6216610140273473365' }, { name: '金额', type: 'text', value: '53159541' }] },
    { id: 'B178', businessCode: '60073', businessName: '债券卖出', category: '高级业务', difficulty: '高级', description: '银行间市场卖出债券，柜员录入债券要素。', reference: { bondNo: '2026032686740441', fundAccount: '6222024170880335341', amount: '68174892' }, fields: [{ name: '债券托管号', type: 'text', value: '2026032686740441' }, { name: '资金账号', type: 'text', value: '6222024170880335341' }, { name: '金额', type: 'text', value: '68174892' }] },
    { id: 'B179', businessCode: '60074', businessName: '债券卖出', category: '高级业务', difficulty: '高级', description: '银行间市场卖出债券，柜员录入债券要素。', reference: { bondNo: '2026061430932086', fundAccount: '6222026557729081136', amount: '13520167' }, fields: [{ name: '债券托管号', type: 'text', value: '2026061430932086' }, { name: '资金账号', type: 'text', value: '6222026557729081136' }, { name: '金额', type: 'text', value: '13520167' }] },
    { id: 'B180', businessCode: '60075', businessName: '债券回购', category: '高级业务', difficulty: '高级', description: '银行间债券质押式回购，柜员录入回购要素。', reference: { repoNo: '2026050523847468', fundAccount: '1100628704406522303', amount: '77024966' }, fields: [{ name: '回购编号', type: 'text', value: '2026050523847468' }, { name: '资金账号', type: 'text', value: '1100628704406522303' }, { name: '金额', type: 'text', value: '77024966' }] },
    { id: 'B181', businessCode: '60076', businessName: '债券回购', category: '高级业务', difficulty: '高级', description: '银行间债券质押式回购，柜员录入回购要素。', reference: { repoNo: '2026021618741040', fundAccount: '6217002925771790011', amount: '51923685' }, fields: [{ name: '回购编号', type: 'text', value: '2026021618741040' }, { name: '资金账号', type: 'text', value: '6217002925771790011' }, { name: '金额', type: 'text', value: '51923685' }] },
    { id: 'B182', businessCode: '60077', businessName: '基金专户划款', category: '高级业务', difficulty: '高级', description: '基金专户资金划转，柜员录入划款要素。', reference: { transferNo: '2026010911338162', custodianAccount: '6228480317469701682', amount: '12315937' }, fields: [{ name: '划款流水号', type: 'text', value: '2026010911338162' }, { name: '托管账号', type: 'text', value: '6228480317469701682' }, { name: '金额', type: 'text', value: '12315937' }] },
    { id: 'B183', businessCode: '60078', businessName: '基金专户划款', category: '高级业务', difficulty: '高级', description: '基金专户资金划转，柜员录入划款要素。', reference: { transferNo: '2026052480917368', custodianAccount: '6217001548574590718', amount: '29911301' }, fields: [{ name: '划款流水号', type: 'text', value: '2026052480917368' }, { name: '托管账号', type: 'text', value: '6217001548574590718' }, { name: '金额', type: 'text', value: '29911301' }] },
    { id: 'B184', businessCode: '60079', businessName: '理财转让', category: '高级业务', difficulty: '高级', description: '客户转让持有的理财产品，柜员录入转让要素。', reference: { assignNo: '2026090708348175', fromAccount: '6228483779538943081', amount: '87310661' }, fields: [{ name: '转让编号', type: 'text', value: '2026090708348175' }, { name: '转出账号', type: 'text', value: '6228483779538943081' }, { name: '金额', type: 'text', value: '87310661' }] },
    { id: 'B185', businessCode: '60080', businessName: '理财转让', category: '高级业务', difficulty: '高级', description: '客户转让持有的理财产品，柜员录入转让要素。', reference: { assignNo: '2026082355783586', fromAccount: '6216619656175477395', amount: '60872200' }, fields: [{ name: '转让编号', type: 'text', value: '2026082355783586' }, { name: '转出账号', type: 'text', value: '6216619656175477395' }, { name: '金额', type: 'text', value: '60872200' }] },
    { id: 'B186', businessCode: '60081', businessName: '大额理财申购', category: '高级业务', difficulty: '高级', description: '客户大额申购理财产品，柜员录入申购要素。', reference: { purchaseNo: '2026022046048082', accountNumber: '6222028286784793488', amount: '52779903' }, fields: [{ name: '申购流水号', type: 'text', value: '2026022046048082' }, { name: '账号', type: 'text', value: '6222028286784793488' }, { name: '金额', type: 'text', value: '52779903' }] },
    { id: 'B187', businessCode: '60082', businessName: '大额理财申购', category: '高级业务', difficulty: '高级', description: '客户大额申购理财产品，柜员录入申购要素。', reference: { purchaseNo: '2026052066552280', accountNumber: '6212267286772163364', amount: '37293120' }, fields: [{ name: '申购流水号', type: 'text', value: '2026052066552280' }, { name: '账号', type: 'text', value: '6212267286772163364' }, { name: '金额', type: 'text', value: '37293120' }] },
    { id: 'B188', businessCode: '60083', businessName: '信托划款', category: '高级业务', difficulty: '高级', description: '信托计划资金划付，柜员录入划款要素。', reference: { transferNo: '2026010626171902', trustAccount: '6225756946201025241', amount: '18634861' }, fields: [{ name: '划款流水号', type: 'text', value: '2026010626171902' }, { name: '信托账号', type: 'text', value: '6225756946201025241' }, { name: '金额', type: 'text', value: '18634861' }] },
    { id: 'B189', businessCode: '60084', businessName: '信托划款', category: '高级业务', difficulty: '高级', description: '信托计划资金划付，柜员录入划款要素。', reference: { transferNo: '2026112623268437', trustAccount: '6225881932923425123', amount: '19042120' }, fields: [{ name: '划款流水号', type: 'text', value: '2026112623268437' }, { name: '信托账号', type: 'text', value: '6225881932923425123' }, { name: '金额', type: 'text', value: '19042120' }] },
    { id: 'B190', businessCode: '60085', businessName: '保证金存入', category: '高级业务', difficulty: '高级', description: '客户存入保证金，柜员录入保证金要素。', reference: { marginAccount: '3100343084777357230', amount: '30047103', voucherNo: '2026010859891466' }, fields: [{ name: '保证金账号', type: 'text', value: '3100343084777357230' }, { name: '金额', type: 'text', value: '30047103' }, { name: '凭证号', type: 'text', value: '2026010859891466' }] },
    { id: 'B191', businessCode: '60086', businessName: '保证金存入', category: '高级业务', difficulty: '高级', description: '客户存入保证金，柜员录入保证金要素。', reference: { marginAccount: '6222009398878624744', amount: '2224994', voucherNo: '2026121705371457' }, fields: [{ name: '保证金账号', type: 'text', value: '6222009398878624744' }, { name: '金额', type: 'text', value: '2224994' }, { name: '凭证号', type: 'text', value: '2026121705371457' }] },
    { id: 'B192', businessCode: '60087', businessName: '保证金退还', category: '高级业务', difficulty: '高级', description: '业务完结退还保证金，柜员录入退还要素。', reference: { marginAccount: '2100809026193811182', amount: '12313340', voucherNo: '2026071179756162' }, fields: [{ name: '保证金账号', type: 'text', value: '2100809026193811182' }, { name: '金额', type: 'text', value: '12313340' }, { name: '凭证号', type: 'text', value: '2026071179756162' }] },
    { id: 'B193', businessCode: '60088', businessName: '保证金退还', category: '高级业务', difficulty: '高级', description: '业务完结退还保证金，柜员录入退还要素。', reference: { marginAccount: '3100555895757359558', amount: '95802635', voucherNo: '2026110288405885' }, fields: [{ name: '保证金账号', type: 'text', value: '3100555895757359558' }, { name: '金额', type: 'text', value: '95802635' }, { name: '凭证号', type: 'text', value: '2026110288405885' }] },
    { id: 'B194', businessCode: '60089', businessName: '司法冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结账户，柜员录入冻结要素。', reference: { frozenAccount: '6212263061271725961', freezeAmount: '28615433', courtOrder: '2026072724759587' }, fields: [{ name: '冻结账号', type: 'text', value: '6212263061271725961' }, { name: '冻结金额', type: 'text', value: '28615433' }, { name: '司法文号', type: 'text', value: '2026072724759587' }] },
    { id: 'B195', businessCode: '60090', businessName: '司法冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结账户，柜员录入冻结要素。', reference: { frozenAccount: '6222028507835352283', freezeAmount: '20667140', courtOrder: '2026121590238453' }, fields: [{ name: '冻结账号', type: 'text', value: '6222028507835352283' }, { name: '冻结金额', type: 'text', value: '20667140' }, { name: '司法文号', type: 'text', value: '2026121590238453' }] },
    { id: 'B196', businessCode: '60091', businessName: '司法扣划', category: '高级业务', difficulty: '高级', description: '根据司法文书扣划款项，柜员录入扣划要素。', reference: { deductNo: '2026121534682716', deductAccount: '6212263516213931795', amount: '34194649' }, fields: [{ name: '扣划文号', type: 'text', value: '2026121534682716' }, { name: '扣划账号', type: 'text', value: '6212263516213931795' }, { name: '金额', type: 'text', value: '34194649' }] },
    { id: 'B197', businessCode: '60092', businessName: '司法扣划', category: '高级业务', difficulty: '高级', description: '根据司法文书扣划款项，柜员录入扣划要素。', reference: { deductNo: '2026122375890190', deductAccount: '6225885055029444982', amount: '44881319' }, fields: [{ name: '扣划文号', type: 'text', value: '2026122375890190' }, { name: '扣划账号', type: 'text', value: '6225885055029444982' }, { name: '金额', type: 'text', value: '44881319' }] },
    { id: 'B198', businessCode: '60093', businessName: '账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知办理账户止付，柜员录入止付要素。', reference: { stopPayNo: '2026040148606853', accountNumber: '6225756634001073005', amount: '38919249' }, fields: [{ name: '止付编号', type: 'text', value: '2026040148606853' }, { name: '账号', type: 'text', value: '6225756634001073005' }, { name: '金额', type: 'text', value: '38919249' }] },
    { id: 'B199', businessCode: '60094', businessName: '账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知办理账户止付，柜员录入止付要素。', reference: { stopPayNo: '2026112371836239', accountNumber: '6222009555013983083', amount: '99589666' }, fields: [{ name: '止付编号', type: 'text', value: '2026112371836239' }, { name: '账号', type: 'text', value: '6222009555013983083' }, { name: '金额', type: 'text', value: '99589666' }] },
    { id: 'B200', businessCode: '60095', businessName: '挂账处理', category: '高级业务', difficulty: '高级', description: '处理无法入账的挂账款项，柜员录入挂账要素。', reference: { suspenseNo: '2026061628411702', accountNumber: '6222022270285249097', amount: '58436750' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026061628411702' }, { name: '账号', type: 'text', value: '6222022270285249097' }, { name: '金额', type: 'text', value: '58436750' }] },
    { id: 'B201', businessCode: '60096', businessName: '挂账处理', category: '高级业务', difficulty: '高级', description: '处理无法入账的挂账款项，柜员录入挂账要素。', reference: { suspenseNo: '2026112386957988', accountNumber: '6222025642051563322', amount: '84089086' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026112386957988' }, { name: '账号', type: 'text', value: '6222025642051563322' }, { name: '金额', type: 'text', value: '84089086' }] },
    { id: 'B202', businessCode: '60097', businessName: '呆账核销', category: '高级业务', difficulty: '高级', description: '核销经批准的呆账，柜员录入核销要素。', reference: { writeoffNo: '2026011527598961', accountNumber: '6217002052929876608', amount: '18021481' }, fields: [{ name: '核销凭证号', type: 'text', value: '2026011527598961' }, { name: '账号', type: 'text', value: '6217002052929876608' }, { name: '金额', type: 'text', value: '18021481' }] },
    { id: 'B203', businessCode: '60098', businessName: '呆账核销', category: '高级业务', difficulty: '高级', description: '核销经批准的呆账，柜员录入核销要素。', reference: { writeoffNo: '2026012010626322', accountNumber: '6226215965983573114', amount: '92649871' }, fields: [{ name: '核销凭证号', type: 'text', value: '2026012010626322' }, { name: '账号', type: 'text', value: '6226215965983573114' }, { name: '金额', type: 'text', value: '92649871' }] },
    { id: 'B204', businessCode: '60099', businessName: '批量开户', category: '高级业务', difficulty: '高级', description: '企业批量开立账户，柜员录入批次与机构信息。', reference: { batchId: '2026051941459181', institutionCode: '2026042594648087', totalCount: '86' }, fields: [{ name: '批次号', type: 'text', value: '2026051941459181' }, { name: '机构代码', type: 'text', value: '2026042594648087' }, { name: '总笔数', type: 'text', value: '86' }] },
    { id: 'B205', businessCode: '60100', businessName: '批量开户', category: '高级业务', difficulty: '高级', description: '企业批量开立账户，柜员录入批次与机构信息。', reference: { batchId: '2026040960005476', institutionCode: '2026110918193258', totalCount: '49' }, fields: [{ name: '批次号', type: 'text', value: '2026040960005476' }, { name: '机构代码', type: 'text', value: '2026110918193258' }, { name: '总笔数', type: 'text', value: '49' }] },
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
    codeUnlocked: false,
    examTimerId: null,
    examTimeLeft: 0,
    examScore: 0,
    examMaxScore: 0,
    examResults: [],
    summaryShown: false,
    examSubmitRequested: false
  };

  var EXAM_TOTAL_SECONDS = 20 * 60;
  var EXAM_QUESTION_LIMIT = 80;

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
    if (state.practiceMode === 'exam') return; // exam countdown owns the display
    var elapsed = Math.floor((Date.now() - state.sessionStartTime) / 1000);
    timer.textContent = PracticeCore.formatElapsed(elapsed);
  }

  function startExamCountdown() {
    stopExamCountdown();
    state.examTimeLeft = EXAM_TOTAL_SECONDS;
    state.examScore = 0;
    state.examMaxScore = 0;
    state.examResults = [];
    state.summaryShown = false;
    state.examSubmitRequested = false;
    renderExamTimer();
    state.examTimerId = setInterval(tickExamCountdown, 1000);
  }

  function tickExamCountdown() {
    state.examTimeLeft--;
    renderExamTimer();
    if (state.examTimeLeft <= 0) {
      stopExamCountdown();
      if (state.isRunning) submitEntry();
    }
  }

  function renderExamTimer() {
    var timer = document.getElementById('sessionTimer');
    if (!timer) return;
    timer.textContent = PracticeCore.formatElapsed(Math.max(0, state.examTimeLeft));
    timer.classList.toggle('exam-warning', state.examTimeLeft <= 60);
  }

  function stopExamCountdown() {
    if (state.examTimerId !== null) clearInterval(state.examTimerId);
    state.examTimerId = null;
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
    document.getElementById('submitBtn').addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        submitAndAdvance();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        var fields = document.querySelectorAll('[data-field]');
        if (fields.length > 0) fields[fields.length - 1].focus();
      }
    });
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('reviewBtn').addEventListener('click', startWrongReview);
    document.getElementById('examSubmitBtn').addEventListener('click', submitExam);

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

    var timer = document.getElementById('sessionTimer');
    var timerLabel = document.querySelector('.timer-label');
    var timerCaption = document.querySelector('.timer-caption');
    var examSubmitBtn = document.getElementById('examSubmitBtn');
    if (mode === 'exam') {
      startExamCountdown();
      if (timerLabel) timerLabel.textContent = '考核剩余时间';
      if (timerCaption) timerCaption.textContent = '限时 20 分钟 · 共 80 题';
      if (examSubmitBtn) examSubmitBtn.classList.remove('hidden');
    } else {
      stopExamCountdown();
      if (timer) timer.classList.remove('exam-warning');
      if (timerLabel) timerLabel.textContent = '系统练习时间';
      if (timerCaption) timerCaption.textContent = '进入系统后持续计时';
      if (examSubmitBtn) examSubmitBtn.classList.add('hidden');
      updateSessionTimer();
    }

    generateQueue();
    showCodeInputScreen();
  }

  function generateQueue() {
    var options;
    if (state.practiceMode === 'exam') {
      options = { limit: EXAM_QUESTION_LIMIT };
    } else {
      var wrongCodes = getWrongRecords().map(function(record) {
        return record.businessCode;
      });
      options = {
        category: state.categoryFilter,
        wrongCodes: wrongCodes
      };
    }
    state.questionQueue = PracticeCore.buildQuestionQueue(QUESTIONS, state.practiceMode, options);
    state.queueIndex = 0;
  }

  function getNextQuestion() {
    if (state.queueIndex >= state.questionQueue.length) {
      if (state.practiceMode === 'exam') return null; // exam ends, no regeneration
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
      var isExamEnd = state.practiceMode === 'exam';
      document.getElementById('businessName').textContent = isExamEnd ? '考核完成' : '暂无可练习题目';
      document.getElementById('businessDesc').textContent = isExamEnd ? '本轮 80 题已全部答完' : '请切换练习模式后重试';
      document.getElementById('questionNumber').textContent = '-';
      document.getElementById('infoCategory').textContent = '-';
      document.getElementById('infoDifficulty').textContent = '-';
      document.getElementById('codeFeedback').textContent = isExamEnd ? '点击其他模式开始新的练习' : '当前模式暂无可练习题目';
      document.getElementById('referencePanel').replaceChildren();
      codeInput.disabled = true;
      return;
    }

    codeInput.disabled = false;

    var numberText = '第 ' + (state.queueIndex) + ' 题';
    if (state.practiceMode === 'exam') {
      numberText = '第 ' + state.queueIndex + ' / ' + state.questionQueue.length + ' 题';
    }
    document.getElementById('questionNumber').textContent = numberText;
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
      if (inputs[k].classList.contains('form-select')) {
        inputs[k].addEventListener('blur', function() {
          if (this.dataset.selecting === '1') {
            delete this.dataset.selecting;
            this.classList.remove('selecting');
          }
        });
      }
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
    var fieldIndex = parseInt(el.dataset.field, 10);

    if (e.key === 'Enter') {
      e.preventDefault();
      if (el.tagName === 'SELECT') {
        // First Enter opens the dropdown (selection mode); the second Enter
        // confirms the choice and moves on like a regular field.
        if (el.dataset.selecting === '1') {
          delete el.dataset.selecting;
          el.classList.remove('selecting');
          if (fieldIndex < state.currentQuestion.fields.length - 1) {
            moveToField(fieldIndex + 1);
          } else {
            var submit = document.getElementById('submitBtn');
            if (submit) submit.focus();
          }
        } else {
          el.dataset.selecting = '1';
          el.classList.add('selecting');
          if (typeof el.showPicker === 'function') {
            try { el.showPicker(); } catch (err) {}
          }
        }
        return;
      }
      // Enter is a confirm key for text fields: move to the next field, or to
      // the submit button on the last field. Only pressing Enter while the
      // submit button is focused submits the question.
      if (fieldIndex < state.currentQuestion.fields.length - 1) {
        moveToField(fieldIndex + 1);
      } else {
        var submitText = document.getElementById('submitBtn');
        if (submitText) submitText.focus();
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      submitAndAdvance();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (el.tagName === 'SELECT') {
        if (el.selectedIndex < el.options.length - 1) el.selectedIndex++;
        return;
      }
      moveToField(fieldIndex + 1);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (el.tagName === 'SELECT') {
        if (el.selectedIndex > 0) el.selectedIndex--;
        return;
      }
      moveToField(fieldIndex - 1);
      return;
    }

    if (e.key === 'Escape' && el.tagName === 'SELECT' && el.dataset.selecting === '1') {
      e.preventDefault();
      delete el.dataset.selecting;
      el.classList.remove('selecting');
    }
  }

  function moveToField(index) {
    if (!state.currentQuestion || index < 0 || index >= state.currentQuestion.fields.length) return;
    var target = document.querySelector('[data-field="' + index + '"]');
    if (target) target.focus();
  }

  function submitAndAdvance() {
    var wasExam = state.practiceMode === 'exam';
    submitEntry();
    // exam mode advances (or shows the summary) inside submitEntry itself
    if (!wasExam) nextQuestion();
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
    var score = 0;
    var maxScore = 0;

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

      var fieldMax = PracticeCore.fieldScore(field);
      maxScore += fieldMax;
      if (isCorrect) score += fieldMax;

      results.push({
        name: field.name,
        userValue: userValue,
        correctValue: field.value,
        isCorrect: isCorrect,
        score: fieldMax
      });
    }

    if (state.practiceMode === 'exam') {
      state.examScore += score;
      state.examMaxScore += maxScore;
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
      score: score,
      maxScore: maxScore,
      createdAt: formatTime(new Date())
    };

    saveRecord(record);

    if (correctCount < fields.length) {
      addWrongRecord(state.currentQuestion.businessCode);
    }

    if (state.practiceMode === 'exam') {
      // exam mode: keep answering, results are summarised at the end
      state.examResults.push(record);
      if (state.examSubmitRequested || state.examTimeLeft <= 0 || state.queueIndex >= state.questionQueue.length) {
        showExamSummary();
      } else {
        nextQuestion();
      }
      return;
    }

    showResult(record, results);
  }

  function submitExam() {
    if (state.practiceMode !== 'exam') return;
    state.examSubmitRequested = true;
    if (state.isRunning) {
      submitEntry(); // submits the in-progress question, then shows the summary
    } else {
      showExamSummary();
    }
  }

  function showExamSummary() {
    state.isRunning = false;
    stopExamCountdown();
    state.summaryShown = true;

    document.getElementById('practiceWorkbench').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');
    document.getElementById('nextBtn').textContent = '完成考核';

    var summary = document.getElementById('resultSummary');
    summary.replaceChildren();
    var results = state.examResults;
    var correctQuestions = 0;
    var totalFields = 0;
    var correctFields = 0;
    for (var i = 0; i < results.length; i++) {
      if (results[i].accuracy === 100) correctQuestions++;
      totalFields += results[i].totalFields;
      correctFields += results[i].correctFields;
    }
    var usedTime = EXAM_TOTAL_SECONDS - state.examTimeLeft;
    appendSummaryItem(summary, state.examScore + '/' + state.examMaxScore + ' 分', '总得分');
    appendSummaryItem(summary, results.length + ' 题', '完成题数');
    appendSummaryItem(summary, correctQuestions + ' 题', '全对题数');
    appendSummaryItem(summary, totalFields > 0 ? Math.round(correctFields / totalFields * 100) + '%' : '-', '字段准确率');
    appendSummaryItem(summary, PracticeCore.formatElapsed(Math.max(0, usedTime)), '考核用时');

    var list = document.getElementById('resultFields');
    list.replaceChildren();
    for (var j = 0; j < results.length; j++) {
      var rec = results[j];
      var row = document.createElement('div');
      row.className = 'result-field ' + (rec.accuracy === 100 ? 'correct' : 'wrong');

      var no = document.createElement('div');
      no.className = 'result-field-name';
      no.textContent = '第 ' + (j + 1) + ' 题 · ' + rec.businessName;

      var code = document.createElement('div');
      code.className = 'result-field-user';
      code.textContent = rec.codeFirstTryCorrect ? '代码一次过' : '代码错 ' + rec.codeWrongCount + ' 次';

      var acc = document.createElement('div');
      acc.className = 'result-field-answer';
      acc.textContent = rec.accuracy + '%';

      var score = document.createElement('div');
      score.className = 'result-field-status';
      score.textContent = rec.score + '/' + rec.maxScore + ' 分';

      row.appendChild(no);
      row.appendChild(code);
      row.appendChild(acc);
      row.appendChild(score);
      list.appendChild(row);
    }

    loadStats();
  }

  function showResult(record, results) {
    document.getElementById('practiceWorkbench').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');
    document.getElementById('nextBtn').textContent = '下一题';

    var summary = document.getElementById('resultSummary');
    summary.replaceChildren();
    appendSummaryItem(summary, record.score + '/' + record.maxScore + ' 分', '本题得分');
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
      status.textContent = r.isCorrect ? ('✅ ' + r.score + ' 分') : '❌';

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
    if (state.practiceMode === 'exam') {
      if (state.summaryShown) {
        setPracticeMode('random');
        return;
      }
      if (state.examTimeLeft <= 0 || state.queueIndex >= state.questionQueue.length) {
        showExamSummary();
        return;
      }
    }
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
