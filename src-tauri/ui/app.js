(function() {
  'use strict';

  var STORAGE_KEY = 'bank_business_records';
  var WRONG_KEY = 'bank_business_wrong';

  var QUESTIONS = [
    { id: 'B001', businessCode: '10001', businessName: '账户余额查询', category: '查询类业务', difficulty: '中级', description: '客户到柜面查询本人储蓄账户余额。', reference: { accountName: '张伟', accountNumber: '1738322519137195', accountType: '一类户', currency: '人民币', balance: '58,320.00', checkAccount: '6217005329800274005' }, fields: [{ name: '账号', type: 'text', value: '1738322519137195' }, { name: '复核账号', type: 'text', value: '6217005329800274005' }] },
    { id: 'B002', businessCode: '10002', businessName: '客户信息查询', category: '查询类业务', difficulty: '中级', description: '柜员根据客户要求查询客户基本信息。', reference: { customerName: '李娜', idType: '居民身份证', idNumber: '831431194849007926', phone: '13800138000', address: '北京市朝阳区建国路88号', checkAccount: '6226213481271257826' }, fields: [{ name: '客户姓名', type: 'text', value: '李娜' }, { name: '身份证号', type: 'text', value: '831431194849007926' }, { name: '复核账号', type: 'text', value: '6226213481271257826' }] },
    { id: 'B003', businessCode: '10003', businessName: '交易明细查询', category: '查询类业务', difficulty: '中级', description: '客户查询指定时间段内的账户交易明细。', reference: { accountNumber: '2268330799375545', startDate: '20260101', endDate: '20260801', transactionCount: '15', checkAccount: '6226215607312730235' }, fields: [{ name: '账号', type: 'text', value: '2268330799375545' }, { name: '开始日期', type: 'text', value: '20260101' }, { name: '结束日期', type: 'text', value: '20260801' }, { name: '复核账号', type: 'text', value: '6226215607312730235' }] },
    { id: 'B004', businessCode: '10004', businessName: '贷款余额查询', category: '查询类业务', difficulty: '高级', description: '客户查询个人住房贷款剩余本金和还款计划。', reference: { loanAccount: 'DK2023010001', borrower: '王强', loanType: '个人住房贷款', remainingPrincipal: '458,000.00', nextPaymentDate: '20260901', checkAccount: '6216613768227484125', bookAccount: '6216612869907008605' }, fields: [{ name: '贷款账号', type: 'text', value: 'DK2023010001' }, { name: '借款人', type: 'text', value: '王强' }, { name: '复核账号', type: 'text', value: '6216613768227484125' }, { name: '记账账号', type: 'text', value: '6216612869907008605' }] },
    { id: 'B005', businessCode: '10005', businessName: '账户状态查询', category: '查询类业务', difficulty: '中级', description: '查询账户当前状态及冻结信息。', reference: { accountNumber: '9502335131517884', status: '正常', openDate: '20200315', branch: '中国工商银行北京分行', checkAccount: '6225756191613245273' }, fields: [{ name: '账号', type: 'text', value: '9502335131517884' }, { name: '复核账号', type: 'text', value: '6225756191613245273' }] },
    { id: 'B006', businessCode: '10006', businessName: '利率查询', category: '查询类业务', difficulty: '中级', description: '查询当前储蓄存款利率。', reference: { depositType: '整存整取', term: '一年', rate: '1.75%', effectiveDate: '20240101', checkAccount: '6212264133724796037', bookAccount: '6225752623384191074' }, fields: [{ name: '存款类型', type: 'select', value: '整存整取', options: ['整存整取', '零存整取', '活期'] }, { name: '期限', type: 'select', value: '一年', options: ['三个月', '半年', '一年', '三年', '五年'] }, { name: '复核账号', type: 'text', value: '6212264133724796037' }, { name: '记账账号', type: 'text', value: '6225752623384191074' }] },
    { id: 'B007', businessCode: '10007', businessName: '手续费查询', category: '查询类业务', difficulty: '中级', description: '查询跨行转账手续费标准。', reference: { transferType: '跨行转账', amount: '10000', fee: '5.00', channel: '柜台', checkAccount: '6222021438618869607', bookAccount: '6226211349016690183' }, fields: [{ name: '转账类型', type: 'select', value: '跨行转账', options: ['行内转账', '跨行转账', '同城转账'] }, { name: '金额', type: 'text', value: '10000' }, { name: '复核账号', type: 'text', value: '6222021438618869607' }, { name: '记账账号', type: 'text', value: '6226211349016690183' }] },
    { id: 'B008', businessCode: '10008', businessName: '信用卡账单查询', category: '查询类业务', difficulty: '高级', description: '客户查询信用卡当期账单明细。', reference: { cardNumber: '9645173793906010', billMonth: '202607', totalAmount: '12,580.00', minPayment: '1,258.00', dueDate: '20260825', checkAccount: '6212261760675186033' }, fields: [{ name: '卡号', type: 'text', value: '9645173793906010' }, { name: '账单月份', type: 'text', value: '202607' }, { name: '复核账号', type: 'text', value: '6212261760675186033' }] },
    { id: 'B009', businessCode: '10009', businessName: '外汇牌价查询', category: '查询类业务', difficulty: '高级', description: '查询当日外汇买入卖出牌价。', reference: { currency: '美元', buyRate: '720.50', sellRate: '723.50', middleRate: '722.00', date: '20260801', checkAccount: '6228489559707994626', bookAccount: '6217004346154599382' }, fields: [{ name: '币种', type: 'select', value: '美元', options: ['美元', '欧元', '日元', '英镑'] }, { name: '日期', type: 'text', value: '20260801' }, { name: '复核账号', type: 'text', value: '6228489559707994626' }, { name: '记账账号', type: 'text', value: '6217004346154599382' }] },
    { id: 'B010', businessCode: '10010', businessName: '理财产品查询', category: '查询类业务', difficulty: '高级', description: '客户查询在售理财产品列表。', reference: { productName: '稳利宝90天', expectedReturn: '3.85%', riskLevel: '中低', minAmount: '10000', term: '90天', checkAccount: '6226213375747983231', bookAccount: '6212268308051682549' }, fields: [{ name: '产品名称', type: 'text', value: '稳利宝90天' }, { name: '复核账号', type: 'text', value: '6226213375747983231' }, { name: '记账账号', type: 'text', value: '6212268308051682549' }] },
    { id: 'B011', businessCode: '10011', businessName: '客户等级查询', category: '查询类业务', difficulty: '中级', description: '查询客户星级等级和权益。', reference: { customerName: '赵敏', level: '五星级', points: '28500', validUntil: '20270101', checkAccount: '6222022562304409425', bookAccount: '6216615605659224108' }, fields: [{ name: '客户姓名', type: 'text', value: '赵敏' }, { name: '复核账号', type: 'text', value: '6222022562304409425' }, { name: '记账账号', type: 'text', value: '6216615605659224108' }] },
    { id: 'B012', businessCode: '10012', businessName: '定期存款查询', category: '查询类业务', difficulty: '中级', description: '查询客户名下所有定期存款。', reference: { customerName: '刘洋', depositCount: '3', totalAmount: '150,000.00', maturityDate: '20270315', checkAccount: '6217007681626746030', bookAccount: '6217008377625008428' }, fields: [{ name: '客户姓名', type: 'text', value: '刘洋' }, { name: '复核账号', type: 'text', value: '6217007681626746030' }, { name: '记账账号', type: 'text', value: '6217008377625008428' }] },
    { id: 'B013', businessCode: '10013', businessName: '电子回单查询', category: '查询类业务', difficulty: '高级', description: '根据交易流水号查询电子回单。', reference: { transactionId: 'TXN20260801001', amount: '5000.00', date: '20260801', type: '转账', checkAccount: '6222028294145806874', bookAccount: '6216619443893275470' }, fields: [{ name: '交易流水号', type: 'text', value: 'TXN20260801001' }, { name: '复核账号', type: 'text', value: '6222028294145806874' }, { name: '记账账号', type: 'text', value: '6216619443893275470' }] },
    { id: 'B014', businessCode: '10014', businessName: '账户开户行查询', category: '查询类业务', difficulty: '中级', description: '查询账户的开户行信息。', reference: { accountNumber: '3233248492315623', branch: '中国工商银行北京朝阳支行', branchCode: '102100099999', checkAccount: '6212267906671426253' }, fields: [{ name: '账号', type: 'text', value: '3233248492315623' }, { name: '复核账号', type: 'text', value: '6212267906671426253' }] },
    { id: 'B015', businessCode: '10015', businessName: '密码状态查询', category: '查询类业务', difficulty: '中级', description: '查询账户密码状态。', reference: { accountNumber: '2181168149684314', passwordStatus: '正常', lastChangeDate: '20260501', checkAccount: '6228488912818240150' }, fields: [{ name: '账号', type: 'text', value: '2181168149684314' }, { name: '复核账号', type: 'text', value: '6228488912818240150' }] },
    { id: 'B016', businessCode: '10016', businessName: '签约关系查询', category: '查询类业务', difficulty: '高级', description: '查询账户的代扣代缴签约关系。', reference: { accountNumber: '2069113156412455', signType: '水电费代扣', signDate: '20240101', status: '正常', checkAccount: '6225754718950497794' }, fields: [{ name: '账号', type: 'text', value: '2069113156412455' }, { name: '复核账号', type: 'text', value: '6225754718950497794' }] },
    { id: 'B017', businessCode: '10017', businessName: '对账单查询', category: '查询类业务', difficulty: '高级', description: '查询企业对账单信息。', reference: { companyName: '北京科技有限公司', accountNumber: '3100750089868173419', period: '202607', balance: '258,900.00', checkAccount: '6217005350409241716' }, fields: [{ name: '企业名称', type: 'text', value: '北京科技有限公司' }, { name: '账号', type: 'text', value: '3100750089868173419' }, { name: '复核账号', type: 'text', value: '6217005350409241716' }] },
    { id: 'B018', businessCode: '10018', businessName: '征信报告查询', category: '查询类业务', difficulty: '高级', description: '客户授权查询个人征信报告。', reference: { customerName: '陈晨', idNumber: '949521196278328114', queryReason: '贷款审批', reportDate: '20260801', checkAccount: '6216617692195098939' }, fields: [{ name: '客户姓名', type: 'text', value: '陈晨' }, { name: '身份证号', type: 'text', value: '949521196278328114' }, { name: '查询原因', type: 'select', value: '贷款审批', options: ['贷款审批', '信用卡审批', '本人查询'] }, { name: '复核账号', type: 'text', value: '6216617692195098939' }] },
    { id: 'B019', businessCode: '10019', businessName: '积分查询', category: '查询类业务', difficulty: '中级', description: '查询客户银行卡积分余额。', reference: { cardNumber: '7055351139249547', points: '15800', expiryDate: '20270101', checkAccount: '6222029102956977461' }, fields: [{ name: '卡号', type: 'text', value: '7055351139249547' }, { name: '复核账号', type: 'text', value: '6222029102956977461' }] },
    { id: 'B020', businessCode: '10020', businessName: '限额查询', category: '查询类业务', difficulty: '中级', description: '查询账户转账限额设置。', reference: { accountNumber: '3243480913956888', dailyLimit: '50000', singleLimit: '20000', channel: '网银', checkAccount: '6212268626521973952' }, fields: [{ name: '账号', type: 'text', value: '3243480913956888' }, { name: '复核账号', type: 'text', value: '6212268626521973952' }] },
    { id: 'B021', businessCode: '20001', businessName: '现金存款', category: '存取款业务', difficulty: '中级', description: '客户到柜台办理现金存款业务。', reference: { accountNumber: '0224063178275610', accountName: '张伟', amount: '5000', currency: '人民币', checkAccount: '6228480720955938074' }, fields: [{ name: '账号', type: 'text', value: '0224063178275610' }, { name: '金额', type: 'text', value: '5000' }, { name: '币种', type: 'select', value: '人民币', options: ['人民币', '美元', '欧元'] }, { name: '复核账号', type: 'text', value: '6228480720955938074' }] },
    { id: 'B022', businessCode: '20002', businessName: '现金取款', category: '存取款业务', difficulty: '中级', description: '客户持卡到柜台办理现金取款。', reference: { cardNumber: '8538016367329736', accountName: '李娜', amount: '2000', currency: '人民币', checkAccount: '6217007007682790136' }, fields: [{ name: '卡号', type: 'text', value: '8538016367329736' }, { name: '金额', type: 'text', value: '2000' }, { name: '复核账号', type: 'text', value: '6217007007682790136' }] },
    { id: 'B023', businessCode: '20003', businessName: '定期存入', category: '存取款业务', difficulty: '高级', description: '客户办理定期存款开户。', reference: { accountNumber: '5912577683006926', accountName: '王强', amount: '6109766', term: '一年', rate: '1.75%', checkAccount: '6212261268138599719' }, fields: [{ name: '账号', type: 'text', value: '5912577683006926' }, { name: '金额', type: 'text', value: '6109766' }, { name: '期限', type: 'select', value: '一年', options: ['三个月', '半年', '一年', '三年', '五年'] }, { name: '复核账号', type: 'text', value: '6212261268138599719' }] },
    { id: 'B024', businessCode: '20004', businessName: '定期支取', category: '存取款业务', difficulty: '高级', description: '客户提前支取定期存款。', reference: { depositAccount: 'DT2025010001', accountName: '赵敏', principal: '50000', interest: '437.50', penalty: '87.50', checkAccount: '6216618704127127691', bookAccount: '6226217731859196804' }, fields: [{ name: '定期账号', type: 'text', value: 'DT2025010001' }, { name: '本金', type: 'text', value: '50000' }, { name: '复核账号', type: 'text', value: '6216618704127127691' }, { name: '记账账号', type: 'text', value: '6226217731859196804' }] },
    { id: 'B025', businessCode: '20005', businessName: '零存整取', category: '存取款业务', difficulty: '高级', description: '客户办理零存整取业务。', reference: { accountNumber: '1902913337346255', accountName: '刘洋', monthlyAmount: '2000', term: '一年', checkAccount: '6228481774609151211' }, fields: [{ name: '账号', type: 'text', value: '1902913337346255' }, { name: '月存金额', type: 'text', value: '2000' }, { name: '期限', type: 'select', value: '一年', options: ['一年', '三年', '五年'] }, { name: '复核账号', type: 'text', value: '6228481774609151211' }] },
    { id: 'B026', businessCode: '20006', businessName: '存本取息', category: '存取款业务', difficulty: '高级', description: '客户办理存本取息业务。', reference: { accountNumber: '8355108265664887', accountName: '陈晨', principal: '200000', term: '三年', monthlyInterest: '583.33', checkAccount: '6216619989484389542' }, fields: [{ name: '账号', type: 'text', value: '8355108265664887' }, { name: '本金', type: 'text', value: '200000' }, { name: '期限', type: 'select', value: '三年', options: ['一年', '三年', '五年'] }, { name: '复核账号', type: 'text', value: '6216619989484389542' }] },
    { id: 'B027', businessCode: '20007', businessName: '大额现金存款', category: '存取款业务', difficulty: '高级', description: '客户存入大额现金需登记。', reference: { accountNumber: '3631077399318958', accountName: '周杰', amount: '98536716', source: '经营收入', idType: '居民身份证', idNumber: '705516191069580934' }, fields: [{ name: '账号', type: 'text', value: '3631077399318958' }, { name: '金额', type: 'text', value: '98536716' }, { name: '现金来源', type: 'text', value: '经营收入' }, { name: '身份证号', type: 'text', value: '705516191069580934' }] },
    { id: 'B028', businessCode: '20008', businessName: '大额现金取款', category: '存取款业务', difficulty: '高级', description: '客户支取大额现金需提前预约。', reference: { accountNumber: '0332649824363808', accountName: '吴磊', amount: '5508292', appointmentId: 'APT20260801001', checkAccount: '6216619800829965286' }, fields: [{ name: '账号', type: 'text', value: '0332649824363808' }, { name: '金额', type: 'text', value: '5508292' }, { name: '预约编号', type: 'text', value: 'APT20260801001' }, { name: '复核账号', type: 'text', value: '6216619800829965286' }] },
    { id: 'B029', businessCode: '20009', businessName: '外币兑换', category: '存取款业务', difficulty: '高级', description: '客户将美元兑换为人民币。', reference: { customerName: '孙丽', idNumber: '182989198819899392', usdAmount: '5000', rate: '720.50', cnyAmount: '36025.00', checkAccount: '6225752245477949711' }, fields: [{ name: '客户姓名', type: 'text', value: '孙丽' }, { name: '身份证号', type: 'text', value: '182989198819899392' }, { name: '美元金额', type: 'text', value: '5000' }, { name: '人民币金额', type: 'text', value: '36025' }, { name: '复核账号', type: 'text', value: '6225752245477949711' }] },
    { id: 'B030', businessCode: '20010', businessName: '整存零取', category: '存取款业务', difficulty: '高级', description: '客户办理整存零取业务。', reference: { accountNumber: '0271153659308370', accountName: '郑浩', principal: '60000', term: '一年', monthlyWithdraw: '5000', checkAccount: '6225752057015029850' }, fields: [{ name: '账号', type: 'text', value: '0271153659308370' }, { name: '本金', type: 'text', value: '60000' }, { name: '期限', type: 'select', value: '一年', options: ['一年', '三年', '五年'] }, { name: '复核账号', type: 'text', value: '6225752057015029850' }] },
    { id: 'B031', businessCode: '20011', businessName: '通知存款', category: '存取款业务', difficulty: '高级', description: '客户办理一天通知存款。', reference: { accountNumber: '9375247078502874', accountName: '马超', amount: '91941408', notifyType: '一天通知', rate: '0.80%', checkAccount: '6217004781774287002' }, fields: [{ name: '账号', type: 'text', value: '9375247078502874' }, { name: '金额', type: 'text', value: '91941408' }, { name: '通知类型', type: 'select', value: '一天通知', options: ['一天通知', '七天通知'] }, { name: '复核账号', type: 'text', value: '6217004781774287002' }] },
    { id: 'B032', businessCode: '20012', businessName: '协定存款', category: '存取款业务', difficulty: '高级', description: '企业办理协定存款业务。', reference: { accountNumber: '3100464575251461486', companyName: '上海贸易有限公司', basicAmount: '71198328', agreementRate: '1.15%', checkAccount: '6222028290733923774' }, fields: [{ name: '账号', type: 'text', value: '3100464575251461486' }, { name: '企业名称', type: 'text', value: '上海贸易有限公司' }, { name: '基本额度', type: 'text', value: '71198328' }, { name: '复核账号', type: 'text', value: '6222028290733923774' }] },
    { id: 'B033', businessCode: '20013', businessName: '教育储蓄', category: '存取款业务', difficulty: '高级', description: '客户为子女办理教育储蓄。', reference: { accountNumber: '3130173075616353', accountName: '林峰', studentName: '林小明', school: '北京第一中学', monthlyAmount: '500', checkAccount: '6228485707578483815' }, fields: [{ name: '账号', type: 'text', value: '3130173075616353' }, { name: '学生姓名', type: 'text', value: '林小明' }, { name: '月存金额', type: 'text', value: '500' }, { name: '复核账号', type: 'text', value: '6228485707578483815' }] },
    { id: 'B034', businessCode: '20014', businessName: '定活两便', category: '存取款业务', difficulty: '中级', description: '客户办理定活两便存款。', reference: { accountNumber: '0382278247145295', accountName: '黄磊', amount: '20000', rate: '按一年期定期六折', checkAccount: '6225752613683257643' }, fields: [{ name: '账号', type: 'text', value: '0382278247145295' }, { name: '金额', type: 'text', value: '20000' }, { name: '复核账号', type: 'text', value: '6225752613683257643' }] },
    { id: 'B035', businessCode: '20015', businessName: '现金汇款', category: '存取款业务', difficulty: '高级', description: '客户以现金方式向异地汇款。', reference: { payeeName: '张三', payeeAccount: '1846564921697821', payeeBank: '中国工商银行上海分行', amount: '8000', fee: '8.00', checkAccount: '6212263291249085871' }, fields: [{ name: '收款人', type: 'text', value: '张三' }, { name: '收款账号', type: 'text', value: '1846564921697821' }, { name: '金额', type: 'text', value: '8000' }, { name: '复核账号', type: 'text', value: '6212263291249085871' }] },
    { id: 'B036', businessCode: '20016', businessName: '零钱兑换', category: '存取款业务', difficulty: '中级', description: '客户兑换零钱。', reference: { accountNumber: '6482679037245153', amount: '1000', denomination: '10元', checkAccount: '6226219889039370356' }, fields: [{ name: '账号', type: 'text', value: '6482679037245153' }, { name: '金额', type: 'text', value: '1000' }, { name: '面额', type: 'select', value: '10元', options: ['1元', '5元', '10元', '20元', '50元', '100元'] }, { name: '复核账号', type: 'text', value: '6226219889039370356' }] },
    { id: 'B037', businessCode: '20017', businessName: '残币兑换', category: '存取款业务', difficulty: '中级', description: '客户兑换残缺人民币。', reference: { amount: '500', condition: '残缺面积不超过1/5', exchangeAmount: '500', checkAccount: '6217006849749440499', bookAccount: '6226219892206845838' }, fields: [{ name: '金额', type: 'text', value: '500' }, { name: '残缺程度', type: 'select', value: '残缺面积不超过1/5', options: ['残缺面积不超过1/5', '残缺面积不超过1/2', '残缺面积超过1/2'] }, { name: '复核账号', type: 'text', value: '6217006849749440499' }, { name: '记账账号', type: 'text', value: '6226219892206845838' }] },
    { id: 'B038', businessCode: '20018', businessName: '定期到期支取', category: '存取款业务', difficulty: '中级', description: '客户支取到期定期存款。', reference: { depositAccount: 'DT20250801001', accountName: '周杰', principal: '100000', interest: '1750', maturityDate: '20260801', checkAccount: '6228482050443905784', bookAccount: '6228483590235200257' }, fields: [{ name: '定期账号', type: 'text', value: 'DT20250801001' }, { name: '本金', type: 'text', value: '100000' }, { name: '复核账号', type: 'text', value: '6228482050443905784' }, { name: '记账账号', type: 'text', value: '6228483590235200257' }] },
    { id: 'B039', businessCode: '20019', businessName: '利息税扣缴', category: '存取款业务', difficulty: '高级', description: '查询利息税扣缴情况。', reference: { accountNumber: '5919480879928302', taxYear: '2025', interestIncome: '3500', taxAmount: '700', checkAccount: '6212262137643563990' }, fields: [{ name: '账号', type: 'text', value: '5919480879928302' }, { name: '税年', type: 'text', value: '2025' }, { name: '复核账号', type: 'text', value: '6212262137643563990' }] },
    { id: 'B040', businessCode: '20020', businessName: '存款证明', category: '存取款业务', difficulty: '高级', description: '客户申请开具存款证明。', reference: { accountNumber: '4979601368335821', accountName: '孙丽', balance: '200000', purpose: '签证申请', validUntil: '20270201', checkAccount: '6217006539051874605' }, fields: [{ name: '账号', type: 'text', value: '4979601368335821' }, { name: '用途', type: 'text', value: '签证申请' }, { name: '复核账号', type: 'text', value: '6217006539051874605' }] },
    { id: 'B041', businessCode: '30001', businessName: '行内转账', category: '转账汇款业务', difficulty: '中级', description: '客户办理本行账户间转账。', reference: { fromAccount: '9298193022986115', toAccount: '1684480111581712', amount: '10000', remark: '货款' }, fields: [{ name: '转出账号', type: 'text', value: '9298193022986115' }, { name: '转入账号', type: 'text', value: '1684480111581712' }, { name: '金额', type: 'text', value: '10000' }, { name: '摘要', type: 'text', value: '货款' }] },
    { id: 'B042', businessCode: '30002', businessName: '跨行转账', category: '转账汇款业务', difficulty: '高级', description: '客户办理跨行转账业务。', reference: { fromAccount: '7479325694049682', toAccount: '5124903978294228', toBank: '中国建设银行北京分行', amount: '25000', fee: '2.50' }, fields: [{ name: '转出账号', type: 'text', value: '7479325694049682' }, { name: '转入账号', type: 'text', value: '5124903978294228' }, { name: '收款银行', type: 'text', value: '中国建设银行北京分行' }, { name: '金额', type: 'text', value: '25000' }] },
    { id: 'B043', businessCode: '30003', businessName: '对公转账', category: '转账汇款业务', difficulty: '高级', description: '企业办理对公账户转账。', reference: { fromAccount: '0200576615886000729', companyName: '北京科技有限公司', toAccount: '3100400974300970499', toCompany: '上海贸易有限公司', amount: '87863291', purpose: '采购款' }, fields: [{ name: '转出账号', type: 'text', value: '0200576615886000729' }, { name: '转入账号', type: 'text', value: '3100400974300970499' }, { name: '金额', type: 'text', value: '87863291' }, { name: '用途', type: 'text', value: '采购款' }] },
    { id: 'B044', businessCode: '30004', businessName: '批量转账', category: '转账汇款业务', difficulty: '高级', description: '企业办理工资批量转账。', reference: { fromAccount: '0201749469057139337', totalCount: '50', totalAmount: '24414269', batchId: 'BAT20260801001', checkAccount: '6212264378199648276' }, fields: [{ name: '转出账号', type: 'text', value: '0201749469057139337' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '24414269' }, { name: '批次号', type: 'text', value: 'BAT20260801001' }, { name: '复核账号', type: 'text', value: '6212264378199648276' }] },
    { id: 'B045', businessCode: '30005', businessName: '手机号转账', category: '转账汇款业务', difficulty: '中级', description: '通过手机号向他人转账。', reference: { fromAccount: '5129009470981288', toPhone: '13900139000', toName: '张三', amount: '3000', checkAccount: '6228486387888150401' }, fields: [{ name: '转出账号', type: 'text', value: '5129009470981288' }, { name: '收款手机', type: 'text', value: '13900139000' }, { name: '金额', type: 'text', value: '3000' }, { name: '复核账号', type: 'text', value: '6228486387888150401' }] },
    { id: 'B046', businessCode: '30006', businessName: '预约转账', category: '转账汇款业务', difficulty: '高级', description: '设置定时预约转账。', reference: { fromAccount: '4762967338788504', toAccount: '0106492316200030', amount: '5000', executeDate: '20260901' }, fields: [{ name: '转出账号', type: 'text', value: '4762967338788504' }, { name: '转入账号', type: 'text', value: '0106492316200030' }, { name: '金额', type: 'text', value: '5000' }, { name: '执行日期', type: 'text', value: '20260901' }] },
    { id: 'B047', businessCode: '30007', businessName: '信用卡还款', category: '转账汇款业务', difficulty: '中级', description: '用储蓄卡为信用卡还款。', reference: { debitCard: '8098300571257619', creditCard: '1459010254127806', amount: '12580', type: '全额还款' }, fields: [{ name: '储蓄卡号', type: 'text', value: '8098300571257619' }, { name: '信用卡号', type: 'text', value: '1459010254127806' }, { name: '还款金额', type: 'text', value: '12580' }, { name: '还款类型', type: 'select', value: '全额还款', options: ['全额还款', '最低还款', '自定义金额'] }] },
    { id: 'B048', businessCode: '30008', businessName: '贷款发放', category: '转账汇款业务', difficulty: '高级', description: '发放个人消费贷款。', reference: { loanAccount: 'DK2026080001', borrower: '王强', idNumber: '945417194008179354', amount: '54251483', term: '36个月', rate: '4.75%', checkAccount: '6228480845176602801' }, fields: [{ name: '贷款账号', type: 'text', value: 'DK2026080001' }, { name: '借款人', type: 'text', value: '王强' }, { name: '身份证号', type: 'text', value: '945417194008179354' }, { name: '贷款金额', type: 'text', value: '54251483' }, { name: '期限', type: 'select', value: '36个月', options: ['12个月', '24个月', '36个月', '60个月'] }, { name: '复核账号', type: 'text', value: '6228480845176602801' }] },
    { id: 'B049', businessCode: '30009', businessName: '贷款还款', category: '转账汇款业务', difficulty: '高级', description: '办理个人贷款提前还款。', reference: { loanAccount: 'DK2024010001', borrower: '李娜', remainingPrincipal: '350000', repayAmount: '73346099', penalty: '500', checkAccount: '6225751549912716556', bookAccount: '6216615688674881078' }, fields: [{ name: '贷款账号', type: 'text', value: 'DK2024010001' }, { name: '还款金额', type: 'text', value: '73346099' }, { name: '复核账号', type: 'text', value: '6225751549912716556' }, { name: '记账账号', type: 'text', value: '6216615688674881078' }] },
    { id: 'B050', businessCode: '30010', businessName: '外汇汇款', category: '转账汇款业务', difficulty: '高级', description: '办理跨境外汇汇款。', reference: { fromAccount: '9572699722572484', beneficiaryName: 'John Smith', beneficiaryBank: 'Bank of America', swiftCode: 'BOFAUS3N', usdAmount: '10000', purpose: '留学费用', checkAccount: '6225758516879075915' }, fields: [{ name: '汇款账号', type: 'text', value: '9572699722572484' }, { name: '收款人', type: 'text', value: 'John Smith' }, { name: 'SWIFT代码', type: 'text', value: 'BOFAUS3N' }, { name: '美元金额', type: 'text', value: '10000' }, { name: '汇款用途', type: 'select', value: '留学费用', options: ['留学费用', '旅游消费', '赡家汇款', '贸易货款'] }, { name: '复核账号', type: 'text', value: '6225758516879075915' }] },
    { id: 'B051', businessCode: '30011', businessName: '定活互转', category: '转账汇款业务', difficulty: '高级', description: '定期与活期账户互转。', reference: { fromAccount: 'DT2025010001', toAccount: '3379779730313248', amount: '50000', direction: '定期转活期', checkAccount: '6217009842227099694' }, fields: [{ name: '转出账号', type: 'text', value: 'DT2025010001' }, { name: '转入账号', type: 'text', value: '3379779730313248' }, { name: '金额', type: 'text', value: '50000' }, { name: '方向', type: 'select', value: '定期转活期', options: ['定期转活期', '活期转定期'] }, { name: '复核账号', type: 'text', value: '6217009842227099694' }] },
    { id: 'B052', businessCode: '30012', businessName: '基金申购', category: '转账汇款业务', difficulty: '高级', description: '客户申购基金产品。', reference: { accountNumber: '6670284361990669', fundCode: '000001', fundName: '华夏成长混合', amount: '10000', share: '5000.00', checkAccount: '6226214961227204112' }, fields: [{ name: '账号', type: 'text', value: '6670284361990669' }, { name: '基金代码', type: 'text', value: '000001' }, { name: '申购金额', type: 'text', value: '10000' }, { name: '复核账号', type: 'text', value: '6226214961227204112' }] },
    { id: 'B053', businessCode: '30013', businessName: '基金赎回', category: '转账汇款业务', difficulty: '高级', description: '客户赎回基金产品。', reference: { accountNumber: '3179775653026530', fundCode: '000001', share: '5000.00', amount: '10500.00', checkAccount: '6217004742196811670' }, fields: [{ name: '账号', type: 'text', value: '3179775653026530' }, { name: '基金代码', type: 'text', value: '000001' }, { name: '赎回份额', type: 'text', value: '5000' }, { name: '复核账号', type: 'text', value: '6217004742196811670' }] },
    { id: 'B054', businessCode: '30014', businessName: '理财产品购买', category: '转账汇款业务', difficulty: '高级', description: '客户购买银行理财产品。', reference: { accountNumber: '8029824535941071', productCode: 'FP202608001', productName: '稳利宝90天', amount: '50000', expectedReturn: '3.85%', checkAccount: '6226214233677403028' }, fields: [{ name: '账号', type: 'text', value: '8029824535941071' }, { name: '产品代码', type: 'text', value: 'FP202608001' }, { name: '购买金额', type: 'text', value: '50000' }, { name: '复核账号', type: 'text', value: '6226214233677403028' }] },
    { id: 'B055', businessCode: '30015', businessName: '代扣代缴', category: '转账汇款业务', difficulty: '高级', description: '办理水电费代扣签约。', reference: { accountNumber: '5272473073297764', serviceType: '电费', customerNo: 'BJ20260001', companyName: '北京电力公司', checkAccount: '6216610740094628541' }, fields: [{ name: '扣款账号', type: 'text', value: '5272473073297764' }, { name: '服务类型', type: 'select', value: '电费', options: ['电费', '水费', '燃气费', '话费'] }, { name: '客户编号', type: 'text', value: 'BJ20260001' }, { name: '复核账号', type: 'text', value: '6216610740094628541' }] },
    { id: 'B056', businessCode: '30016', businessName: '工资代发', category: '转账汇款业务', difficulty: '高级', description: '企业办理工资代发业务。', reference: { companyAccount: '3100895386855100023', companyName: '北京科技有限公司', totalCount: '35', totalAmount: '22502815', period: '202607', checkAccount: '6225750299109913415' }, fields: [{ name: '企业账号', type: 'text', value: '3100895386855100023' }, { name: '企业名称', type: 'text', value: '北京科技有限公司' }, { name: '发放人数', type: 'text', value: '35' }, { name: '发放总额', type: 'text', value: '22502815' }, { name: '复核账号', type: 'text', value: '6225750299109913415' }] },
    { id: 'B057', businessCode: '30017', businessName: '社保缴费', category: '转账汇款业务', difficulty: '高级', description: '个人缴纳社会保险费。', reference: { accountNumber: '4228214102194533', socialSecurityNo: 'SB110101199003071234', amount: '1500', period: '202608', checkAccount: '6212260857221442737' }, fields: [{ name: '扣款账号', type: 'text', value: '4228214102194533' }, { name: '社保号', type: 'text', value: 'SB110101199003071234' }, { name: '缴费金额', type: 'text', value: '1500' }, { name: '缴费月份', type: 'text', value: '202608' }, { name: '复核账号', type: 'text', value: '6212260857221442737' }] },
    { id: 'B058', businessCode: '30018', businessName: '税款缴纳', category: '转账汇款业务', difficulty: '高级', description: '企业缴纳增值税。', reference: { companyAccount: '0201402734733652886', taxType: '增值税', taxPeriod: '202607', amount: '35000', taxNo: '91110105MA0XXXXX', checkAccount: '6217004304712601760' }, fields: [{ name: '缴税账号', type: 'text', value: '0201402734733652886' }, { name: '税种', type: 'select', value: '增值税', options: ['增值税', '企业所得税', '个人所得税'] }, { name: '税期', type: 'text', value: '202607' }, { name: '金额', type: 'text', value: '35000' }, { name: '复核账号', type: 'text', value: '6217004304712601760' }] },
    { id: 'B059', businessCode: '30019', businessName: '定期自动转存', category: '转账汇款业务', difficulty: '高级', description: '设置定期存款到期自动转存。', reference: { depositAccount: 'DT2026010001', accountName: '赵敏', principal: '100000', term: '一年', autoRenew: '是', checkAccount: '6228481262282360333', bookAccount: '6228481089985803057' }, fields: [{ name: '定期账号', type: 'text', value: 'DT2026010001' }, { name: '是否自动转存', type: 'select', value: '是', options: ['是', '否'] }, { name: '复核账号', type: 'text', value: '6228481262282360333' }, { name: '记账账号', type: 'text', value: '6228481089985803057' }] },
    { id: 'B060', businessCode: '30020', businessName: '跨行代收', category: '转账汇款业务', difficulty: '高级', description: '办理跨行代收业务。', reference: { fromAccount: '5346443093208616', toAccount: '0329257717900150', toBank: '中国农业银行', amount: '8000', purpose: '房租' }, fields: [{ name: '扣款账号', type: 'text', value: '5346443093208616' }, { name: '收款账号', type: 'text', value: '0329257717900150' }, { name: '收款银行', type: 'text', value: '中国农业银行' }, { name: '金额', type: 'text', value: '8000' }] },
    { id: 'B061', businessCode: '40001', businessName: '手机号修改', category: '客户维护业务', difficulty: '中级', description: '客户修改预留手机号码。', reference: { accountNumber: '9701681388091736', customerName: '张伟', oldPhone: '13800138000', newPhone: '13900139000', checkAccount: '6228481121984973803' }, fields: [{ name: '账号', type: 'text', value: '9701681388091736' }, { name: '客户姓名', type: 'text', value: '张伟' }, { name: '新手机号', type: 'text', value: '13900139000' }, { name: '复核账号', type: 'text', value: '6228481121984973803' }] },
    { id: 'B062', businessCode: '40002', businessName: '地址修改', category: '客户维护业务', difficulty: '中级', description: '客户修改联系地址。', reference: { accountNumber: '8415485745907127', customerName: '李娜', oldAddress: '北京市朝阳区建国路88号', newAddress: '北京市海淀区中关村大街1号', checkAccount: '6222023590877938990' }, fields: [{ name: '账号', type: 'text', value: '8415485745907127' }, { name: '客户姓名', type: 'text', value: '李娜' }, { name: '新地址', type: 'text', value: '北京市海淀区中关村大街1号' }, { name: '复核账号', type: 'text', value: '6222023590877938990' }] },
    { id: 'B063', businessCode: '40003', businessName: '证件更新', category: '客户维护业务', difficulty: '高级', description: '客户更新身份证件信息。', reference: { accountNumber: '2083481755377953', customerName: '王强', oldIdNumber: '110101199003071234', newIdNumber: '894308200968557835', expiryDate: '20360801' }, fields: [{ name: '账号', type: 'text', value: '2083481755377953' }, { name: '客户姓名', type: 'text', value: '王强' }, { name: '新身份证号', type: 'text', value: '894308200968557835' }, { name: '有效期', type: 'text', value: '20360801' }] },
    { id: 'B064', businessCode: '40004', businessName: '客户等级维护', category: '客户维护业务', difficulty: '高级', description: '调整客户星级等级。', reference: { customerName: '赵敏', currentLevel: '四星级', newLevel: '五星级', reason: '资产达标', checkAccount: '6212263391044282697', bookAccount: '6216610649206198261' }, fields: [{ name: '客户姓名', type: 'text', value: '赵敏' }, { name: '新等级', type: 'select', value: '五星级', options: ['一星级', '二星级', '三星级', '四星级', '五星级', '六星级', '七星级'] }, { name: '复核账号', type: 'text', value: '6212263391044282697' }, { name: '记账账号', type: 'text', value: '6216610649206198261' }] },
    { id: 'B065', businessCode: '40005', businessName: '开卡', category: '卡业务', difficulty: '中级', description: '客户申请开立储蓄卡。', reference: { customerName: '刘洋', idNumber: '868965198117547739', cardType: '借记卡', accountType: '一类户', checkAccount: '6216615187067482032' }, fields: [{ name: '客户姓名', type: 'text', value: '刘洋' }, { name: '身份证号', type: 'text', value: '868965198117547739' }, { name: '卡类型', type: 'select', value: '借记卡', options: ['借记卡', '信用卡'] }, { name: '账户类型', type: 'select', value: '一类户', options: ['一类户', '二类户', '三类户'] }, { name: '复核账号', type: 'text', value: '6216615187067482032' }] },
    { id: 'B066', businessCode: '40006', businessName: '挂失', category: '卡业务', difficulty: '中级', description: '客户办理银行卡挂失。', reference: { cardNumber: '2806728677216336', customerName: '陈晨', lostDate: '20260801', lostType: '口头挂失', checkAccount: '6217009814490358198' }, fields: [{ name: '卡号', type: 'text', value: '2806728677216336' }, { name: '客户姓名', type: 'text', value: '陈晨' }, { name: '挂失类型', type: 'select', value: '口头挂失', options: ['口头挂失', '正式挂失'] }, { name: '复核账号', type: 'text', value: '6217009814490358198' }] },
    { id: 'B067', businessCode: '40007', businessName: '解挂', category: '卡业务', difficulty: '中级', description: '客户办理解除挂失。', reference: { cardNumber: '3022617190266946', customerName: '陈晨', reportDate: '20260801', status: '已挂失', checkAccount: '6225754187782490841' }, fields: [{ name: '卡号', type: 'text', value: '3022617190266946' }, { name: '客户姓名', type: 'text', value: '陈晨' }, { name: '复核账号', type: 'text', value: '6225754187782490841' }] },
    { id: 'B068', businessCode: '40008', businessName: '补卡', category: '卡业务', difficulty: '中级', description: '客户申请补办新卡。', reference: { oldCardNumber: '2010252418823268', customerName: '陈晨', idNumber: '939887200162474096', reason: '卡片损坏' }, fields: [{ name: '原卡号', type: 'text', value: '2010252418823268' }, { name: '客户姓名', type: 'text', value: '陈晨' }, { name: '身份证号', type: 'text', value: '939887200162474096' }, { name: '补卡原因', type: 'select', value: '卡片损坏', options: ['卡片损坏', '卡片丢失', '磁条失效'] }] },
    { id: 'B069', businessCode: '40009', businessName: '销卡', category: '卡业务', difficulty: '高级', description: '客户申请注销银行卡。', reference: { cardNumber: '0537145768090261', customerName: '周杰', balance: '0.00', reason: '不再使用', checkAccount: '6228489082663111705' }, fields: [{ name: '卡号', type: 'text', value: '0537145768090261' }, { name: '客户姓名', type: 'text', value: '周杰' }, { name: '复核账号', type: 'text', value: '6228489082663111705' }] },
    { id: 'B070', businessCode: '40010', businessName: '密码重置', category: '特殊业务', difficulty: '高级', description: '客户申请重置账户密码。', reference: { accountNumber: '0612717259625924', customerName: '马超', idNumber: '759587192085078353', resetType: '交易密码' }, fields: [{ name: '账号', type: 'text', value: '0612717259625924' }, { name: '客户姓名', type: 'text', value: '马超' }, { name: '身份证号', type: 'text', value: '759587192085078353' }, { name: '密码类型', type: 'select', value: '交易密码', options: ['交易密码', '查询密码', '登录密码'] }] },
    { id: 'B071', businessCode: '40011', businessName: '账户冻结', category: '特殊业务', difficulty: '高级', description: '根据司法文书冻结账户。', reference: { accountNumber: '5228195902384539', customerName: '林峰', freezeAmount: '51697060', reason: '司法冻结', courtOrder: 'JD20260801001', checkAccount: '6212268572316514330' }, fields: [{ name: '账号', type: 'text', value: '5228195902384539' }, { name: '客户姓名', type: 'text', value: '林峰' }, { name: '冻结金额', type: 'text', value: '51697060' }, { name: '冻结原因', type: 'select', value: '司法冻结', options: ['司法冻结', '行政冻结', '银行冻结'] }, { name: '冻结文号', type: 'text', value: 'JD20260801001' }, { name: '复核账号', type: 'text', value: '6212268572316514330' }] },
    { id: 'B072', businessCode: '40012', businessName: '账户解冻', category: '特殊业务', difficulty: '高级', description: '根据司法文书解除账户冻结。', reference: { accountNumber: '9317939775890190', customerName: '林峰', unfreezeDate: '20260801', courtOrder: 'JD20260801002', checkAccount: '6212262547288204074' }, fields: [{ name: '账号', type: 'text', value: '9317939775890190' }, { name: '客户姓名', type: 'text', value: '林峰' }, { name: '解冻文号', type: 'text', value: 'JD20260801002' }, { name: '复核账号', type: 'text', value: '6212262547288204074' }] },
    { id: 'B073', businessCode: '40013', businessName: '凭证补打', category: '特殊业务', difficulty: '中级', description: '客户申请补打交易凭证。', reference: { accountNumber: '3505502944498430', transactionId: 'TXN20260801005', transactionDate: '20260801', amount: '3000', checkAccount: '6216610891888139623' }, fields: [{ name: '账号', type: 'text', value: '3505502944498430' }, { name: '交易流水号', type: 'text', value: 'TXN20260801005' }, { name: '复核账号', type: 'text', value: '6216610891888139623' }] },
    { id: 'B074', businessCode: '40014', businessName: '限额调整', category: '客户维护业务', difficulty: '高级', description: '客户申请调整转账限额。', reference: { accountNumber: '4860685376634001', customerName: '黄磊', currentDailyLimit: '50000', newDailyLimit: '100000', newSingleLimit: '50000', checkAccount: '6217005830704520781' }, fields: [{ name: '账号', type: 'text', value: '4860685376634001' }, { name: '客户姓名', type: 'text', value: '黄磊' }, { name: '新日限额', type: 'text', value: '100000' }, { name: '新单笔限额', type: 'text', value: '50000' }, { name: '复核账号', type: 'text', value: '6217005830704520781' }] },
    { id: 'B075', businessCode: '40015', businessName: '电子银行签约', category: '客户维护业务', difficulty: '高级', description: '客户签约网上银行和手机银行。', reference: { accountNumber: '0730038771836239', customerName: '孙丽', services: '网上银行,手机银行', securityTool: 'U盾', checkAccount: '6222026493069407907' }, fields: [{ name: '账号', type: 'text', value: '0730038771836239' }, { name: '客户姓名', type: 'text', value: '孙丽' }, { name: '签约服务', type: 'select', value: '网上银行', options: ['网上银行', '手机银行', '电话银行'] }, { name: '安全工具', type: 'select', value: 'U盾', options: ['U盾', '短信验证', '密码器'] }, { name: '复核账号', type: 'text', value: '6222026493069407907' }] },
    { id: 'B076', businessCode: '40016', businessName: '电子银行解约', category: '客户维护业务', difficulty: '高级', description: '客户解除电子银行签约。', reference: { accountNumber: '0955501398308945', customerName: '孙丽', services: '网上银行', reason: '不再使用', checkAccount: '6226215113044603444' }, fields: [{ name: '账号', type: 'text', value: '0955501398308945' }, { name: '客户姓名', type: 'text', value: '孙丽' }, { name: '解约服务', type: 'select', value: '网上银行', options: ['网上银行', '手机银行', '电话银行'] }, { name: '复核账号', type: 'text', value: '6226215113044603444' }] },
    { id: 'B077', businessCode: '40017', businessName: '账户升降级', category: '客户维护业务', difficulty: '高级', description: '客户申请账户类型变更。', reference: { accountNumber: '2841170212270285', customerName: '郑浩', currentType: '二类户', newType: '一类户', reason: '需要更多功能', checkAccount: '6228485738613914605' }, fields: [{ name: '账号', type: 'text', value: '2841170212270285' }, { name: '客户姓名', type: 'text', value: '郑浩' }, { name: '变更类型', type: 'select', value: '二类户升一类户', options: ['一类户降二类户', '二类户升一类户', '三类户升二类户'] }, { name: '复核账号', type: 'text', value: '6228485738613914605' }] },
    { id: 'B078', businessCode: '40018', businessName: '继承过户', category: '特殊业务', difficulty: '高级', description: '办理已故客户存款继承。', reference: { deceasedAccount: '4145918128946480', deceasedName: '吴磊', heirName: '吴明', heirIdNumber: '872360190705476831', amount: '82992155', deathCertificate: 'DC20260801001' }, fields: [{ name: '被继承人账号', type: 'text', value: '4145918128946480' }, { name: '继承人姓名', type: 'text', value: '吴明' }, { name: '继承人身份证', type: 'text', value: '872360190705476831' }, { name: '金额', type: 'text', value: '82992155' }] },
    { id: 'B079', businessCode: '40019', businessName: '反洗钱可疑交易报告', category: '特殊业务', difficulty: '高级', description: '发现可疑交易需报告。', reference: { accountNumber: '5022926358623785', customerName: '马超', transactionAmount: '73186115', transactionCount: '5', suspiciousType: '频繁大额转账', checkAccount: '6225752631220528045' }, fields: [{ name: '账号', type: 'text', value: '5022926358623785' }, { name: '客户姓名', type: 'text', value: '马超' }, { name: '交易金额', type: 'text', value: '73186115' }, { name: '可疑类型', type: 'select', value: '频繁大额转账', options: ['频繁大额转账', '拆分交易', '异常时间交易', '与身份不符交易'] }, { name: '复核账号', type: 'text', value: '6225752631220528045' }] },
    { id: 'B080', businessCode: '40020', businessName: '客户信息新建', category: '客户维护业务', difficulty: '中级', description: '为新客户建立基本信息档案。', reference: { customerName: '张三', idType: '居民身份证', idNumber: '454281200946490696', phone: '13600136000', address: '北京市东城区长安街1号', checkAccount: '6217000182152495032' }, fields: [{ name: '客户姓名', type: 'text', value: '张三' }, { name: '证件类型', type: 'select', value: '居民身份证', options: ['居民身份证', '护照', '军官证'] }, { name: '证件号码', type: 'text', value: '454281200946490696' }, { name: '手机号', type: 'text', value: '13600136000' }, { name: '地址', type: 'text', value: '北京市东城区长安街1号' }, { name: '复核账号', type: 'text', value: '6217000182152495032' }] },
    { id: 'B081', businessCode: '50001', businessName: '个人转账凭证', category: '凭证类业务', difficulty: '中级', description: '客户办理个人转账后生成转账凭证，柜员核对并录入凭证要素。', reference: { cardNumber: '6228482598931981527', voucherNo: '2026082148353790', amount: '3500' }, fields: [{ name: '转出卡号', type: 'text', value: '6228482598931981527' }, { name: '凭证号', type: 'text', value: '2026082148353790' }, { name: '金额', type: 'text', value: '3500' }] },
    { id: 'B082', businessCode: '50002', businessName: '现金存款凭证', category: '凭证类业务', difficulty: '中级', description: '客户办理现金存款后生成存款凭证，录入账号与凭证信息。', reference: { accountNumber: '6228482644187194199', voucherNo: '2026010338051044', amount: '5000' }, fields: [{ name: '账号', type: 'text', value: '6228482644187194199' }, { name: '凭证号', type: 'text', value: '2026010338051044' }, { name: '金额', type: 'text', value: '5000' }] },
    { id: 'B083', businessCode: '50003', businessName: '现金取款凭证', category: '凭证类业务', difficulty: '中级', description: '客户办理现金取款后生成取款凭证，录入卡号与凭证信息。', reference: { cardNumber: '6226213356623604547', voucherNo: '2026091985518515', amount: '2000' }, fields: [{ name: '卡号', type: 'text', value: '6226213356623604547' }, { name: '凭证号', type: 'text', value: '2026091985518515' }, { name: '金额', type: 'text', value: '2000' }] },
    { id: 'B084', businessCode: '50004', businessName: '转账汇款回单', category: '凭证类业务', difficulty: '高级', description: '客户转账完成后打印汇款回单，柜员核对回单要素。', reference: { transactionId: '2026011128084662', payeeAccount: '6217000744803155412', amount: '12000', fee: '12' }, fields: [{ name: '交易流水号', type: 'text', value: '2026011128084662' }, { name: '收款账号', type: 'text', value: '6217000744803155412' }, { name: '金额', type: 'text', value: '12000' }] },
    { id: 'B085', businessCode: '50005', businessName: '跨行汇款回单', category: '凭证类业务', difficulty: '高级', description: '客户办理跨行汇款后打印回单，录入流水与收款信息。', reference: { transactionId: '2026070491385659', toAccount: '6225759269989162137', amount: '25000' }, fields: [{ name: '交易流水号', type: 'text', value: '2026070491385659' }, { name: '转入账号', type: 'text', value: '6225759269989162137' }, { name: '金额', type: 'text', value: '25000' }] },
    { id: 'B086', businessCode: '50006', businessName: '个人定期存单', category: '凭证类业务', difficulty: '高级', description: '客户办理定期存款开户，柜员打印定期存单并核对要素。', reference: { depositAccount: '6395773700409280', accountNumber: '6212269880490019367', amount: '79739846', term: '一年' }, fields: [{ name: '存单账号', type: 'text', value: '6395773700409280' }, { name: '存款账号', type: 'text', value: '6212269880490019367' }, { name: '金额', type: 'text', value: '79739846' }] },
    { id: 'B087', businessCode: '50007', businessName: '大额存单', category: '凭证类业务', difficulty: '高级', description: '客户购买大额存单，柜员录入存单账号与金额。', reference: { depositAccount: '3158896704676650', amount: '66320786', term: '三年', rate: '2.15%', checkAccount: '6217001603584958171' }, fields: [{ name: '存单账号', type: 'text', value: '3158896704676650' }, { name: '金额', type: 'text', value: '66320786' }, { name: '复核账号', type: 'text', value: '6217001603584958171' }] },
    { id: 'B088', businessCode: '50008', businessName: '银行承兑汇票', category: '凭证类业务', difficulty: '高级', description: '企业持银行承兑汇票到柜面，柜员录入汇票要素。', reference: { billNumber: '2026071773866726', acceptorAccount: '6222023760655819908', amount: '81268782', expiryDate: '20270201' }, fields: [{ name: '汇票号码', type: 'text', value: '2026071773866726' }, { name: '承兑人账号', type: 'text', value: '6222023760655819908' }, { name: '金额', type: 'text', value: '81268782' }] },
    { id: 'B089', businessCode: '50009', businessName: '商业承兑汇票', category: '凭证类业务', difficulty: '高级', description: '企业持商业承兑汇票到柜面，录入汇票号码与收款信息。', reference: { billNumber: '2026032701958244', payeeAccount: '6216610232954832025', amount: '4219444' }, fields: [{ name: '汇票号码', type: 'text', value: '2026032701958244' }, { name: '收款账号', type: 'text', value: '6216610232954832025' }, { name: '金额', type: 'text', value: '4219444' }] },
    { id: 'B090', businessCode: '50010', businessName: '转账支票', category: '凭证类业务', difficulty: '高级', description: '客户持转账支票办理业务，柜员录入支票要素。', reference: { checkNumber: '2026091693790211', payerAccount: '6222022191417459398', amount: '80000' }, fields: [{ name: '支票号码', type: 'text', value: '2026091693790211' }, { name: '付款账号', type: 'text', value: '6222022191417459398' }, { name: '金额', type: 'text', value: '80000' }] },
    { id: 'B091', businessCode: '50011', businessName: '现金支票', category: '凭证类业务', difficulty: '高级', description: '客户持现金支票取现，柜员录入支票号码与收款账号。', reference: { checkNumber: '2026112111575163', payeeAccount: '6226219816413261802', amount: '50000' }, fields: [{ name: '支票号码', type: 'text', value: '2026112111575163' }, { name: '收款账号', type: 'text', value: '6226219816413261802' }, { name: '金额', type: 'text', value: '50000' }] },
    { id: 'B092', businessCode: '50012', businessName: '银行本票', category: '凭证类业务', difficulty: '高级', description: '客户持银行本票办理兑付，柜员录入本票要素。', reference: { draftNumber: '2026062028580409', payeeAccount: '6217008150549723855', amount: '31094491' }, fields: [{ name: '本票号码', type: 'text', value: '2026062028580409' }, { name: '收款账号', type: 'text', value: '6217008150549723855' }, { name: '金额', type: 'text', value: '31094491' }] },
    { id: 'B093', businessCode: '50013', businessName: '信用卡账单回单', category: '凭证类业务', difficulty: '高级', description: '客户信用卡还款后打印回单，柜员核对还款要素。', reference: { cardNumber: '6216616274869256597', billMonth: '202607', totalAmount: '12580', transactionId: '2026102778300160' }, fields: [{ name: '信用卡号', type: 'text', value: '6216616274869256597' }, { name: '账单月份', type: 'text', value: '202607' }, { name: '账单金额', type: 'text', value: '12580' }, { name: '还款流水号', type: 'text', value: '2026102778300160' }] },
    { id: 'B094', businessCode: '50014', businessName: '借记卡开卡凭证', category: '凭证类业务', difficulty: '中级', description: '客户新开借记卡，柜员录入新卡号与客户证件信息。', reference: { cardNumber: '6228485469522748666', idNumber: '926917199717593644' }, fields: [{ name: '新卡号', type: 'text', value: '6228485469522748666' }, { name: '身份证号', type: 'text', value: '926917199717593644' }] },
    { id: 'B095', businessCode: '50015', businessName: '银行卡挂失凭证', category: '凭证类业务', difficulty: '中级', description: '客户办理银行卡挂失，柜员录入卡号与挂失凭证号。', reference: { cardNumber: '6217006910819684273', voucherNo: '2026111400958073' }, fields: [{ name: '卡号', type: 'text', value: '6217006910819684273' }, { name: '凭证号', type: 'text', value: '2026111400958073' }] },
    { id: 'B096', businessCode: '50016', businessName: '电子回单', category: '凭证类业务', difficulty: '高级', description: '客户申请打印电子回单，柜员录入回单编号与流水号。', reference: { receiptNumber: '2026042204990830', transactionId: '2026081149016746', amount: '6800' }, fields: [{ name: '回单编号', type: 'text', value: '2026042204990830' }, { name: '交易流水号', type: 'text', value: '2026081149016746' }, { name: '金额', type: 'text', value: '6800' }] },
    { id: 'B097', businessCode: '50017', businessName: '批量转账凭证', category: '凭证类业务', difficulty: '高级', description: '企业办理批量转账生成凭证，柜员录入批次与金额信息。', reference: { batchId: '2026072058085697', fromAccount: '6225754931675919030', totalCount: '50', totalAmount: '11849450' }, fields: [{ name: '批次号', type: 'text', value: '2026072058085697' }, { name: '转出账号', type: 'text', value: '6225754931675919030' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '11849450' }] },
    { id: 'B098', businessCode: '50018', businessName: '工资代发回单', category: '凭证类业务', difficulty: '高级', description: '企业工资代发完成后打印回单，柜员核对发放信息。', reference: { batchId: '2026110383041498', companyAccount: '6225756498828902816', totalCount: '35', totalAmount: '22017071' }, fields: [{ name: '批次号', type: 'text', value: '2026110383041498' }, { name: '企业账号', type: 'text', value: '6225756498828902816' }, { name: '发放人数', type: 'text', value: '35' }, { name: '发放总额', type: 'text', value: '22017071' }] },
    { id: 'B099', businessCode: '50019', businessName: '外汇汇款回单', category: '凭证类业务', difficulty: '高级', description: '客户办理跨境汇款后打印回单，柜员录入汇款要素。', reference: { transactionId: '2026050395720155', swiftCode: 'BOFAUS3N', usdAmount: '10000', checkAccount: '6212261270097170722' }, fields: [{ name: '汇款流水号', type: 'text', value: '2026050395720155' }, { name: 'SWIFT代码', type: 'text', value: 'BOFAUS3N' }, { name: '美元金额', type: 'text', value: '10000' }, { name: '复核账号', type: 'text', value: '6212261270097170722' }] },
    { id: 'B100', businessCode: '50020', businessName: '贷款放款凭证', category: '凭证类业务', difficulty: '高级', description: '个人贷款审批通过后放款，柜员录入放款凭证要素。', reference: { loanAccount: '2811844597053755', accountNumber: '6226219554690757834', amount: '61465142', term: '36个月' }, fields: [{ name: '贷款账号', type: 'text', value: '2811844597053755' }, { name: '收款账号', type: 'text', value: '6226219554690757834' }, { name: '贷款金额', type: 'text', value: '61465142' }] },
    { id: 'B101', businessCode: '50021', businessName: '贷款还款回单', category: '凭证类业务', difficulty: '高级', description: '客户提前还款后打印回单，柜员录入还款信息。', reference: { transactionId: '2026090255150563', loanAccount: '9376174803341778', repayAmount: '1439141' }, fields: [{ name: '还款流水号', type: 'text', value: '2026090255150563' }, { name: '贷款账号', type: 'text', value: '9376174803341778' }, { name: '还款金额', type: 'text', value: '1439141' }] },
    { id: 'B102', businessCode: '50022', businessName: '社保缴费回单', category: '凭证类业务', difficulty: '高级', description: '个人缴纳社保后打印回单，柜员录入缴费信息。', reference: { transactionId: '2026071655829217', socialSecurityNo: '143652199278059291', amount: '1500' }, fields: [{ name: '缴费流水号', type: 'text', value: '2026071655829217' }, { name: '社保号', type: 'text', value: '143652199278059291' }, { name: '缴费金额', type: 'text', value: '1500' }] },
    { id: 'B103', businessCode: '50023', businessName: '税款缴纳回单', category: '凭证类业务', difficulty: '高级', description: '企业缴纳税款后打印回单，柜员录入缴税信息。', reference: { transactionId: '2026101713672044', companyAccount: '6216614927633704059', taxPeriod: '202607', amount: '35000' }, fields: [{ name: '缴税流水号', type: 'text', value: '2026101713672044' }, { name: '缴税账号', type: 'text', value: '6216614927633704059' }, { name: '税期', type: 'text', value: '202607' }, { name: '金额', type: 'text', value: '35000' }] },
    { id: 'B104', businessCode: '50024', businessName: '凭证补打', category: '凭证类业务', difficulty: '高级', description: '客户申请补打交易凭证，柜员录入原凭证号与流水号。', reference: { voucherNo: '2026030820496264', transactionId: '2026030153375785', amount: '3000' }, fields: [{ name: '原凭证号', type: 'text', value: '2026030820496264' }, { name: '交易流水号', type: 'text', value: '2026030153375785' }, { name: '金额', type: 'text', value: '3000' }] },
    { id: 'B105', businessCode: '50025', businessName: '存单挂失凭证', category: '凭证类业务', difficulty: '高级', description: '客户定期存单遗失办理挂失，柜员录入存单与凭证信息。', reference: { depositAccount: '7671461846974020', cardNumber: '6226219366793854701', voucherNo: '2026050435227058' }, fields: [{ name: '存单账号', type: 'text', value: '7671461846974020' }, { name: '卡号', type: 'text', value: '6226219366793854701' }, { name: '凭证号', type: 'text', value: '2026050435227058' }] },
    { id: 'B106', businessCode: '60001', businessName: '大额协定存款', category: '高级业务', difficulty: '高级', description: '企业办理协定存款，柜员录入企业账号与存款金额。', reference: { companyAccount: '6212267607811628853', amount: '39771658', checkAccount: '6216618497728889823' }, fields: [{ name: '企业账号', type: 'text', value: '6212267607811628853' }, { name: '金额', type: 'text', value: '39771658' }, { name: '复核账号', type: 'text', value: '6216618497728889823' }] },
    { id: 'B107', businessCode: '60002', businessName: '大额协定存款', category: '高级业务', difficulty: '高级', description: '企业办理协定存款，柜员录入企业账号与存款金额。', reference: { companyAccount: '6212260516252176891', amount: '60590729', checkAccount: '6212268569106796911' }, fields: [{ name: '企业账号', type: 'text', value: '6212260516252176891' }, { name: '金额', type: 'text', value: '60590729' }, { name: '复核账号', type: 'text', value: '6212268569106796911' }] },
    { id: 'B108', businessCode: '60003', businessName: '单位通知存款', category: '高级业务', difficulty: '高级', description: '单位办理七天通知存款，柜员录入账号与凭证要素。', reference: { accountNumber: '6216613706889802697', voucherNo: '2026121726190700', amount: '57766' }, fields: [{ name: '单位账号', type: 'text', value: '6216613706889802697' }, { name: '凭证号', type: 'text', value: '2026121726190700' }, { name: '金额', type: 'text', value: '57766' }] },
    { id: 'B109', businessCode: '60004', businessName: '单位通知存款', category: '高级业务', difficulty: '高级', description: '单位办理七天通知存款，柜员录入账号与凭证要素。', reference: { accountNumber: '6226211935816284365', voucherNo: '2026061988100613', amount: '16214481' }, fields: [{ name: '单位账号', type: 'text', value: '6226211935816284365' }, { name: '凭证号', type: 'text', value: '2026061988100613' }, { name: '金额', type: 'text', value: '16214481' }] },
    { id: 'B110', businessCode: '60005', businessName: '大额存单转让', category: '高级业务', difficulty: '高级', description: '客户将大额存单转让给他人，柜员录入存单与受让信息。', reference: { depositAccount: '0271826939784249', assigneeAccount: '6222027604932734454', amount: '32612711' }, fields: [{ name: '存单账号', type: 'text', value: '0271826939784249' }, { name: '受让账号', type: 'text', value: '6222027604932734454' }, { name: '金额', type: 'text', value: '32612711' }] },
    { id: 'B111', businessCode: '60006', businessName: '大额存单转让', category: '高级业务', difficulty: '高级', description: '客户将大额存单转让给他人，柜员录入存单与受让信息。', reference: { depositAccount: '3949061980261099', assigneeAccount: '6217006201948503356', amount: '52936854' }, fields: [{ name: '存单账号', type: 'text', value: '3949061980261099' }, { name: '受让账号', type: 'text', value: '6217006201948503356' }, { name: '金额', type: 'text', value: '52936854' }] },
    { id: 'B112', businessCode: '60007', businessName: '银行承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持银承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026042527522163', discounterAccount: '6217009425207037809', amount: '10969470' }, fields: [{ name: '汇票号码', type: 'text', value: '2026042527522163' }, { name: '贴现账号', type: 'text', value: '6217009425207037809' }, { name: '金额', type: 'text', value: '10969470' }] },
    { id: 'B113', businessCode: '60008', businessName: '银行承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持银承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026090412053479', discounterAccount: '6212269213609522057', amount: '31641822' }, fields: [{ name: '汇票号码', type: 'text', value: '2026090412053479' }, { name: '贴现账号', type: 'text', value: '6212269213609522057' }, { name: '金额', type: 'text', value: '31641822' }] },
    { id: 'B114', businessCode: '60009', businessName: '商业承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持商承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026021611060160', discounterAccount: '6217008109475403833', amount: '95586617' }, fields: [{ name: '汇票号码', type: 'text', value: '2026021611060160' }, { name: '贴现账号', type: 'text', value: '6217008109475403833' }, { name: '金额', type: 'text', value: '95586617' }] },
    { id: 'B115', businessCode: '60010', businessName: '商业承兑汇票贴现', category: '高级业务', difficulty: '高级', description: '企业持商承汇票办理贴现，柜员录入汇票要素。', reference: { billNumber: '2026062682350189', discounterAccount: '6212267527782339415', amount: '37009268' }, fields: [{ name: '汇票号码', type: 'text', value: '2026062682350189' }, { name: '贴现账号', type: 'text', value: '6212267527782339415' }, { name: '金额', type: 'text', value: '37009268' }] },
    { id: 'B116', businessCode: '60011', businessName: '票据转贴现', category: '高级业务', difficulty: '高级', description: '银行之间办理票据转贴现，柜员录入票据信息。', reference: { billNumber: '2026121192066757', fromAccount: '6216613255745894035', amount: '33813926' }, fields: [{ name: '票据号码', type: 'text', value: '2026121192066757' }, { name: '转出账号', type: 'text', value: '6216613255745894035' }, { name: '金额', type: 'text', value: '33813926' }] },
    { id: 'B117', businessCode: '60012', businessName: '票据转贴现', category: '高级业务', difficulty: '高级', description: '银行之间办理票据转贴现，柜员录入票据信息。', reference: { billNumber: '2026052306180252', fromAccount: '6226216383462419859', amount: '51880199' }, fields: [{ name: '票据号码', type: 'text', value: '2026052306180252' }, { name: '转出账号', type: 'text', value: '6226216383462419859' }, { name: '金额', type: 'text', value: '51880199' }] },
    { id: 'B118', businessCode: '60013', businessName: '票据质押', category: '高级业务', difficulty: '高级', description: '企业以票据质押融资，柜员录入质押要素。', reference: { billNumber: '2026111534199031', pledgeAccount: '6216619983542391442', amount: '93980945' }, fields: [{ name: '票据号码', type: 'text', value: '2026111534199031' }, { name: '质押账号', type: 'text', value: '6216619983542391442' }, { name: '金额', type: 'text', value: '93980945' }] },
    { id: 'B119', businessCode: '60014', businessName: '票据质押', category: '高级业务', difficulty: '高级', description: '企业以票据质押融资，柜员录入质押要素。', reference: { billNumber: '2026111078388398', pledgeAccount: '6228489794631028247', amount: '78661652' }, fields: [{ name: '票据号码', type: 'text', value: '2026111078388398' }, { name: '质押账号', type: 'text', value: '6228489794631028247' }, { name: '金额', type: 'text', value: '78661652' }] },
    { id: 'B120', businessCode: '60015', businessName: '出口信用证', category: '高级业务', difficulty: '高级', description: '企业出口收汇凭信用证结算，柜员录入信用证要素。', reference: { letterCreditNo: '2026101459627551', beneficiaryAccount: '6212269221969365728', amount: '41656891' }, fields: [{ name: '信用证号', type: 'text', value: '2026101459627551' }, { name: '受益人账号', type: 'text', value: '6212269221969365728' }, { name: '金额', type: 'text', value: '41656891' }] },
    { id: 'B121', businessCode: '60016', businessName: '出口信用证', category: '高级业务', difficulty: '高级', description: '企业出口收汇凭信用证结算，柜员录入信用证要素。', reference: { letterCreditNo: '2026102883483208', beneficiaryAccount: '6222029045750984946', amount: '3056520' }, fields: [{ name: '信用证号', type: 'text', value: '2026102883483208' }, { name: '受益人账号', type: 'text', value: '6222029045750984946' }, { name: '金额', type: 'text', value: '3056520' }] },
    { id: 'B122', businessCode: '60017', businessName: '进口信用证', category: '高级业务', difficulty: '高级', description: '企业进口开立信用证，柜员录入开证要素。', reference: { letterCreditNo: '2026112451853320', issuingAccount: '6222026671483937506', amount: '93353002' }, fields: [{ name: '信用证号', type: 'text', value: '2026112451853320' }, { name: '开证账号', type: 'text', value: '6222026671483937506' }, { name: '金额', type: 'text', value: '93353002' }] },
    { id: 'B123', businessCode: '60018', businessName: '进口信用证', category: '高级业务', difficulty: '高级', description: '企业进口开立信用证，柜员录入开证要素。', reference: { letterCreditNo: '2026032720779608', issuingAccount: '6222027905820314626', amount: '13880597' }, fields: [{ name: '信用证号', type: 'text', value: '2026032720779608' }, { name: '开证账号', type: 'text', value: '6222027905820314626' }, { name: '金额', type: 'text', value: '13880597' }] },
    { id: 'B124', businessCode: '60019', businessName: '跟单托收', category: '高级业务', difficulty: '高级', description: '企业办理出口跟单托收，柜员录入托收要素。', reference: { collectionNo: '2026030130917196', payeeAccount: '6217003427162331280', amount: '96067466' }, fields: [{ name: '托收号', type: 'text', value: '2026030130917196' }, { name: '收款账号', type: 'text', value: '6217003427162331280' }, { name: '金额', type: 'text', value: '96067466' }] },
    { id: 'B125', businessCode: '60020', businessName: '跟单托收', category: '高级业务', difficulty: '高级', description: '企业办理出口跟单托收，柜员录入托收要素。', reference: { collectionNo: '2026070967712250', payeeAccount: '6226215581076125769', amount: '37072735' }, fields: [{ name: '托收号', type: 'text', value: '2026070967712250' }, { name: '收款账号', type: 'text', value: '6226215581076125769' }, { name: '金额', type: 'text', value: '37072735' }] },
    { id: 'B126', businessCode: '60021', businessName: '光票托收', category: '高级业务', difficulty: '高级', description: '客户办理光票托收业务，柜员录入托收信息。', reference: { collectionNo: '2026042594280136', payeeAccount: '6222028114918323727', amount: '67109279' }, fields: [{ name: '托收号', type: 'text', value: '2026042594280136' }, { name: '收款账号', type: 'text', value: '6222028114918323727' }, { name: '金额', type: 'text', value: '67109279' }] },
    { id: 'B127', businessCode: '60022', businessName: '光票托收', category: '高级业务', difficulty: '高级', description: '客户办理光票托收业务，柜员录入托收信息。', reference: { collectionNo: '2026090253781454', payeeAccount: '6226216107463854198', amount: '36870158' }, fields: [{ name: '托收号', type: 'text', value: '2026090253781454' }, { name: '收款账号', type: 'text', value: '6226216107463854198' }, { name: '金额', type: 'text', value: '36870158' }] },
    { id: 'B128', businessCode: '60023', businessName: '银行保函', category: '高级业务', difficulty: '高级', description: '企业申请银行保函，柜员录入保函要素。', reference: { guaranteeNo: '2026072650452191', applicantAccount: '6226212924479380925', amount: '3775189' }, fields: [{ name: '保函编号', type: 'text', value: '2026072650452191' }, { name: '申请人账号', type: 'text', value: '6226212924479380925' }, { name: '金额', type: 'text', value: '3775189' }] },
    { id: 'B129', businessCode: '60024', businessName: '银行保函', category: '高级业务', difficulty: '高级', description: '企业申请银行保函，柜员录入保函要素。', reference: { guaranteeNo: '2026100966863298', applicantAccount: '6226216050170733182', amount: '72994573' }, fields: [{ name: '保函编号', type: 'text', value: '2026100966863298' }, { name: '申请人账号', type: 'text', value: '6226216050170733182' }, { name: '金额', type: 'text', value: '72994573' }] },
    { id: 'B130', businessCode: '60025', businessName: '履约保函', category: '高级业务', difficulty: '高级', description: '企业申请履约保函，柜员录入保函要素。', reference: { guaranteeNo: '2026040330153435', applicantAccount: '6222028663967319440', amount: '20990885' }, fields: [{ name: '保函编号', type: 'text', value: '2026040330153435' }, { name: '申请人账号', type: 'text', value: '6222028663967319440' }, { name: '金额', type: 'text', value: '20990885' }] },
    { id: 'B131', businessCode: '60026', businessName: '履约保函', category: '高级业务', difficulty: '高级', description: '企业申请履约保函，柜员录入保函要素。', reference: { guaranteeNo: '2026061203225660', applicantAccount: '6226212682720290737', amount: '23033515' }, fields: [{ name: '保函编号', type: 'text', value: '2026061203225660' }, { name: '申请人账号', type: 'text', value: '6226212682720290737' }, { name: '金额', type: 'text', value: '23033515' }] },
    { id: 'B132', businessCode: '60027', businessName: '结汇', category: '高级业务', difficulty: '高级', description: '客户将外汇结汇为人民币，柜员录入结汇要素。', reference: { settleNo: '2026040324237698', accountNumber: '6216617264042606536', usdAmount: '47110557', cnyAmount: '18312426' }, fields: [{ name: '结汇流水号', type: 'text', value: '2026040324237698' }, { name: '账号', type: 'text', value: '6216617264042606536' }, { name: '美元金额', type: 'text', value: '47110557' }, { name: '人民币金额', type: 'text', value: '18312426' }] },
    { id: 'B133', businessCode: '60028', businessName: '结汇', category: '高级业务', difficulty: '高级', description: '客户将外汇结汇为人民币，柜员录入结汇要素。', reference: { settleNo: '2026091955122029', accountNumber: '6212260195916614660', usdAmount: '47065888', cnyAmount: '92426169' }, fields: [{ name: '结汇流水号', type: 'text', value: '2026091955122029' }, { name: '账号', type: 'text', value: '6212260195916614660' }, { name: '美元金额', type: 'text', value: '47065888' }, { name: '人民币金额', type: 'text', value: '92426169' }] },
    { id: 'B134', businessCode: '60029', businessName: '售汇', category: '高级业务', difficulty: '高级', description: '客户购汇用于境外支付，柜员录入售汇要素。', reference: { sellNo: '2026062068891986', accountNumber: '6225751332503858727', usdAmount: '27079596', cnyAmount: '82995657' }, fields: [{ name: '售汇流水号', type: 'text', value: '2026062068891986' }, { name: '账号', type: 'text', value: '6225751332503858727' }, { name: '美元金额', type: 'text', value: '27079596' }, { name: '人民币金额', type: 'text', value: '82995657' }] },
    { id: 'B135', businessCode: '60030', businessName: '售汇', category: '高级业务', difficulty: '高级', description: '客户购汇用于境外支付，柜员录入售汇要素。', reference: { sellNo: '2026052230015471', accountNumber: '6212267385768750562', usdAmount: '89230281', cnyAmount: '78163950' }, fields: [{ name: '售汇流水号', type: 'text', value: '2026052230015471' }, { name: '账号', type: 'text', value: '6212267385768750562' }, { name: '美元金额', type: 'text', value: '89230281' }, { name: '人民币金额', type: 'text', value: '78163950' }] },
    { id: 'B136', businessCode: '60031', businessName: '出口收汇', category: '高级业务', difficulty: '高级', description: '企业出口货款到账办理入账，柜员录入收汇要素。', reference: { remitNo: '2026071334819916', receivingAccount: '6225752083299306400', amount: '76449329' }, fields: [{ name: '收汇流水号', type: 'text', value: '2026071334819916' }, { name: '收汇账号', type: 'text', value: '6225752083299306400' }, { name: '金额', type: 'text', value: '76449329' }] },
    { id: 'B137', businessCode: '60032', businessName: '出口收汇', category: '高级业务', difficulty: '高级', description: '企业出口货款到账办理入账，柜员录入收汇要素。', reference: { remitNo: '2026102305547263', receivingAccount: '6226216208974458295', amount: '41748729' }, fields: [{ name: '收汇流水号', type: 'text', value: '2026102305547263' }, { name: '收汇账号', type: 'text', value: '6226216208974458295' }, { name: '金额', type: 'text', value: '41748729' }] },
    { id: 'B138', businessCode: '60033', businessName: '进口付汇', category: '高级业务', difficulty: '高级', description: '企业进口对外付汇，柜员录入付汇要素。', reference: { remitNo: '2026040294799723', payingAccount: '6216612848582502165', amount: '78573659' }, fields: [{ name: '付汇流水号', type: 'text', value: '2026040294799723' }, { name: '付汇账号', type: 'text', value: '6216612848582502165' }, { name: '金额', type: 'text', value: '78573659' }] },
    { id: 'B139', businessCode: '60034', businessName: '进口付汇', category: '高级业务', difficulty: '高级', description: '企业进口对外付汇，柜员录入付汇要素。', reference: { remitNo: '2026051047513252', payingAccount: '6226213120600049351', amount: '34843791' }, fields: [{ name: '付汇流水号', type: 'text', value: '2026051047513252' }, { name: '付汇账号', type: 'text', value: '6226213120600049351' }, { name: '金额', type: 'text', value: '34843791' }] },
    { id: 'B140', businessCode: '60035', businessName: '跨境人民币结算', category: '高级业务', difficulty: '高级', description: '企业办理跨境人民币结算，柜员录入结算要素。', reference: { settleNo: '2026070373191527', settlementAccount: '6212260613461187957', amount: '68392354' }, fields: [{ name: '结算流水号', type: 'text', value: '2026070373191527' }, { name: '结算账号', type: 'text', value: '6212260613461187957' }, { name: '金额', type: 'text', value: '68392354' }] },
    { id: 'B141', businessCode: '60036', businessName: '跨境人民币结算', category: '高级业务', difficulty: '高级', description: '企业办理跨境人民币结算，柜员录入结算要素。', reference: { settleNo: '2026030542491552', settlementAccount: '6212264508032707828', amount: '75726461' }, fields: [{ name: '结算流水号', type: 'text', value: '2026030542491552' }, { name: '结算账号', type: 'text', value: '6212264508032707828' }, { name: '金额', type: 'text', value: '75726461' }] },
    { id: 'B142', businessCode: '60037', businessName: '远期结售汇', category: '高级业务', difficulty: '高级', description: '企业与银行签订远期结售汇合约，柜员录入合约要素。', reference: { swapNo: '2026091729855714', accountNumber: '6212260379222858894', amount: '24271574' }, fields: [{ name: '远期编号', type: 'text', value: '2026091729855714' }, { name: '账号', type: 'text', value: '6212260379222858894' }, { name: '金额', type: 'text', value: '24271574' }] },
    { id: 'B143', businessCode: '60038', businessName: '远期结售汇', category: '高级业务', difficulty: '高级', description: '企业与银行签订远期结售汇合约，柜员录入合约要素。', reference: { swapNo: '2026042367084434', accountNumber: '6217008243199181662', amount: '49109781' }, fields: [{ name: '远期编号', type: 'text', value: '2026042367084434' }, { name: '账号', type: 'text', value: '6217008243199181662' }, { name: '金额', type: 'text', value: '49109781' }] },
    { id: 'B144', businessCode: '60039', businessName: '外汇期权', category: '高级业务', difficulty: '高级', description: '企业买入外汇期权，柜员录入期权要素。', reference: { optionNo: '2026102034933743', accountNumber: '6226217464945406462', amount: '44508349' }, fields: [{ name: '期权编号', type: 'text', value: '2026102034933743' }, { name: '账号', type: 'text', value: '6226217464945406462' }, { name: '金额', type: 'text', value: '44508349' }] },
    { id: 'B145', businessCode: '60040', businessName: '外汇期权', category: '高级业务', difficulty: '高级', description: '企业买入外汇期权，柜员录入期权要素。', reference: { optionNo: '2026082302766562', accountNumber: '6212260950351718677', amount: '31855548' }, fields: [{ name: '期权编号', type: 'text', value: '2026082302766562' }, { name: '账号', type: 'text', value: '6212260950351718677' }, { name: '金额', type: 'text', value: '31855548' }] },
    { id: 'B146', businessCode: '60041', businessName: '批量代发工资', category: '高级业务', difficulty: '高级', description: '企业批量代发工资，柜员录入批次与金额信息。', reference: { batchId: '2026072851377916', companyAccount: '6228481168955247667', totalCount: '34', totalAmount: '4991790' }, fields: [{ name: '批次号', type: 'text', value: '2026072851377916' }, { name: '企业账号', type: 'text', value: '6228481168955247667' }, { name: '总笔数', type: 'text', value: '34' }, { name: '总金额', type: 'text', value: '4991790' }] },
    { id: 'B147', businessCode: '60042', businessName: '批量代发工资', category: '高级业务', difficulty: '高级', description: '企业批量代发工资，柜员录入批次与金额信息。', reference: { batchId: '2026061719225172', companyAccount: '6217005776740711647', totalCount: '50', totalAmount: '18029574' }, fields: [{ name: '批次号', type: 'text', value: '2026061719225172' }, { name: '企业账号', type: 'text', value: '6217005776740711647' }, { name: '总笔数', type: 'text', value: '50' }, { name: '总金额', type: 'text', value: '18029574' }] },
    { id: 'B148', businessCode: '60043', businessName: '批量代扣', category: '高级业务', difficulty: '高级', description: '企业委托银行批量代扣，柜员录入批次信息。', reference: { batchId: '2026122493944167', companyAccount: '6228486517187243727', totalCount: '11', totalAmount: '29541326' }, fields: [{ name: '批次号', type: 'text', value: '2026122493944167' }, { name: '企业账号', type: 'text', value: '6228486517187243727' }, { name: '总笔数', type: 'text', value: '11' }, { name: '总金额', type: 'text', value: '29541326' }] },
    { id: 'B149', businessCode: '60044', businessName: '批量代扣', category: '高级业务', difficulty: '高级', description: '企业委托银行批量代扣，柜员录入批次信息。', reference: { batchId: '2026011140054972', companyAccount: '6217002188939730318', totalCount: '12', totalAmount: '6396029' }, fields: [{ name: '批次号', type: 'text', value: '2026011140054972' }, { name: '企业账号', type: 'text', value: '6217002188939730318' }, { name: '总笔数', type: 'text', value: '12' }, { name: '总金额', type: 'text', value: '6396029' }] },
    { id: 'B150', businessCode: '60045', businessName: '银企直连转账', category: '高级业务', difficulty: '高级', description: '企业通过银企直连发起大额转账，柜员核对划款要素。', reference: { transferNo: '2026041617367772', transferAccount: '6216612225953441028', amount: '5590984' }, fields: [{ name: '划款流水号', type: 'text', value: '2026041617367772' }, { name: '划款账号', type: 'text', value: '6216612225953441028' }, { name: '金额', type: 'text', value: '5590984' }] },
    { id: 'B151', businessCode: '60046', businessName: '银企直连转账', category: '高级业务', difficulty: '高级', description: '企业通过银企直连发起大额转账，柜员核对划款要素。', reference: { transferNo: '2026041405825969', transferAccount: '6222025097640770252', amount: '18508535' }, fields: [{ name: '划款流水号', type: 'text', value: '2026041405825969' }, { name: '划款账号', type: 'text', value: '6222025097640770252' }, { name: '金额', type: 'text', value: '18508535' }] },
    { id: 'B152', businessCode: '60047', businessName: '大额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过大额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026010875409792', payeeAccount: '6216614903470382192', amount: '96943496' }, fields: [{ name: '支付流水号', type: 'text', value: '2026010875409792' }, { name: '收款账号', type: 'text', value: '6216614903470382192' }, { name: '金额', type: 'text', value: '96943496' }] },
    { id: 'B153', businessCode: '60048', businessName: '大额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过大额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026081514111608', payeeAccount: '6226215160460577768', amount: '93552095' }, fields: [{ name: '支付流水号', type: 'text', value: '2026081514111608' }, { name: '收款账号', type: 'text', value: '6226215160460577768' }, { name: '金额', type: 'text', value: '93552095' }] },
    { id: 'B154', businessCode: '60049', businessName: '小额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过小额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026072315784831', payeeAccount: '0200168673661367101', amount: '4102860' }, fields: [{ name: '支付流水号', type: 'text', value: '2026072315784831' }, { name: '收款账号', type: 'text', value: '0200168673661367101' }, { name: '金额', type: 'text', value: '4102860' }] },
    { id: 'B155', businessCode: '60050', businessName: '小额支付系统汇款', category: '高级业务', difficulty: '高级', description: '通过小额支付系统办理汇款，柜员录入支付要素。', reference: { paymentNo: '2026111038851580', payeeAccount: '6216612984331697996', amount: '59558716' }, fields: [{ name: '支付流水号', type: 'text', value: '2026111038851580' }, { name: '收款账号', type: 'text', value: '6216612984331697996' }, { name: '金额', type: 'text', value: '59558716' }] },
    { id: 'B156', businessCode: '60051', businessName: '同城票据交换', category: '高级业务', difficulty: '高级', description: '企业票据通过同城交换清算，柜员录入交换要素。', reference: { exchangeNo: '2026121469265801', payeeAccount: '6228487985609215608', amount: '57688972' }, fields: [{ name: '交换流水号', type: 'text', value: '2026121469265801' }, { name: '收款账号', type: 'text', value: '6228487985609215608' }, { name: '金额', type: 'text', value: '57688972' }] },
    { id: 'B157', businessCode: '60052', businessName: '同城票据交换', category: '高级业务', difficulty: '高级', description: '企业票据通过同城交换清算，柜员录入交换要素。', reference: { exchangeNo: '2026111201002728', payeeAccount: '6212260119710813435', amount: '41747785' }, fields: [{ name: '交换流水号', type: 'text', value: '2026111201002728' }, { name: '收款账号', type: 'text', value: '6212260119710813435' }, { name: '金额', type: 'text', value: '41747785' }] },
    { id: 'B158', businessCode: '60053', businessName: '集中代收付', category: '高级业务', difficulty: '高级', description: '单位委托银行集中代收付，柜员录入批次信息。', reference: { batchId: '2026102804122731', accountNumber: '6217003202142944936', totalCount: '64', totalAmount: '94626535' }, fields: [{ name: '批次号', type: 'text', value: '2026102804122731' }, { name: '单位账号', type: 'text', value: '6217003202142944936' }, { name: '总笔数', type: 'text', value: '64' }, { name: '总金额', type: 'text', value: '94626535' }] },
    { id: 'B159', businessCode: '60054', businessName: '集中代收付', category: '高级业务', difficulty: '高级', description: '单位委托银行集中代收付，柜员录入批次信息。', reference: { batchId: '2026071761040509', accountNumber: '6222023286288433768', totalCount: '54', totalAmount: '61673986' }, fields: [{ name: '批次号', type: 'text', value: '2026071761040509' }, { name: '单位账号', type: 'text', value: '6222023286288433768' }, { name: '总笔数', type: 'text', value: '54' }, { name: '总金额', type: 'text', value: '61673986' }] },
    { id: 'B160', businessCode: '60055', businessName: '财政集中支付', category: '高级业务', difficulty: '高级', description: '财政资金集中支付，柜员录入支付凭证要素。', reference: { paymentNo: '2026042452130907', budgetAccount: '6222025723927427726', amount: '89052137' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026042452130907' }, { name: '预算单位账号', type: 'text', value: '6222025723927427726' }, { name: '金额', type: 'text', value: '89052137' }] },
    { id: 'B161', businessCode: '60056', businessName: '财政集中支付', category: '高级业务', difficulty: '高级', description: '财政资金集中支付，柜员录入支付凭证要素。', reference: { paymentNo: '2026070536278568', budgetAccount: '6217001444340306144', amount: '48218019' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026070536278568' }, { name: '预算单位账号', type: 'text', value: '6217001444340306144' }, { name: '金额', type: 'text', value: '48218019' }] },
    { id: 'B162', businessCode: '60057', businessName: '国库集中支付', category: '高级业务', difficulty: '高级', description: '国库资金集中支付，柜员录入支付要素。', reference: { paymentNo: '2026121314474542', budgetAccount: '6226212890279192440', amount: '71870648' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026121314474542' }, { name: '预算单位账号', type: 'text', value: '6226212890279192440' }, { name: '金额', type: 'text', value: '71870648' }] },
    { id: 'B163', businessCode: '60058', businessName: '国库集中支付', category: '高级业务', difficulty: '高级', description: '国库资金集中支付，柜员录入支付要素。', reference: { paymentNo: '2026011720771027', budgetAccount: '6222025930557249284', amount: '6890804' }, fields: [{ name: '支付凭证号', type: 'text', value: '2026011720771027' }, { name: '预算单位账号', type: 'text', value: '6222025930557249284' }, { name: '金额', type: 'text', value: '6890804' }] },
    { id: 'B164', businessCode: '60059', businessName: '现金管理池归集', category: '高级业务', difficulty: '高级', description: '集团资金通过现金管理池归集，柜员录入归集要素。', reference: { fundPoolNo: '2026031629848237', groupAccount: '6226219138117160895', subAccount: '6222028126431366298', amount: '96886293' }, fields: [{ name: '归集流水号', type: 'text', value: '2026031629848237' }, { name: '集团账号', type: 'text', value: '6226219138117160895' }, { name: '下挂账号', type: 'text', value: '6222028126431366298' }, { name: '金额', type: 'text', value: '96886293' }] },
    { id: 'B165', businessCode: '60060', businessName: '现金管理池归集', category: '高级业务', difficulty: '高级', description: '集团资金通过现金管理池归集，柜员录入归集要素。', reference: { fundPoolNo: '2026072802156908', groupAccount: '6212268593383706906', subAccount: '6216616045268508063', amount: '95091251' }, fields: [{ name: '归集流水号', type: 'text', value: '2026072802156908' }, { name: '集团账号', type: 'text', value: '6212268593383706906' }, { name: '下挂账号', type: 'text', value: '6216616045268508063' }, { name: '金额', type: 'text', value: '95091251' }] },
    { id: 'B166', businessCode: '60061', businessName: '集团资金归集', category: '高级业务', difficulty: '高级', description: '集团下属单位资金上划，柜员录入归集要素。', reference: { fundPoolNo: '2026011930613903', groupAccount: '6217002059658261092', amount: '67025334' }, fields: [{ name: '归集流水号', type: 'text', value: '2026011930613903' }, { name: '集团账号', type: 'text', value: '6217002059658261092' }, { name: '金额', type: 'text', value: '67025334' }] },
    { id: 'B167', businessCode: '60062', businessName: '集团资金归集', category: '高级业务', difficulty: '高级', description: '集团下属单位资金上划，柜员录入归集要素。', reference: { fundPoolNo: '2026091736512969', groupAccount: '6216615738122689175', amount: '8572703' }, fields: [{ name: '归集流水号', type: 'text', value: '2026091736512969' }, { name: '集团账号', type: 'text', value: '6216615738122689175' }, { name: '金额', type: 'text', value: '8572703' }] },
    { id: 'B168', businessCode: '60063', businessName: '法人透支', category: '高级业务', difficulty: '高级', description: '企业法人账户透支，柜员录入透支要素。', reference: { overdraftAccount: '6212264429600181306', amount: '56985401', overdraftLimit: '50146612', checkAccount: '6216610972412922781' }, fields: [{ name: '透支账号', type: 'text', value: '6212264429600181306' }, { name: '金额', type: 'text', value: '56985401' }, { name: '透支额度', type: 'text', value: '50146612' }, { name: '复核账号', type: 'text', value: '6216610972412922781' }] },
    { id: 'B169', businessCode: '60064', businessName: '法人透支', category: '高级业务', difficulty: '高级', description: '企业法人账户透支，柜员录入透支要素。', reference: { overdraftAccount: '6228489089428790277', amount: '69269360', overdraftLimit: '51827174', checkAccount: '6212267624044342376' }, fields: [{ name: '透支账号', type: 'text', value: '6228489089428790277' }, { name: '金额', type: 'text', value: '69269360' }, { name: '透支额度', type: 'text', value: '51827174' }, { name: '复核账号', type: 'text', value: '6212267624044342376' }] },
    { id: 'B170', businessCode: '60065', businessName: '同业存放', category: '高级业务', difficulty: '高级', description: '他行资金存放本行，柜员录入同业要素。', reference: { interbankAccount: '6216616051091509666', amount: '81607609', checkAccount: '6222029855465940532' }, fields: [{ name: '同业账号', type: 'text', value: '6216616051091509666' }, { name: '金额', type: 'text', value: '81607609' }, { name: '复核账号', type: 'text', value: '6222029855465940532' }] },
    { id: 'B171', businessCode: '60066', businessName: '同业存放', category: '高级业务', difficulty: '高级', description: '他行资金存放本行，柜员录入同业要素。', reference: { interbankAccount: '6217001083049529919', amount: '91617515', checkAccount: '6225759722518144570' }, fields: [{ name: '同业账号', type: 'text', value: '6217001083049529919' }, { name: '金额', type: 'text', value: '91617515' }, { name: '复核账号', type: 'text', value: '6225759722518144570' }] },
    { id: 'B172', businessCode: '60067', businessName: '存放同业', category: '高级业务', difficulty: '高级', description: '本行资金存放他行，柜员录入同业要素。', reference: { interbankAccount: '6226211091489586650', amount: '12187829', checkAccount: '6216610849401994288' }, fields: [{ name: '存放账号', type: 'text', value: '6226211091489586650' }, { name: '金额', type: 'text', value: '12187829' }, { name: '复核账号', type: 'text', value: '6216610849401994288' }] },
    { id: 'B173', businessCode: '60068', businessName: '存放同业', category: '高级业务', difficulty: '高级', description: '本行资金存放他行，柜员录入同业要素。', reference: { interbankAccount: '6217003712248509847', amount: '12807950', checkAccount: '6222029207422494759' }, fields: [{ name: '存放账号', type: 'text', value: '6217003712248509847' }, { name: '金额', type: 'text', value: '12807950' }, { name: '复核账号', type: 'text', value: '6222029207422494759' }] },
    { id: 'B174', businessCode: '60069', businessName: '同业拆借', category: '高级业务', difficulty: '高级', description: '银行间拆借资金，柜员录入拆借要素。', reference: { borrowingNo: '2026050688479547', interbankAccount: '6212269222544349583', amount: '89670332' }, fields: [{ name: '拆借流水号', type: 'text', value: '2026050688479547' }, { name: '拆借账号', type: 'text', value: '6212269222544349583' }, { name: '金额', type: 'text', value: '89670332' }] },
    { id: 'B175', businessCode: '60070', businessName: '同业拆借', category: '高级业务', difficulty: '高级', description: '银行间拆借资金，柜员录入拆借要素。', reference: { borrowingNo: '2026122482352016', interbankAccount: '6225752674093942331', amount: '47188177' }, fields: [{ name: '拆借流水号', type: 'text', value: '2026122482352016' }, { name: '拆借账号', type: 'text', value: '6225752674093942331' }, { name: '金额', type: 'text', value: '47188177' }] },
    { id: 'B176', businessCode: '60071', businessName: '债券买入', category: '高级业务', difficulty: '高级', description: '银行间市场买入债券，柜员录入债券要素。', reference: { bondNo: '2026100413906652', fundAccount: '6216613936220824502', amount: '74845534' }, fields: [{ name: '债券托管号', type: 'text', value: '2026100413906652' }, { name: '资金账号', type: 'text', value: '6216613936220824502' }, { name: '金额', type: 'text', value: '74845534' }] },
    { id: 'B177', businessCode: '60072', businessName: '债券买入', category: '高级业务', difficulty: '高级', description: '银行间市场买入债券，柜员录入债券要素。', reference: { bondNo: '2026021670198430', fundAccount: '6216610777180391030', amount: '49978446' }, fields: [{ name: '债券托管号', type: 'text', value: '2026021670198430' }, { name: '资金账号', type: 'text', value: '6216610777180391030' }, { name: '金额', type: 'text', value: '49978446' }] },
    { id: 'B178', businessCode: '60073', businessName: '债券卖出', category: '高级业务', difficulty: '高级', description: '银行间市场卖出债券，柜员录入债券要素。', reference: { bondNo: '2026092386912783', fundAccount: '6216614559425745550', amount: '74498584' }, fields: [{ name: '债券托管号', type: 'text', value: '2026092386912783' }, { name: '资金账号', type: 'text', value: '6216614559425745550' }, { name: '金额', type: 'text', value: '74498584' }] },
    { id: 'B179', businessCode: '60074', businessName: '债券卖出', category: '高级业务', difficulty: '高级', description: '银行间市场卖出债券，柜员录入债券要素。', reference: { bondNo: '2026102168341912', fundAccount: '6226216636164772952', amount: '47639735' }, fields: [{ name: '债券托管号', type: 'text', value: '2026102168341912' }, { name: '资金账号', type: 'text', value: '6226216636164772952' }, { name: '金额', type: 'text', value: '47639735' }] },
    { id: 'B180', businessCode: '60075', businessName: '债券回购', category: '高级业务', difficulty: '高级', description: '银行间债券质押式回购，柜员录入回购要素。', reference: { repoNo: '2026111719826225', fundAccount: '6217009725064490474', amount: '1795624' }, fields: [{ name: '回购编号', type: 'text', value: '2026111719826225' }, { name: '资金账号', type: 'text', value: '6217009725064490474' }, { name: '金额', type: 'text', value: '1795624' }] },
    { id: 'B181', businessCode: '60076', businessName: '债券回购', category: '高级业务', difficulty: '高级', description: '银行间债券质押式回购，柜员录入回购要素。', reference: { repoNo: '2026080794675782', fundAccount: '6225754575406831509', amount: '39318015' }, fields: [{ name: '回购编号', type: 'text', value: '2026080794675782' }, { name: '资金账号', type: 'text', value: '6225754575406831509' }, { name: '金额', type: 'text', value: '39318015' }] },
    { id: 'B182', businessCode: '60077', businessName: '基金专户划款', category: '高级业务', difficulty: '高级', description: '基金专户资金划转，柜员录入划款要素。', reference: { transferNo: '2026030192297193', custodianAccount: '6222025121413150193', amount: '40105517' }, fields: [{ name: '划款流水号', type: 'text', value: '2026030192297193' }, { name: '托管账号', type: 'text', value: '6222025121413150193' }, { name: '金额', type: 'text', value: '40105517' }] },
    { id: 'B183', businessCode: '60078', businessName: '基金专户划款', category: '高级业务', difficulty: '高级', description: '基金专户资金划转，柜员录入划款要素。', reference: { transferNo: '2026111949803822', custodianAccount: '6217008042532683107', amount: '75800497' }, fields: [{ name: '划款流水号', type: 'text', value: '2026111949803822' }, { name: '托管账号', type: 'text', value: '6217008042532683107' }, { name: '金额', type: 'text', value: '75800497' }] },
    { id: 'B184', businessCode: '60079', businessName: '理财转让', category: '高级业务', difficulty: '高级', description: '客户转让持有的理财产品，柜员录入转让要素。', reference: { assignNo: '2026021245777142', fromAccount: '6226212484370615184', amount: '26823248' }, fields: [{ name: '转让编号', type: 'text', value: '2026021245777142' }, { name: '转出账号', type: 'text', value: '6226212484370615184' }, { name: '金额', type: 'text', value: '26823248' }] },
    { id: 'B185', businessCode: '60080', businessName: '理财转让', category: '高级业务', difficulty: '高级', description: '客户转让持有的理财产品，柜员录入转让要素。', reference: { assignNo: '2026090380577832', fromAccount: '6228486287576617796', amount: '40028204' }, fields: [{ name: '转让编号', type: 'text', value: '2026090380577832' }, { name: '转出账号', type: 'text', value: '6228486287576617796' }, { name: '金额', type: 'text', value: '40028204' }] },
    { id: 'B186', businessCode: '60081', businessName: '大额理财申购', category: '高级业务', difficulty: '高级', description: '客户大额申购理财产品，柜员录入申购要素。', reference: { purchaseNo: '2026081925492683', accountNumber: '6222021341858665331', amount: '91385169' }, fields: [{ name: '申购流水号', type: 'text', value: '2026081925492683' }, { name: '账号', type: 'text', value: '6222021341858665331' }, { name: '金额', type: 'text', value: '91385169' }] },
    { id: 'B187', businessCode: '60082', businessName: '大额理财申购', category: '高级业务', difficulty: '高级', description: '客户大额申购理财产品，柜员录入申购要素。', reference: { purchaseNo: '2026112608748785', accountNumber: '6226218861406953065', amount: '34019738' }, fields: [{ name: '申购流水号', type: 'text', value: '2026112608748785' }, { name: '账号', type: 'text', value: '6226218861406953065' }, { name: '金额', type: 'text', value: '34019738' }] },
    { id: 'B188', businessCode: '60083', businessName: '信托划款', category: '高级业务', difficulty: '高级', description: '信托计划资金划付，柜员录入划款要素。', reference: { transferNo: '2026072842533478', trustAccount: '6217007153843108121', amount: '50344075' }, fields: [{ name: '划款流水号', type: 'text', value: '2026072842533478' }, { name: '信托账号', type: 'text', value: '6217007153843108121' }, { name: '金额', type: 'text', value: '50344075' }] },
    { id: 'B189', businessCode: '60084', businessName: '信托划款', category: '高级业务', difficulty: '高级', description: '信托计划资金划付，柜员录入划款要素。', reference: { transferNo: '2026072736807295', trustAccount: '6216618778272591729', amount: '30768858' }, fields: [{ name: '划款流水号', type: 'text', value: '2026072736807295' }, { name: '信托账号', type: 'text', value: '6216618778272591729' }, { name: '金额', type: 'text', value: '30768858' }] },
    { id: 'B190', businessCode: '60085', businessName: '保证金存入', category: '高级业务', difficulty: '高级', description: '客户存入保证金，柜员录入保证金要素。', reference: { marginAccount: '6216615413445260571', amount: '88652634', voucherNo: '2026110858655013' }, fields: [{ name: '保证金账号', type: 'text', value: '6216615413445260571' }, { name: '金额', type: 'text', value: '88652634' }, { name: '凭证号', type: 'text', value: '2026110858655013' }] },
    { id: 'B191', businessCode: '60086', businessName: '保证金存入', category: '高级业务', difficulty: '高级', description: '客户存入保证金，柜员录入保证金要素。', reference: { marginAccount: '6212267773091827886', amount: '61903270', voucherNo: '2026031229885696' }, fields: [{ name: '保证金账号', type: 'text', value: '6212267773091827886' }, { name: '金额', type: 'text', value: '61903270' }, { name: '凭证号', type: 'text', value: '2026031229885696' }] },
    { id: 'B192', businessCode: '60087', businessName: '保证金退还', category: '高级业务', difficulty: '高级', description: '业务完结退还保证金，柜员录入退还要素。', reference: { marginAccount: '6225755506174763847', amount: '14645750', voucherNo: '2026022762527691' }, fields: [{ name: '保证金账号', type: 'text', value: '6225755506174763847' }, { name: '金额', type: 'text', value: '14645750' }, { name: '凭证号', type: 'text', value: '2026022762527691' }] },
    { id: 'B193', businessCode: '60088', businessName: '保证金退还', category: '高级业务', difficulty: '高级', description: '业务完结退还保证金，柜员录入退还要素。', reference: { marginAccount: '6228485463670605323', amount: '68352841', voucherNo: '2026052658874588' }, fields: [{ name: '保证金账号', type: 'text', value: '6228485463670605323' }, { name: '金额', type: 'text', value: '68352841' }, { name: '凭证号', type: 'text', value: '2026052658874588' }] },
    { id: 'B194', businessCode: '60089', businessName: '司法冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结账户，柜员录入冻结要素。', reference: { frozenAccount: '6212265105231490683', freezeAmount: '26877949', courtOrder: '2026070393772139' }, fields: [{ name: '冻结账号', type: 'text', value: '6212265105231490683' }, { name: '冻结金额', type: 'text', value: '26877949' }, { name: '司法文号', type: 'text', value: '2026070393772139' }] },
    { id: 'B195', businessCode: '60090', businessName: '司法冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结账户，柜员录入冻结要素。', reference: { frozenAccount: '6225752303507502933', freezeAmount: '72478342', courtOrder: '2026122598172371' }, fields: [{ name: '冻结账号', type: 'text', value: '6225752303507502933' }, { name: '冻结金额', type: 'text', value: '72478342' }, { name: '司法文号', type: 'text', value: '2026122598172371' }] },
    { id: 'B196', businessCode: '60091', businessName: '司法扣划', category: '高级业务', difficulty: '高级', description: '根据司法文书扣划款项，柜员录入扣划要素。', reference: { deductNo: '2026101812294591', deductAccount: '6225750192068165285', amount: '40308306' }, fields: [{ name: '扣划文号', type: 'text', value: '2026101812294591' }, { name: '扣划账号', type: 'text', value: '6225750192068165285' }, { name: '金额', type: 'text', value: '40308306' }] },
    { id: 'B197', businessCode: '60092', businessName: '司法扣划', category: '高级业务', difficulty: '高级', description: '根据司法文书扣划款项，柜员录入扣划要素。', reference: { deductNo: '2026120292605094', deductAccount: '6217008040822982437', amount: '97752126' }, fields: [{ name: '扣划文号', type: 'text', value: '2026120292605094' }, { name: '扣划账号', type: 'text', value: '6217008040822982437' }, { name: '金额', type: 'text', value: '97752126' }] },
    { id: 'B198', businessCode: '60093', businessName: '账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知办理账户止付，柜员录入止付要素。', reference: { stopPayNo: '2026110755967518', accountNumber: '6217006174606226521', amount: '57507687' }, fields: [{ name: '止付编号', type: 'text', value: '2026110755967518' }, { name: '账号', type: 'text', value: '6217006174606226521' }, { name: '金额', type: 'text', value: '57507687' }] },
    { id: 'B199', businessCode: '60094', businessName: '账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知办理账户止付，柜员录入止付要素。', reference: { stopPayNo: '2026091449417925', accountNumber: '6225751229184928904', amount: '68001728' }, fields: [{ name: '止付编号', type: 'text', value: '2026091449417925' }, { name: '账号', type: 'text', value: '6225751229184928904' }, { name: '金额', type: 'text', value: '68001728' }] },
    { id: 'B200', businessCode: '60095', businessName: '挂账处理', category: '高级业务', difficulty: '高级', description: '处理无法入账的挂账款项，柜员录入挂账要素。', reference: { suspenseNo: '2026101686225782', accountNumber: '6222029032731921247', amount: '45280170' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026101686225782' }, { name: '账号', type: 'text', value: '6222029032731921247' }, { name: '金额', type: 'text', value: '45280170' }] },
    { id: 'B201', businessCode: '60096', businessName: '挂账处理', category: '高级业务', difficulty: '高级', description: '处理无法入账的挂账款项，柜员录入挂账要素。', reference: { suspenseNo: '2026051093466516', accountNumber: '6217005391624405520', amount: '72485624' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026051093466516' }, { name: '账号', type: 'text', value: '6217005391624405520' }, { name: '金额', type: 'text', value: '72485624' }] },
    { id: 'B202', businessCode: '60097', businessName: '呆账核销', category: '高级业务', difficulty: '高级', description: '核销经批准的呆账，柜员录入核销要素。', reference: { writeoffNo: '2026032061113404', accountNumber: '6222028607956044501', amount: '36278022' }, fields: [{ name: '核销凭证号', type: 'text', value: '2026032061113404' }, { name: '账号', type: 'text', value: '6222028607956044501' }, { name: '金额', type: 'text', value: '36278022' }] },
    { id: 'B203', businessCode: '60098', businessName: '呆账核销', category: '高级业务', difficulty: '高级', description: '核销经批准的呆账，柜员录入核销要素。', reference: { writeoffNo: '2026061451004599', accountNumber: '6225755590336882562', amount: '91638413' }, fields: [{ name: '核销凭证号', type: 'text', value: '2026061451004599' }, { name: '账号', type: 'text', value: '6225755590336882562' }, { name: '金额', type: 'text', value: '91638413' }] },
    { id: 'B204', businessCode: '60099', businessName: '批量开户', category: '高级业务', difficulty: '高级', description: '企业批量开立账户，柜员录入批次与机构信息。', reference: { batchId: '2026111571777075', institutionCode: '2026112527814464', totalCount: '86' }, fields: [{ name: '批次号', type: 'text', value: '2026111571777075' }, { name: '机构代码', type: 'text', value: '2026112527814464' }, { name: '总笔数', type: 'text', value: '86' }] },
    { id: 'B205', businessCode: '60100', businessName: '批量开户', category: '高级业务', difficulty: '高级', description: '企业批量开立账户，柜员录入批次与机构信息。', reference: { batchId: '2026122514889354', institutionCode: '2026030139133853', totalCount: '49' }, fields: [{ name: '批次号', type: 'text', value: '2026122514889354' }, { name: '机构代码', type: 'text', value: '2026030139133853' }, { name: '总笔数', type: 'text', value: '49' }] },
    { id: 'B206', businessCode: '70001', businessName: '多账户归集划转', category: '高级业务', difficulty: '高级', description: '集团多账户资金归集划转，柜员录入主账户与归集账户信息。', reference: { mainAccount: '6216612809125547851', poolAccount: '6228489349165873482', transferNo: '2026071962273604', amount: '26792906' }, fields: [{ name: '主账户', type: 'text', value: '6216612809125547851' }, { name: '归集账户', type: 'text', value: '6228489349165873482' }, { name: '归集流水号', type: 'text', value: '2026071962273604' }, { name: '归集金额', type: 'text', value: '26792906' }] },
    { id: 'B207', businessCode: '70002', businessName: '多账户归集划转', category: '高级业务', difficulty: '高级', description: '集团多账户资金归集划转，柜员录入主账户与归集账户信息。', reference: { mainAccount: '6216617953447998536', poolAccount: '6228485604744918081', transferNo: '2026031968208005', amount: '67150007' }, fields: [{ name: '主账户', type: 'text', value: '6216617953447998536' }, { name: '归集账户', type: 'text', value: '6228485604744918081' }, { name: '归集流水号', type: 'text', value: '2026031968208005' }, { name: '归集金额', type: 'text', value: '67150007' }] },
    { id: 'B208', businessCode: '70003', businessName: '集团资金池归集', category: '高级业务', difficulty: '高级', description: '集团下属多成员账户资金归集至集团账户。', reference: { companyAccount: '3100150382072633186', memberAccount: '6228488673293848806', memberAccount2: '6217000144986596641', amount: '66846703', batchId: '2026090691186804' }, fields: [{ name: '集团账户', type: 'text', value: '3100150382072633186' }, { name: '成员账户一', type: 'text', value: '6228488673293848806' }, { name: '成员账户二', type: 'text', value: '6217000144986596641' }, { name: '归集金额', type: 'text', value: '66846703' }, { name: '批次号', type: 'text', value: '2026090691186804' }] },
    { id: 'B209', businessCode: '70004', businessName: '集团资金池归集', category: '高级业务', difficulty: '高级', description: '集团下属多成员账户资金归集至集团账户。', reference: { companyAccount: '3100192251442431019', memberAccount: '6225758202679509607', memberAccount2: '6228483401496991644', amount: '60648121', batchId: '2026022674704578' }, fields: [{ name: '集团账户', type: 'text', value: '3100192251442431019' }, { name: '成员账户一', type: 'text', value: '6225758202679509607' }, { name: '成员账户二', type: 'text', value: '6228483401496991644' }, { name: '归集金额', type: 'text', value: '60648121' }, { name: '批次号', type: 'text', value: '2026022674704578' }] },
    { id: 'B210', businessCode: '70005', businessName: '批量账户核对', category: '高级业务', difficulty: '高级', description: '柜员核对批量账户清单中的多个账户信息。', reference: { batchId: '2026022052967708', accountNumber: '6226213020337457614', accountNumber2: '6212263501328374990', accountNumber3: '6222029629860372132', totalCount: '39' }, fields: [{ name: '核对批次号', type: 'text', value: '2026022052967708' }, { name: '账户一', type: 'text', value: '6226213020337457614' }, { name: '账户二', type: 'text', value: '6212263501328374990' }, { name: '账户三', type: 'text', value: '6222029629860372132' }, { name: '总笔数', type: 'text', value: '39' }] },
    { id: 'B211', businessCode: '70006', businessName: '批量账户核对', category: '高级业务', difficulty: '高级', description: '柜员核对批量账户清单中的多个账户信息。', reference: { batchId: '2026021925715212', accountNumber: '6226219919610683628', accountNumber2: '6228481093868166798', accountNumber3: '6222029404184819766', totalCount: '62' }, fields: [{ name: '核对批次号', type: 'text', value: '2026021925715212' }, { name: '账户一', type: 'text', value: '6226219919610683628' }, { name: '账户二', type: 'text', value: '6228481093868166798' }, { name: '账户三', type: 'text', value: '6222029404184819766' }, { name: '总笔数', type: 'text', value: '62' }] },
    { id: 'B212', businessCode: '70007', businessName: '多账户还款', category: '高级业务', difficulty: '高级', description: '客户使用多个关联账户归还贷款。', reference: { cardNumber: '6228482994991872989', relatedAccount: '6212265397873417245', relatedAccount2: '6226213128121860149', repayAmount: '40768992', transactionId: '2026030693491823' }, fields: [{ name: '还款账户', type: 'text', value: '6228482994991872989' }, { name: '关联账户一', type: 'text', value: '6212265397873417245' }, { name: '关联账户二', type: 'text', value: '6226213128121860149' }, { name: '还款金额', type: 'text', value: '40768992' }, { name: '还款流水号', type: 'text', value: '2026030693491823' }] },
    { id: 'B213', businessCode: '70008', businessName: '多账户还款', category: '高级业务', difficulty: '高级', description: '客户使用多个关联账户归还贷款。', reference: { cardNumber: '6222028292526000570', relatedAccount: '6212265645559726176', relatedAccount2: '6217007550859721285', repayAmount: '79129319', transactionId: '2026080499379813' }, fields: [{ name: '还款账户', type: 'text', value: '6222028292526000570' }, { name: '关联账户一', type: 'text', value: '6212265645559726176' }, { name: '关联账户二', type: 'text', value: '6217007550859721285' }, { name: '还款金额', type: 'text', value: '79129319' }, { name: '还款流水号', type: 'text', value: '2026080499379813' }] },
    { id: 'B214', businessCode: '70009', businessName: '账户间划拨', category: '高级业务', difficulty: '高级', description: '主账户向多个目标账户划拨资金。', reference: { fromAccount: '6216619424915495718', toAccount: '6222027019176635806', toAccount2: '6212262053702548063', amount: '5021223', transferNo: '2026092387091900' }, fields: [{ name: '划出账户', type: 'text', value: '6216619424915495718' }, { name: '划入账户一', type: 'text', value: '6222027019176635806' }, { name: '划入账户二', type: 'text', value: '6212262053702548063' }, { name: '划拨金额', type: 'text', value: '5021223' }, { name: '划拨流水号', type: 'text', value: '2026092387091900' }] },
    { id: 'B215', businessCode: '70010', businessName: '账户间划拨', category: '高级业务', difficulty: '高级', description: '主账户向多个目标账户划拨资金。', reference: { fromAccount: '6212269597248031441', toAccount: '6226213019296661554', toAccount2: '6216610891168267615', amount: '83877322', transferNo: '2026101341494397' }, fields: [{ name: '划出账户', type: 'text', value: '6212269597248031441' }, { name: '划入账户一', type: 'text', value: '6226213019296661554' }, { name: '划入账户二', type: 'text', value: '6216610891168267615' }, { name: '划拨金额', type: 'text', value: '83877322' }, { name: '划拨流水号', type: 'text', value: '2026101341494397' }] },
    { id: 'B216', businessCode: '70011', businessName: '工资代发多账号', category: '高级业务', difficulty: '高级', description: '企业批量代发工资至多名员工账户。', reference: { batchId: '2026040744454118', companyAccount: '0200926714839375092', staffAccount: '6228488203146218807', staffAccount2: '6216614022862030911', totalAmount: '72866952' }, fields: [{ name: '批次号', type: 'text', value: '2026040744454118' }, { name: '企业账号', type: 'text', value: '0200926714839375092' }, { name: '员工账户一', type: 'text', value: '6228488203146218807' }, { name: '员工账户二', type: 'text', value: '6216614022862030911' }, { name: '发放总额', type: 'text', value: '72866952' }] },
    { id: 'B217', businessCode: '70012', businessName: '工资代发多账号', category: '高级业务', difficulty: '高级', description: '企业批量代发工资至多名员工账户。', reference: { batchId: '2026032862799790', companyAccount: '0200136181149183237', staffAccount: '6225750537814540985', staffAccount2: '6212267230417639610', totalAmount: '8816612' }, fields: [{ name: '批次号', type: 'text', value: '2026032862799790' }, { name: '企业账号', type: 'text', value: '0200136181149183237' }, { name: '员工账户一', type: 'text', value: '6225750537814540985' }, { name: '员工账户二', type: 'text', value: '6212267230417639610' }, { name: '发放总额', type: 'text', value: '8816612' }] },
    { id: 'B218', businessCode: '70013', businessName: '批量代扣多账号', category: '高级业务', difficulty: '高级', description: '企业委托银行对多个账户批量代扣。', reference: { batchId: '2026091463854193', deductAccount: '6228487362094069926', deductAccount2: '6217008183500529300', deductAccount3: '6212260581979387163', totalAmount: '3415422' }, fields: [{ name: '批次号', type: 'text', value: '2026091463854193' }, { name: '扣款账户一', type: 'text', value: '6228487362094069926' }, { name: '扣款账户二', type: 'text', value: '6217008183500529300' }, { name: '扣款账户三', type: 'text', value: '6212260581979387163' }, { name: '总金额', type: 'text', value: '3415422' }] },
    { id: 'B219', businessCode: '70014', businessName: '批量代扣多账号', category: '高级业务', difficulty: '高级', description: '企业委托银行对多个账户批量代扣。', reference: { batchId: '2026020721504573', deductAccount: '6222023203015343517', deductAccount2: '6216616639673194475', deductAccount3: '6212268272029073233', totalAmount: '10008417' }, fields: [{ name: '批次号', type: 'text', value: '2026020721504573' }, { name: '扣款账户一', type: 'text', value: '6222023203015343517' }, { name: '扣款账户二', type: 'text', value: '6216616639673194475' }, { name: '扣款账户三', type: 'text', value: '6212268272029073233' }, { name: '总金额', type: 'text', value: '10008417' }] },
    { id: 'B220', businessCode: '70015', businessName: '多账号挂失', category: '高级业务', difficulty: '高级', description: '客户一次挂失多张银行卡。', reference: { voucherNo: '2026031323769887', cardNumber: '6226219065083257696', cardNumber2: '6217006867385768759', cardNumber3: '6225752083299306400' }, fields: [{ name: '挂失凭证号', type: 'text', value: '2026031323769887' }, { name: '卡一', type: 'text', value: '6226219065083257696' }, { name: '卡二', type: 'text', value: '6217006867385768759' }, { name: '卡三', type: 'text', value: '6225752083299306400' }] },
    { id: 'B221', businessCode: '70016', businessName: '多账号挂失', category: '高级业务', difficulty: '高级', description: '客户一次挂失多张银行卡。', reference: { voucherNo: '2026072280554726', cardNumber: '6222029620897445827', cardNumber2: '6228482491552430109', cardNumber3: '6216615571450379220' }, fields: [{ name: '挂失凭证号', type: 'text', value: '2026072280554726' }, { name: '卡一', type: 'text', value: '6222029620897445827' }, { name: '卡二', type: 'text', value: '6228482491552430109' }, { name: '卡三', type: 'text', value: '6216615571450379220' }] },
    { id: 'B222', businessCode: '70017', businessName: '账户合并', category: '高级业务', difficulty: '高级', description: '多个账户合并至一个主账户。', reference: { mainAccount: '6216619284824319916', mergedAccount: '6228482844525386701', mergedAccount2: '6226219953966095038', transactionId: '2026080671867399' }, fields: [{ name: '主账户', type: 'text', value: '6216619284824319916' }, { name: '被合并账户一', type: 'text', value: '6228482844525386701' }, { name: '被合并账户二', type: 'text', value: '6226219953966095038' }, { name: '合并流水号', type: 'text', value: '2026080671867399' }] },
    { id: 'B223', businessCode: '70018', businessName: '账户合并', category: '高级业务', difficulty: '高级', description: '多个账户合并至一个主账户。', reference: { mainAccount: '6226212539411689553', mergedAccount: '6225750497276324842', mergedAccount2: '6225756590875030879', transactionId: '2026122493944167' }, fields: [{ name: '主账户', type: 'text', value: '6226212539411689553' }, { name: '被合并账户一', type: 'text', value: '6225750497276324842' }, { name: '被合并账户二', type: 'text', value: '6225756590875030879' }, { name: '合并流水号', type: 'text', value: '2026122493944167' }] },
    { id: 'B224', businessCode: '70019', businessName: '多账户查询授权', category: '高级业务', difficulty: '高级', description: '客户授权柜员查询多个账户信息。', reference: { authNo: '2026040785651718', authAccount: '6226218722034005498', relatedAccount: '6216612902694803886', relatedAccount2: '6222028351736777284' }, fields: [{ name: '授权编号', type: 'text', value: '2026040785651718' }, { name: '授权账户', type: 'text', value: '6226218722034005498' }, { name: '被授权账户一', type: 'text', value: '6216612902694803886' }, { name: '被授权账户二', type: 'text', value: '6222028351736777284' }] },
    { id: 'B225', businessCode: '70020', businessName: '多账户查询授权', category: '高级业务', difficulty: '高级', description: '客户授权柜员查询多个账户信息。', reference: { authNo: '2026030725953441', authAccount: '6217003405825969902', relatedAccount: '6222025943313950095', relatedAccount2: '6216614903470382192' }, fields: [{ name: '授权编号', type: 'text', value: '2026030725953441' }, { name: '授权账户', type: 'text', value: '6217003405825969902' }, { name: '被授权账户一', type: 'text', value: '6222025943313950095' }, { name: '被授权账户二', type: 'text', value: '6216614903470382192' }] },
    { id: 'B226', businessCode: '70021', businessName: '联名账户开立', category: '高级业务', difficulty: '高级', description: '多人共同开立联名账户。', reference: { joinAccount: '6228487776958157842', memberAccount: '6226213854782979262', memberAccount2: '6212268294981408330', transactionId: '2026081851399354' }, fields: [{ name: '联名账户', type: 'text', value: '6228487776958157842' }, { name: '成员账户一', type: 'text', value: '6226213854782979262' }, { name: '成员账户二', type: 'text', value: '6212268294981408330' }, { name: '开户流水号', type: 'text', value: '2026081851399354' }] },
    { id: 'B227', businessCode: '70022', businessName: '联名账户开立', category: '高级业务', difficulty: '高级', description: '多人共同开立联名账户。', reference: { joinAccount: '6212267593553222909', memberAccount: '6228489294725270151', memberAccount2: '6222026108859368735', transactionId: '2026072333191271' }, fields: [{ name: '联名账户', type: 'text', value: '6212267593553222909' }, { name: '成员账户一', type: 'text', value: '6228489294725270151' }, { name: '成员账户二', type: 'text', value: '6222026108859368735' }, { name: '开户流水号', type: 'text', value: '2026072333191271' }] },
    { id: 'B228', businessCode: '70023', businessName: '账户重组', category: '高级业务', difficulty: '高级', description: '对多个原账户进行重组并开立新账户。', reference: { voucherNo: '2026022134925334', accountNumber: '6226215637717781046', accountNumber2: '6217001042495016862', targetAccount: '6228481580829843317' }, fields: [{ name: '重组流水号', type: 'text', value: '2026022134925334' }, { name: '原账户一', type: 'text', value: '6226215637717781046' }, { name: '原账户二', type: 'text', value: '6217001042495016862' }, { name: '新账户', type: 'text', value: '6228481580829843317' }] },
    { id: 'B229', businessCode: '70024', businessName: '账户重组', category: '高级业务', difficulty: '高级', description: '对多个原账户进行重组并开立新账户。', reference: { voucherNo: '2026090679099469', accountNumber: '6216616556989041226', accountNumber2: '6217001092328934617', targetAccount: '6212260503875979414' }, fields: [{ name: '重组流水号', type: 'text', value: '2026090679099469' }, { name: '原账户一', type: 'text', value: '6216616556989041226' }, { name: '原账户二', type: 'text', value: '6217001092328934617' }, { name: '新账户', type: 'text', value: '6212260503875979414' }] },
    { id: 'B230', businessCode: '70025', businessName: '多账号冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结多个账户。', reference: { courtOrder: '2026010463320214', frozenAccount: '6216610712192197406', frozenAccount2: '6222022571328628845', freezeAmount: '31528428' }, fields: [{ name: '冻结文号', type: 'text', value: '2026010463320214' }, { name: '冻结账户一', type: 'text', value: '6216610712192197406' }, { name: '冻结账户二', type: 'text', value: '6222022571328628845' }, { name: '冻结金额', type: 'text', value: '31528428' }] },
    { id: 'B231', businessCode: '70026', businessName: '多账号冻结', category: '高级业务', difficulty: '高级', description: '根据司法文书冻结多个账户。', reference: { courtOrder: '2026022306919747', frozenAccount: '6222025723927427726', frozenAccount2: '6216614169849209058', freezeAmount: '80971638' }, fields: [{ name: '冻结文号', type: 'text', value: '2026022306919747' }, { name: '冻结账户一', type: 'text', value: '6222025723927427726' }, { name: '冻结账户二', type: 'text', value: '6216614169849209058' }, { name: '冻结金额', type: 'text', value: '80971638' }] },
    { id: 'B232', businessCode: '70027', businessName: '批量开户核验', category: '高级业务', difficulty: '高级', description: '批量开立账户后逐户核验。', reference: { batchId: '2026091128583705', accountNumber: '6216619027919244709', accountNumber2: '6216618913811716087', accountNumber3: '6226216972143594872', totalCount: '61' }, fields: [{ name: '核验批次号', type: 'text', value: '2026091128583705' }, { name: '新账户一', type: 'text', value: '6216619027919244709' }, { name: '新账户二', type: 'text', value: '6216618913811716087' }, { name: '新账户三', type: 'text', value: '6226216972143594872' }, { name: '总笔数', type: 'text', value: '61' }] },
    { id: 'B233', businessCode: '70028', businessName: '批量开户核验', category: '高级业务', difficulty: '高级', description: '批量开立账户后逐户核验。', reference: { batchId: '2026081858022870', accountNumber: '6217006805501601488', accountNumber2: '6228486604718455762', accountNumber3: '6217004296001813058', totalCount: '31' }, fields: [{ name: '核验批次号', type: 'text', value: '2026081858022870' }, { name: '新账户一', type: 'text', value: '6217006805501601488' }, { name: '新账户二', type: 'text', value: '6228486604718455762' }, { name: '新账户三', type: 'text', value: '6217004296001813058' }, { name: '总笔数', type: 'text', value: '31' }] },
    { id: 'B234', businessCode: '70029', businessName: '账户迁移', category: '高级业务', difficulty: '高级', description: '多个账户从旧系统迁移至新系统。', reference: { voucherNo: '2026121832590894', fromAccount: '6226217187392167663', fromAccount2: '6216613496796744097', targetAccount: '6216613049529910996' }, fields: [{ name: '迁移流水号', type: 'text', value: '2026121832590894' }, { name: '迁出账户一', type: 'text', value: '6226217187392167663' }, { name: '迁出账户二', type: 'text', value: '6216613496796744097' }, { name: '迁入账户', type: 'text', value: '6216613049529910996' }] },
    { id: 'B235', businessCode: '70030', businessName: '账户迁移', category: '高级业务', difficulty: '高级', description: '多个账户从旧系统迁移至新系统。', reference: { voucherNo: '2026030191489586', fromAccount: '6212265303103581412', fromAccount2: '6216615098431328845', targetAccount: '6225759547692225444' }, fields: [{ name: '迁移流水号', type: 'text', value: '2026030191489586' }, { name: '迁出账户一', type: 'text', value: '6212265303103581412' }, { name: '迁出账户二', type: 'text', value: '6216615098431328845' }, { name: '迁入账户', type: 'text', value: '6225759547692225444' }] },
    { id: 'B236', businessCode: '70031', businessName: '主副账户划转', category: '高级业务', difficulty: '高级', description: '主账户与多个副账户之间资金划转。', reference: { mainAccount: '6222023347286945292', subAccount: '6216618113906652830', subAccount2: '6226213622082450718', amount: '55233519' }, fields: [{ name: '主账户', type: 'text', value: '6222023347286945292' }, { name: '副账户一', type: 'text', value: '6216618113906652830' }, { name: '副账户二', type: 'text', value: '6226213622082450718' }, { name: '划转金额', type: 'text', value: '55233519' }] },
    { id: 'B237', businessCode: '70032', businessName: '主副账户划转', category: '高级业务', difficulty: '高级', description: '主账户与多个副账户之间资金划转。', reference: { mainAccount: '6216610198430807776', subAccount: '6225758341912510079', subAccount2: '6222026477295848943', amount: '55829562' }, fields: [{ name: '主账户', type: 'text', value: '6216610198430807776' }, { name: '副账户一', type: 'text', value: '6225758341912510079' }, { name: '副账户二', type: 'text', value: '6222026477295848943' }, { name: '划转金额', type: 'text', value: '55829562' }] },
    { id: 'B238', businessCode: '70033', businessName: '资金归集下拨', category: '高级业务', difficulty: '高级', description: '归集账户向下辖多个账户下拨资金。', reference: { transferNo: '2026092835008619', poolAccount: '6216612622539725066', remitAccount: '6222026294675782182', remitAccount2: '6212263981240744670', amount: '5211656' }, fields: [{ name: '下拨流水号', type: 'text', value: '2026092835008619' }, { name: '归集账户', type: 'text', value: '6216612622539725066' }, { name: '下拨账户一', type: 'text', value: '6222026294675782182' }, { name: '下拨账户二', type: 'text', value: '6212263981240744670' }, { name: '下拨金额', type: 'text', value: '5211656' }] },
    { id: 'B239', businessCode: '70034', businessName: '资金归集下拨', category: '高级业务', difficulty: '高级', description: '归集账户向下辖多个账户下拨资金。', reference: { transferNo: '2026042784419574', poolAccount: '6212267540683150328', remitAccount: '6225752115172624333', remitAccount2: '6226218038222758461', amount: '22430013' }, fields: [{ name: '下拨流水号', type: 'text', value: '2026042784419574' }, { name: '归集账户', type: 'text', value: '6212267540683150328' }, { name: '下拨账户一', type: 'text', value: '6225752115172624333' }, { name: '下拨账户二', type: 'text', value: '6226218038222758461' }, { name: '下拨金额', type: 'text', value: '22430013' }] },
    { id: 'B240', businessCode: '70035', businessName: '多账号对账', category: '高级业务', difficulty: '高级', description: '柜员对多个账户进行余额核对。', reference: { batchId: '2026021970138042', accountNumber: '6217000805592484378', accountNumber2: '6226216368795681291', accountNumber3: '6222027793662549263', totalCount: '89' }, fields: [{ name: '对账批次号', type: 'text', value: '2026021970138042' }, { name: '账户一', type: 'text', value: '6217000805592484378' }, { name: '账户二', type: 'text', value: '6226216368795681291' }, { name: '账户三', type: 'text', value: '6222027793662549263' }, { name: '差异笔数', type: 'text', value: '89' }] },
    { id: 'B241', businessCode: '70036', businessName: '多账号对账', category: '高级业务', difficulty: '高级', description: '柜员对多个账户进行余额核对。', reference: { batchId: '2026010290380511', accountNumber: '6228480421891759662', accountNumber2: '6212268665339890875', accountNumber3: '6217004349255427305', totalCount: '65' }, fields: [{ name: '对账批次号', type: 'text', value: '2026010290380511' }, { name: '账户一', type: 'text', value: '6228480421891759662' }, { name: '账户二', type: 'text', value: '6212268665339890875' }, { name: '账户三', type: 'text', value: '6217004349255427305' }, { name: '差异笔数', type: 'text', value: '65' }] },
    { id: 'B242', businessCode: '70037', businessName: '账户拆分', category: '高级业务', difficulty: '高级', description: '一个账户拆分为多个新账户。', reference: { voucherNo: '2026071400583991', fromAccount: '6226218861406953065', targetAccount: '6212263347837153842', targetAccount2: '6217001081264514350' }, fields: [{ name: '拆分流水号', type: 'text', value: '2026071400583991' }, { name: '原账户', type: 'text', value: '6226218861406953065' }, { name: '新账户一', type: 'text', value: '6212263347837153842' }, { name: '新账户二', type: 'text', value: '6217001081264514350' }] },
    { id: 'B243', businessCode: '70038', businessName: '账户拆分', category: '高级业务', difficulty: '高级', description: '一个账户拆分为多个新账户。', reference: { voucherNo: '2026030793759368', fromAccount: '6212269172833854134', targetAccount: '6212262527691924310', targetAccount2: '6212267060532620629' }, fields: [{ name: '拆分流水号', type: 'text', value: '2026030793759368' }, { name: '原账户', type: 'text', value: '6212269172833854134' }, { name: '新账户一', type: 'text', value: '6212262527691924310' }, { name: '新账户二', type: 'text', value: '6212267060532620629' }] },
    { id: 'B244', businessCode: '70039', businessName: '多币种账户划转', category: '高级业务', difficulty: '高级', description: '客户在人民币、美元、欧元账户间划转资金。', reference: { transferNo: '2026051764350324', accountNumber: '6228485882633972977', usdAccount: '6217001448998032506', eurAccount: '6217006871372712523', amount: '55935506' }, fields: [{ name: '划转流水号', type: 'text', value: '2026051764350324' }, { name: '人民币账户', type: 'text', value: '6228485882633972977' }, { name: '美元账户', type: 'text', value: '6217001448998032506' }, { name: '欧元账户', type: 'text', value: '6217006871372712523' }, { name: '划转金额', type: 'text', value: '55935506' }] },
    { id: 'B245', businessCode: '70040', businessName: '多币种账户划转', category: '高级业务', difficulty: '高级', description: '客户在人民币、美元、欧元账户间划转资金。', reference: { transferNo: '2026062361229459', accountNumber: '6222029343919574041', usdAccount: '6216617019206816523', eurAccount: '6226212571229184923', amount: '87311935' }, fields: [{ name: '划转流水号', type: 'text', value: '2026062361229459' }, { name: '人民币账户', type: 'text', value: '6222029343919574041' }, { name: '美元账户', type: 'text', value: '6216617019206816523' }, { name: '欧元账户', type: 'text', value: '6226212571229184923' }, { name: '划转金额', type: 'text', value: '87311935' }] },
    { id: 'B246', businessCode: '70041', businessName: '多账户利息入账', category: '高级业务', difficulty: '高级', description: '批量向多个账户入账利息。', reference: { batchId: '2026120168586225', accountNumber: '6222028537483613157', accountNumber2: '6226218145409846108', accountNumber3: '6226219279081683353', totalAmount: '53477078' }, fields: [{ name: '入账批次号', type: 'text', value: '2026120168586225' }, { name: '账户一', type: 'text', value: '6222028537483613157' }, { name: '账户二', type: 'text', value: '6226218145409846108' }, { name: '账户三', type: 'text', value: '6226219279081683353' }, { name: '利息总额', type: 'text', value: '53477078' }] },
    { id: 'B247', businessCode: '70042', businessName: '多账户利息入账', category: '高级业务', difficulty: '高级', description: '批量向多个账户入账利息。', reference: { batchId: '2026082430519032', accountNumber: '6228486651645391628', accountNumber2: '6217004055297860144', accountNumber3: '6216616408243324826', totalAmount: '70930750' }, fields: [{ name: '入账批次号', type: 'text', value: '2026082430519032' }, { name: '账户一', type: 'text', value: '6228486651645391628' }, { name: '账户二', type: 'text', value: '6217004055297860144' }, { name: '账户三', type: 'text', value: '6216616408243324826' }, { name: '利息总额', type: 'text', value: '70930750' }] },
    { id: 'B248', businessCode: '70043', businessName: '多账户理财申购', category: '高级业务', difficulty: '高级', description: '客户使用多个账户申购理财产品。', reference: { purchaseNo: '2026080511340423', accountNumber: '6212260795604450374', accountNumber2: '6222028615553208056', totalAmount: '76213893' }, fields: [{ name: '申购流水号', type: 'text', value: '2026080511340423' }, { name: '账户一', type: 'text', value: '6212260795604450374' }, { name: '账户二', type: 'text', value: '6222028615553208056' }, { name: '申购总额', type: 'text', value: '76213893' }] },
    { id: 'B249', businessCode: '70044', businessName: '多账户理财申购', category: '高级业务', difficulty: '高级', description: '客户使用多个账户申购理财产品。', reference: { purchaseNo: '2026091824106162', accountNumber: '6228483532445100455', accountNumber2: '6226219146194626696', totalAmount: '93835867' }, fields: [{ name: '申购流水号', type: 'text', value: '2026091824106162' }, { name: '账户一', type: 'text', value: '6228483532445100455' }, { name: '账户二', type: 'text', value: '6226219146194626696' }, { name: '申购总额', type: 'text', value: '93835867' }] },
    { id: 'B250', businessCode: '70045', businessName: '多账户保证金', category: '高级业务', difficulty: '高级', description: '为多个业务合约存入保证金。', reference: { batchId: '2026090208032375', marginAccount: '6216612560985717775', marginAccount2: '6216617297106225603', totalAmount: '16252920' }, fields: [{ name: '保证金批次号', type: 'text', value: '2026090208032375' }, { name: '保证金账户一', type: 'text', value: '6216612560985717775' }, { name: '保证金账户二', type: 'text', value: '6216617297106225603' }, { name: '保证金总额', type: 'text', value: '16252920' }] },
    { id: 'B251', businessCode: '70046', businessName: '多账户保证金', category: '高级业务', difficulty: '高级', description: '为多个业务合约存入保证金。', reference: { batchId: '2026050985335329', marginAccount: '6216610027400934817', marginAccount2: '6222022363970253886', totalAmount: '72137626' }, fields: [{ name: '保证金批次号', type: 'text', value: '2026050985335329' }, { name: '保证金账户一', type: 'text', value: '6216610027400934817' }, { name: '保证金账户二', type: 'text', value: '6222022363970253886' }, { name: '保证金总额', type: 'text', value: '72137626' }] },
    { id: 'B252', businessCode: '70047', businessName: '多账户转账复核', category: '高级业务', difficulty: '高级', description: '大额多账户转账需双人复核。', reference: { transactionId: '2026080735880271', fromAccount: '6228483771847188375', toAccount: '6212269907008606615', toAccount2: '6226211613245276415', checkAccount: '6216614011360166269' }, fields: [{ name: '转账流水号', type: 'text', value: '2026080735880271' }, { name: '转出账户', type: 'text', value: '6228483771847188375' }, { name: '转入账户一', type: 'text', value: '6212269907008606615' }, { name: '转入账户二', type: 'text', value: '6226211613245276415' }, { name: '复核账号', type: 'text', value: '6216614011360166269' }] },
    { id: 'B253', businessCode: '70048', businessName: '多账户转账复核', category: '高级业务', difficulty: '高级', description: '大额多账户转账需双人复核。', reference: { transactionId: '2026031038419107', fromAccount: '6222021438618869607', toAccount: '6226211349016690183', toAccount2: '6212261760675186033', checkAccount: '6228489559707994626' }, fields: [{ name: '转账流水号', type: 'text', value: '2026031038419107' }, { name: '转出账户', type: 'text', value: '6222021438618869607' }, { name: '转入账户一', type: 'text', value: '6226211349016690183' }, { name: '转入账户二', type: 'text', value: '6212261760675186033' }, { name: '复核账号', type: 'text', value: '6228489559707994626' }] },
    { id: 'B254', businessCode: '70049', businessName: '多账户签约', category: '高级业务', difficulty: '高级', description: '客户一次性签约多个账户的电子银行服务。', reference: { batchId: '2026031401193941', accountNumber: '6226213893375747983', accountNumber2: '6226214274594218206', accountNumber3: '6212267137681626746', transactionId: '2026080333837762' }, fields: [{ name: '签约批次号', type: 'text', value: '2026031401193941' }, { name: '账户一', type: 'text', value: '6226213893375747983' }, { name: '账户二', type: 'text', value: '6226214274594218206' }, { name: '账户三', type: 'text', value: '6212267137681626746' }, { name: '签约流水号', type: 'text', value: '2026080333837762' }] },
    { id: 'B255', businessCode: '70050', businessName: '多账户签约', category: '高级业务', difficulty: '高级', description: '客户一次性签约多个账户的电子银行服务。', reference: { batchId: '2026032423909151', accountNumber: '6226215562746992689', accountNumber2: '6226214438932754731', accountNumber3: '6225759061634679353', transactionId: '2026092806671426' }, fields: [{ name: '签约批次号', type: 'text', value: '2026032423909151' }, { name: '账户一', type: 'text', value: '6226215562746992689' }, { name: '账户二', type: 'text', value: '6226214438932754731' }, { name: '账户三', type: 'text', value: '6225759061634679353' }, { name: '签约流水号', type: 'text', value: '2026092806671426' }] },
    { id: 'B256', businessCode: '70051', businessName: '多账户外汇买卖', category: '高级业务', difficulty: '高级', description: '客户使用多个账户办理外汇买卖。', reference: { transactionId: '2026031758912818', accountNumber: '6216619101541201716', usdAccount: '6217007091523703888', transactionAmount: '87780971' }, fields: [{ name: '交易流水号', type: 'text', value: '2026031758912818' }, { name: '人民币账户', type: 'text', value: '6216619101541201716' }, { name: '美元账户', type: 'text', value: '6217007091523703888' }, { name: '交易金额', type: 'text', value: '87780971' }] },
    { id: 'B257', businessCode: '70052', businessName: '多账户外汇买卖', category: '高级业务', difficulty: '高级', description: '客户使用多个账户办理外汇买卖。', reference: { transactionId: '2026070108875498', accountNumber: '6228480497790006504', usdAccount: '6226215098931055933', transactionAmount: '25183045' }, fields: [{ name: '交易流水号', type: 'text', value: '2026070108875498' }, { name: '人民币账户', type: 'text', value: '6228480497790006504' }, { name: '美元账户', type: 'text', value: '6226215098931055933' }, { name: '交易金额', type: 'text', value: '25183045' }] },
    { id: 'B258', businessCode: '70053', businessName: '多账户质押', category: '高级业务', difficulty: '高级', description: '客户以多个账户资金质押融资。', reference: { voucherNo: '2026051885990100', pledgeAccount: '6217009762604220749', pledgeAccount2: '6226215697746686269', amount: '56447948' }, fields: [{ name: '质押流水号', type: 'text', value: '2026051885990100' }, { name: '质押账户一', type: 'text', value: '6217009762604220749' }, { name: '质押账户二', type: 'text', value: '6226215697746686269' }, { name: '质押金额', type: 'text', value: '56447948' }] },
    { id: 'B259', businessCode: '70054', businessName: '多账户质押', category: '高级业务', difficulty: '高级', description: '客户以多个账户资金质押融资。', reference: { voucherNo: '2026040395593807', pledgeAccount: '6217007007682790136', pledgeAccount2: '6212261268138599719', amount: '26213668' }, fields: [{ name: '质押流水号', type: 'text', value: '2026040395593807' }, { name: '质押账户一', type: 'text', value: '6217007007682790136' }, { name: '质押账户二', type: 'text', value: '6212261268138599719' }, { name: '质押金额', type: 'text', value: '26213668' }] },
    { id: 'B260', businessCode: '70055', businessName: '多账户代发补贴', category: '高级业务', difficulty: '高级', description: '单位批量代发补贴至多账户。', reference: { batchId: '2026100293949109', companyAccount: '3100588704127127694', staffAccount: '6222027746091512187', staffAccount2: '6226219894843895424', totalAmount: '54095033' }, fields: [{ name: '代发批次号', type: 'text', value: '2026100293949109' }, { name: '单位账户', type: 'text', value: '3100588704127127694' }, { name: '补贴账户一', type: 'text', value: '6222027746091512187' }, { name: '补贴账户二', type: 'text', value: '6226219894843895424' }, { name: '代发总额', type: 'text', value: '54095033' }] },
    { id: 'B261', businessCode: '70056', businessName: '多账户代发补贴', category: '高级业务', difficulty: '高级', description: '单位批量代发补贴至多账户。', reference: { batchId: '2026110476604304', companyAccount: '0201828325063940477', staffAccount: '6212265996754576076', staffAccount2: '6212263418622454776', totalAmount: '93243893' }, fields: [{ name: '代发批次号', type: 'text', value: '2026110476604304' }, { name: '单位账户', type: 'text', value: '0201828325063940477' }, { name: '补贴账户一', type: 'text', value: '6212265996754576076' }, { name: '补贴账户二', type: 'text', value: '6212263418622454776' }, { name: '代发总额', type: 'text', value: '93243893' }] },
    { id: 'B262', businessCode: '70057', businessName: '多账户挂账处理', category: '高级业务', difficulty: '高级', description: '多个账户的挂账款项统一处理。', reference: { suspenseNo: '2026062771405829', accountNumber: '6228482270832901547', accountNumber2: '6225754287006005480', amount: '45382612' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026062771405829' }, { name: '挂账账户一', type: 'text', value: '6228482270832901547' }, { name: '挂账账户二', type: 'text', value: '6225754287006005480' }, { name: '挂账金额', type: 'text', value: '45382612' }] },
    { id: 'B263', businessCode: '70058', businessName: '多账户挂账处理', category: '高级业务', difficulty: '高级', description: '多个账户的挂账款项统一处理。', reference: { suspenseNo: '2026120946282907', accountNumber: '6217003923770971939', accountNumber2: '6217006087965570752', amount: '83720648' }, fields: [{ name: '挂账流水号', type: 'text', value: '2026120946282907' }, { name: '挂账账户一', type: 'text', value: '6217003923770971939' }, { name: '挂账账户二', type: 'text', value: '6217006087965570752' }, { name: '挂账金额', type: 'text', value: '83720648' }] },
    { id: 'B264', businessCode: '70059', businessName: '多账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知对多个账户办理止付。', reference: { stopPayNo: '2026062438172613', accountNumber: '6212268325764666478', accountNumber2: '6228483299060087009', accountNumber3: '6212268970280144276' }, fields: [{ name: '止付编号', type: 'text', value: '2026062438172613' }, { name: '止付账户一', type: 'text', value: '6212268325764666478' }, { name: '止付账户二', type: 'text', value: '6228483299060087009' }, { name: '止付账户三', type: 'text', value: '6212268970280144276' }] },
    { id: 'B265', businessCode: '70060', businessName: '多账户止付', category: '高级业务', difficulty: '高级', description: '根据止付通知对多个账户办理止付。', reference: { stopPayNo: '2026121418190116', accountNumber: '6212268839989220689', accountNumber2: '6217005830802177450', accountNumber3: '6217003992851015833' }, fields: [{ name: '止付编号', type: 'text', value: '2026121418190116' }, { name: '止付账户一', type: 'text', value: '6212268839989220689' }, { name: '止付账户二', type: 'text', value: '6217005830802177450' }, { name: '止付账户三', type: 'text', value: '6217003992851015833' }] },
  ];;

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
    examMinutes: 20,
    examScore: 0,
    examMaxScore: 0,
    examResults: [],
    summaryShown: false,
    examSubmitRequested: false
  };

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
    state.examTimeLeft = state.examMinutes * 60;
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

  function updateExamCaption() {
    var caption = document.querySelector('.timer-caption');
    if (caption) caption.textContent = '限时 ' + state.examMinutes + ' 分钟 · 共 80 题';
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

    document.getElementById('examTimeSelect').addEventListener('change', function() {
      state.examMinutes = parseInt(this.value, 10) || 20;
      updateExamCaption();
      if (state.practiceMode === 'exam') {
        // restart the countdown with the newly selected duration
        state.examTimeLeft = state.examMinutes * 60;
        renderExamTimer();
      }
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
    var examTimeSelect = document.getElementById('examTimeSelect');
    if (mode === 'exam') {
      state.examMinutes = parseInt(examTimeSelect && examTimeSelect.value, 10) || state.examMinutes;
      startExamCountdown();
      if (timerLabel) timerLabel.textContent = '考核剩余时间';
      updateExamCaption();
      if (examSubmitBtn) examSubmitBtn.classList.remove('hidden');
      if (examTimeSelect) examTimeSelect.hidden = false;
    } else {
      stopExamCountdown();
      if (timer) timer.classList.remove('exam-warning');
      if (timerLabel) timerLabel.textContent = '系统练习时间';
      if (timerCaption) timerCaption.textContent = '进入系统后持续计时';
      if (examSubmitBtn) examSubmitBtn.classList.add('hidden');
      if (examTimeSelect) examTimeSelect.hidden = true;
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
      cardType: '卡类型',
      checkAccount: '复核账号', bookAccount: '记账账号', authAccount: '授权账号',
      counterpartAccount: '对端账号', relatedAccount: '关联账号',
      currentAccount: '往来账号', assistAccount: '协办账号', auditAccount: '核查账号',
      compareAccount: '对照账号', handleAccount: '经办账号',
      mainAccount: '主账户', poolAccount: '归集账户', memberAccount: '成员账户',
      memberAccount2: '成员账户二', accountNumber2: '账户二', accountNumber3: '账户三',
      relatedAccount2: '关联账户二', toAccount2: '转入账户二',
      staffAccount: '员工账户', staffAccount2: '员工账户二',
      deductAccount2: '扣款账户二', deductAccount3: '扣款账户三',
      cardNumber2: '卡二', cardNumber3: '卡三',
      mergedAccount: '被合并账户', mergedAccount2: '被合并账户二',
      authNo: '授权编号', joinAccount: '联名账户', targetAccount: '目标账户',
      targetAccount2: '目标账户二', frozenAccount2: '冻结账户二',
      subAccount2: '副账户二', remitAccount: '下拨账户', remitAccount2: '下拨账户二',
      usdAccount: '美元账户', eurAccount: '欧元账户',
      marginAccount2: '保证金账户二', pledgeAccount2: '质押账户二',
      fromAccount2: '迁出账户二'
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
    var usedTime = state.examMinutes * 60 - state.examTimeLeft;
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
