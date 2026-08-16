// 由 scripts/convert-bank-to-rust.js 自动生成，请勿手改。
use crate::data::{Field, Question};
use std::sync::LazyLock;

pub static QUESTIONS: LazyLock<Vec<Question>> = LazyLock::new(|| {
    vec![
        Question {
            id: "B001".to_string(),
            business_code: "10001".to_string(),
            business_name: "账户余额查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户到柜面查询本人储蓄账户余额。".to_string(),
            reference: vec![("accountName".to_string(), "张伟".to_string()), ("accountNumber".to_string(), "1738322519137195".to_string()), ("accountType".to_string(), "一类户".to_string()), ("currency".to_string(), "人民币".to_string()), ("balance".to_string(), "58,320.00".to_string()), ("checkAccount".to_string(), "6217005329800274005".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "1738322519137195".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217005329800274005".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B002".to_string(),
            business_code: "10002".to_string(),
            business_name: "客户信息查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "柜员根据客户要求查询客户基本信息。".to_string(),
            reference: vec![("customerName".to_string(), "李娜".to_string()), ("idType".to_string(), "居民身份证".to_string()), ("idNumber".to_string(), "831431194849007926".to_string()), ("phone".to_string(), "13800138000".to_string()), ("address".to_string(), "北京市朝阳区建国路88号".to_string()), ("checkAccount".to_string(), "6226213481271257826".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "李娜".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "831431194849007926".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226213481271257826".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B003".to_string(),
            business_code: "10003".to_string(),
            business_name: "交易明细查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户查询指定时间段内的账户交易明细。".to_string(),
            reference: vec![("accountNumber".to_string(), "2268330799375545".to_string()), ("startDate".to_string(), "20260101".to_string()), ("endDate".to_string(), "20260801".to_string()), ("transactionCount".to_string(), "15".to_string()), ("checkAccount".to_string(), "6226215607312730235".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "2268330799375545".to_string(), options: vec![] },
        Field { name: "开始日期".to_string(), kind: "text".to_string(), value: "20260101".to_string(), options: vec![] },
        Field { name: "结束日期".to_string(), kind: "text".to_string(), value: "20260801".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226215607312730235".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B004".to_string(),
            business_code: "10004".to_string(),
            business_name: "贷款余额查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户查询个人住房贷款剩余本金和还款计划。".to_string(),
            reference: vec![("loanAccount".to_string(), "DK2023010001".to_string()), ("borrower".to_string(), "王强".to_string()), ("loanType".to_string(), "个人住房贷款".to_string()), ("remainingPrincipal".to_string(), "458,000.00".to_string()), ("nextPaymentDate".to_string(), "20260901".to_string()), ("checkAccount".to_string(), "6216613768227484125".to_string()), ("bookAccount".to_string(), "6216612869907008605".to_string())],
            fields: vec![
        Field { name: "贷款账号".to_string(), kind: "text".to_string(), value: "DK2023010001".to_string(), options: vec![] },
        Field { name: "借款人".to_string(), kind: "text".to_string(), value: "王强".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216613768227484125".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6216612869907008605".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B005".to_string(),
            business_code: "10005".to_string(),
            business_name: "账户状态查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询账户当前状态及冻结信息。".to_string(),
            reference: vec![("accountNumber".to_string(), "9502335131517884".to_string()), ("status".to_string(), "正常".to_string()), ("openDate".to_string(), "20200315".to_string()), ("branch".to_string(), "中国工商银行北京分行".to_string()), ("checkAccount".to_string(), "6225756191613245273".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "9502335131517884".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225756191613245273".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B006".to_string(),
            business_code: "10006".to_string(),
            business_name: "利率查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询当前储蓄存款利率。".to_string(),
            reference: vec![("depositType".to_string(), "整存整取".to_string()), ("term".to_string(), "一年".to_string()), ("rate".to_string(), "1.75%".to_string()), ("effectiveDate".to_string(), "20240101".to_string()), ("checkAccount".to_string(), "6212264133724796037".to_string()), ("bookAccount".to_string(), "6225752623384191074".to_string())],
            fields: vec![
        Field { name: "存款类型".to_string(), kind: "select".to_string(), value: "整存整取".to_string(), options: vec!["整存整取".to_string(), "零存整取".to_string(), "活期".to_string()] },
        Field { name: "期限".to_string(), kind: "select".to_string(), value: "一年".to_string(), options: vec!["三个月".to_string(), "半年".to_string(), "一年".to_string(), "三年".to_string(), "五年".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212264133724796037".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6225752623384191074".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B007".to_string(),
            business_code: "10007".to_string(),
            business_name: "手续费查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询跨行转账手续费标准。".to_string(),
            reference: vec![("transferType".to_string(), "跨行转账".to_string()), ("amount".to_string(), "10000".to_string()), ("fee".to_string(), "5.00".to_string()), ("channel".to_string(), "柜台".to_string()), ("checkAccount".to_string(), "6222021438618869607".to_string()), ("bookAccount".to_string(), "6226211349016690183".to_string())],
            fields: vec![
        Field { name: "转账类型".to_string(), kind: "select".to_string(), value: "跨行转账".to_string(), options: vec!["行内转账".to_string(), "跨行转账".to_string(), "同城转账".to_string()] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "10000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222021438618869607".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6226211349016690183".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B008".to_string(),
            business_code: "10008".to_string(),
            business_name: "信用卡账单查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户查询信用卡当期账单明细。".to_string(),
            reference: vec![("cardNumber".to_string(), "9645173793906010".to_string()), ("billMonth".to_string(), "202607".to_string()), ("totalAmount".to_string(), "12,580.00".to_string()), ("minPayment".to_string(), "1,258.00".to_string()), ("dueDate".to_string(), "20260825".to_string()), ("checkAccount".to_string(), "6212261760675186033".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "9645173793906010".to_string(), options: vec![] },
        Field { name: "账单月份".to_string(), kind: "text".to_string(), value: "202607".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212261760675186033".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B009".to_string(),
            business_code: "10009".to_string(),
            business_name: "外汇牌价查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "查询当日外汇买入卖出牌价。".to_string(),
            reference: vec![("currency".to_string(), "美元".to_string()), ("buyRate".to_string(), "720.50".to_string()), ("sellRate".to_string(), "723.50".to_string()), ("middleRate".to_string(), "722.00".to_string()), ("date".to_string(), "20260801".to_string()), ("checkAccount".to_string(), "6228489559707994626".to_string()), ("bookAccount".to_string(), "6217004346154599382".to_string())],
            fields: vec![
        Field { name: "币种".to_string(), kind: "select".to_string(), value: "美元".to_string(), options: vec!["美元".to_string(), "欧元".to_string(), "日元".to_string(), "英镑".to_string()] },
        Field { name: "日期".to_string(), kind: "text".to_string(), value: "20260801".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228489559707994626".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6217004346154599382".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B010".to_string(),
            business_code: "10010".to_string(),
            business_name: "理财产品查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户查询在售理财产品列表。".to_string(),
            reference: vec![("productName".to_string(), "稳利宝90天".to_string()), ("expectedReturn".to_string(), "3.85%".to_string()), ("riskLevel".to_string(), "中低".to_string()), ("minAmount".to_string(), "10000".to_string()), ("term".to_string(), "90天".to_string()), ("checkAccount".to_string(), "6226213375747983231".to_string()), ("bookAccount".to_string(), "6212268308051682549".to_string())],
            fields: vec![
        Field { name: "产品名称".to_string(), kind: "text".to_string(), value: "稳利宝90天".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226213375747983231".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6212268308051682549".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B011".to_string(),
            business_code: "10011".to_string(),
            business_name: "客户等级查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询客户星级等级和权益。".to_string(),
            reference: vec![("customerName".to_string(), "赵敏".to_string()), ("level".to_string(), "五星级".to_string()), ("points".to_string(), "28500".to_string()), ("validUntil".to_string(), "20270101".to_string()), ("checkAccount".to_string(), "6222022562304409425".to_string()), ("bookAccount".to_string(), "6216615605659224108".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "赵敏".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222022562304409425".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6216615605659224108".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B012".to_string(),
            business_code: "10012".to_string(),
            business_name: "定期存款查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询客户名下所有定期存款。".to_string(),
            reference: vec![("customerName".to_string(), "刘洋".to_string()), ("depositCount".to_string(), "3".to_string()), ("totalAmount".to_string(), "150,000.00".to_string()), ("maturityDate".to_string(), "20270315".to_string()), ("checkAccount".to_string(), "6217007681626746030".to_string()), ("bookAccount".to_string(), "6217008377625008428".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "刘洋".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217007681626746030".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6217008377625008428".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B013".to_string(),
            business_code: "10013".to_string(),
            business_name: "电子回单查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据交易流水号查询电子回单。".to_string(),
            reference: vec![("transactionId".to_string(), "TXN20260801001".to_string()), ("amount".to_string(), "5000.00".to_string()), ("date".to_string(), "20260801".to_string()), ("type".to_string(), "转账".to_string()), ("checkAccount".to_string(), "6222028294145806874".to_string()), ("bookAccount".to_string(), "6216619443893275470".to_string())],
            fields: vec![
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "TXN20260801001".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222028294145806874".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6216619443893275470".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B014".to_string(),
            business_code: "10014".to_string(),
            business_name: "账户开户行查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询账户的开户行信息。".to_string(),
            reference: vec![("accountNumber".to_string(), "3233248492315623".to_string()), ("branch".to_string(), "中国工商银行北京朝阳支行".to_string()), ("branchCode".to_string(), "102100099999".to_string()), ("checkAccount".to_string(), "6212267906671426253".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3233248492315623".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212267906671426253".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B015".to_string(),
            business_code: "10015".to_string(),
            business_name: "密码状态查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询账户密码状态。".to_string(),
            reference: vec![("accountNumber".to_string(), "2181168149684314".to_string()), ("passwordStatus".to_string(), "正常".to_string()), ("lastChangeDate".to_string(), "20260501".to_string()), ("checkAccount".to_string(), "6228488912818240150".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "2181168149684314".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228488912818240150".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B016".to_string(),
            business_code: "10016".to_string(),
            business_name: "签约关系查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "查询账户的代扣代缴签约关系。".to_string(),
            reference: vec![("accountNumber".to_string(), "2069113156412455".to_string()), ("signType".to_string(), "水电费代扣".to_string()), ("signDate".to_string(), "20240101".to_string()), ("status".to_string(), "正常".to_string()), ("checkAccount".to_string(), "6225754718950497794".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "2069113156412455".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225754718950497794".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B017".to_string(),
            business_code: "10017".to_string(),
            business_name: "对账单查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "查询企业对账单信息。".to_string(),
            reference: vec![("companyName".to_string(), "北京科技有限公司".to_string()), ("accountNumber".to_string(), "3100750089868173419".to_string()), ("period".to_string(), "202607".to_string()), ("balance".to_string(), "258,900.00".to_string()), ("checkAccount".to_string(), "6217005350409241716".to_string())],
            fields: vec![
        Field { name: "企业名称".to_string(), kind: "text".to_string(), value: "北京科技有限公司".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3100750089868173419".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217005350409241716".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B018".to_string(),
            business_code: "10018".to_string(),
            business_name: "征信报告查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户授权查询个人征信报告。".to_string(),
            reference: vec![("customerName".to_string(), "陈晨".to_string()), ("idNumber".to_string(), "949521196278328114".to_string()), ("queryReason".to_string(), "贷款审批".to_string()), ("reportDate".to_string(), "20260801".to_string()), ("checkAccount".to_string(), "6216617692195098939".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "陈晨".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "949521196278328114".to_string(), options: vec![] },
        Field { name: "查询原因".to_string(), kind: "select".to_string(), value: "贷款审批".to_string(), options: vec!["贷款审批".to_string(), "信用卡审批".to_string(), "本人查询".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216617692195098939".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B019".to_string(),
            business_code: "10019".to_string(),
            business_name: "积分查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询客户银行卡积分余额。".to_string(),
            reference: vec![("cardNumber".to_string(), "7055351139249547".to_string()), ("points".to_string(), "15800".to_string()), ("expiryDate".to_string(), "20270101".to_string()), ("checkAccount".to_string(), "6222029102956977461".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "7055351139249547".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222029102956977461".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B020".to_string(),
            business_code: "10020".to_string(),
            business_name: "限额查询".to_string(),
            category: "查询类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "查询账户转账限额设置。".to_string(),
            reference: vec![("accountNumber".to_string(), "3243480913956888".to_string()), ("dailyLimit".to_string(), "50000".to_string()), ("singleLimit".to_string(), "20000".to_string()), ("channel".to_string(), "网银".to_string()), ("checkAccount".to_string(), "6212268626521973952".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3243480913956888".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212268626521973952".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B021".to_string(),
            business_code: "20001".to_string(),
            business_name: "现金存款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户到柜台办理现金存款业务。".to_string(),
            reference: vec![("accountNumber".to_string(), "0224063178275610".to_string()), ("accountName".to_string(), "张伟".to_string()), ("amount".to_string(), "5000".to_string()), ("currency".to_string(), "人民币".to_string()), ("checkAccount".to_string(), "6228480720955938074".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0224063178275610".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "5000".to_string(), options: vec![] },
        Field { name: "币种".to_string(), kind: "select".to_string(), value: "人民币".to_string(), options: vec!["人民币".to_string(), "美元".to_string(), "欧元".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228480720955938074".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B022".to_string(),
            business_code: "20002".to_string(),
            business_name: "现金取款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户持卡到柜台办理现金取款。".to_string(),
            reference: vec![("cardNumber".to_string(), "8538016367329736".to_string()), ("accountName".to_string(), "李娜".to_string()), ("amount".to_string(), "2000".to_string()), ("currency".to_string(), "人民币".to_string()), ("checkAccount".to_string(), "6217007007682790136".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "8538016367329736".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "2000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217007007682790136".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B023".to_string(),
            business_code: "20003".to_string(),
            business_name: "定期存入".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理定期存款开户。".to_string(),
            reference: vec![("accountNumber".to_string(), "5912577683006926".to_string()), ("accountName".to_string(), "王强".to_string()), ("amount".to_string(), "6109766".to_string()), ("term".to_string(), "一年".to_string()), ("rate".to_string(), "1.75%".to_string()), ("checkAccount".to_string(), "6212261268138599719".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "5912577683006926".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "6109766".to_string(), options: vec![] },
        Field { name: "期限".to_string(), kind: "select".to_string(), value: "一年".to_string(), options: vec!["三个月".to_string(), "半年".to_string(), "一年".to_string(), "三年".to_string(), "五年".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212261268138599719".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B024".to_string(),
            business_code: "20004".to_string(),
            business_name: "定期支取".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户提前支取定期存款。".to_string(),
            reference: vec![("depositAccount".to_string(), "DT2025010001".to_string()), ("accountName".to_string(), "赵敏".to_string()), ("principal".to_string(), "50000".to_string()), ("interest".to_string(), "437.50".to_string()), ("penalty".to_string(), "87.50".to_string()), ("checkAccount".to_string(), "6216618704127127691".to_string()), ("bookAccount".to_string(), "6226217731859196804".to_string())],
            fields: vec![
        Field { name: "定期账号".to_string(), kind: "text".to_string(), value: "DT2025010001".to_string(), options: vec![] },
        Field { name: "本金".to_string(), kind: "text".to_string(), value: "50000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216618704127127691".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6226217731859196804".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B025".to_string(),
            business_code: "20005".to_string(),
            business_name: "零存整取".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理零存整取业务。".to_string(),
            reference: vec![("accountNumber".to_string(), "1902913337346255".to_string()), ("accountName".to_string(), "刘洋".to_string()), ("monthlyAmount".to_string(), "2000".to_string()), ("term".to_string(), "一年".to_string()), ("checkAccount".to_string(), "6228481774609151211".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "1902913337346255".to_string(), options: vec![] },
        Field { name: "月存金额".to_string(), kind: "text".to_string(), value: "2000".to_string(), options: vec![] },
        Field { name: "期限".to_string(), kind: "select".to_string(), value: "一年".to_string(), options: vec!["一年".to_string(), "三年".to_string(), "五年".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228481774609151211".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B026".to_string(),
            business_code: "20006".to_string(),
            business_name: "存本取息".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理存本取息业务。".to_string(),
            reference: vec![("accountNumber".to_string(), "8355108265664887".to_string()), ("accountName".to_string(), "陈晨".to_string()), ("principal".to_string(), "200000".to_string()), ("term".to_string(), "三年".to_string()), ("monthlyInterest".to_string(), "583.33".to_string()), ("checkAccount".to_string(), "6216619989484389542".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "8355108265664887".to_string(), options: vec![] },
        Field { name: "本金".to_string(), kind: "text".to_string(), value: "200000".to_string(), options: vec![] },
        Field { name: "期限".to_string(), kind: "select".to_string(), value: "三年".to_string(), options: vec!["一年".to_string(), "三年".to_string(), "五年".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216619989484389542".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B027".to_string(),
            business_code: "20007".to_string(),
            business_name: "大额现金存款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户存入大额现金需登记。".to_string(),
            reference: vec![("accountNumber".to_string(), "3631077399318958".to_string()), ("accountName".to_string(), "周杰".to_string()), ("amount".to_string(), "98536716".to_string()), ("source".to_string(), "经营收入".to_string()), ("idType".to_string(), "居民身份证".to_string()), ("idNumber".to_string(), "705516191069580934".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3631077399318958".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "98536716".to_string(), options: vec![] },
        Field { name: "现金来源".to_string(), kind: "text".to_string(), value: "经营收入".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "705516191069580934".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B028".to_string(),
            business_code: "20008".to_string(),
            business_name: "大额现金取款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户支取大额现金需提前预约。".to_string(),
            reference: vec![("accountNumber".to_string(), "0332649824363808".to_string()), ("accountName".to_string(), "吴磊".to_string()), ("amount".to_string(), "5508292".to_string()), ("appointmentId".to_string(), "APT20260801001".to_string()), ("checkAccount".to_string(), "6216619800829965286".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0332649824363808".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "5508292".to_string(), options: vec![] },
        Field { name: "预约编号".to_string(), kind: "text".to_string(), value: "APT20260801001".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216619800829965286".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B029".to_string(),
            business_code: "20009".to_string(),
            business_name: "外币兑换".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户将美元兑换为人民币。".to_string(),
            reference: vec![("customerName".to_string(), "孙丽".to_string()), ("idNumber".to_string(), "182989198819899392".to_string()), ("usdAmount".to_string(), "5000".to_string()), ("rate".to_string(), "720.50".to_string()), ("cnyAmount".to_string(), "36025.00".to_string()), ("checkAccount".to_string(), "6225752245477949711".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "孙丽".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "182989198819899392".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "5000".to_string(), options: vec![] },
        Field { name: "人民币金额".to_string(), kind: "text".to_string(), value: "36025".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225752245477949711".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B030".to_string(),
            business_code: "20010".to_string(),
            business_name: "整存零取".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理整存零取业务。".to_string(),
            reference: vec![("accountNumber".to_string(), "0271153659308370".to_string()), ("accountName".to_string(), "郑浩".to_string()), ("principal".to_string(), "60000".to_string()), ("term".to_string(), "一年".to_string()), ("monthlyWithdraw".to_string(), "5000".to_string()), ("checkAccount".to_string(), "6225752057015029850".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0271153659308370".to_string(), options: vec![] },
        Field { name: "本金".to_string(), kind: "text".to_string(), value: "60000".to_string(), options: vec![] },
        Field { name: "期限".to_string(), kind: "select".to_string(), value: "一年".to_string(), options: vec!["一年".to_string(), "三年".to_string(), "五年".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225752057015029850".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B031".to_string(),
            business_code: "20011".to_string(),
            business_name: "通知存款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理一天通知存款。".to_string(),
            reference: vec![("accountNumber".to_string(), "9375247078502874".to_string()), ("accountName".to_string(), "马超".to_string()), ("amount".to_string(), "91941408".to_string()), ("notifyType".to_string(), "一天通知".to_string()), ("rate".to_string(), "0.80%".to_string()), ("checkAccount".to_string(), "6217004781774287002".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "9375247078502874".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "91941408".to_string(), options: vec![] },
        Field { name: "通知类型".to_string(), kind: "select".to_string(), value: "一天通知".to_string(), options: vec!["一天通知".to_string(), "七天通知".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217004781774287002".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B032".to_string(),
            business_code: "20012".to_string(),
            business_name: "协定存款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理协定存款业务。".to_string(),
            reference: vec![("accountNumber".to_string(), "3100464575251461486".to_string()), ("companyName".to_string(), "上海贸易有限公司".to_string()), ("basicAmount".to_string(), "71198328".to_string()), ("agreementRate".to_string(), "1.15%".to_string()), ("checkAccount".to_string(), "6222028290733923774".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3100464575251461486".to_string(), options: vec![] },
        Field { name: "企业名称".to_string(), kind: "text".to_string(), value: "上海贸易有限公司".to_string(), options: vec![] },
        Field { name: "基本额度".to_string(), kind: "text".to_string(), value: "71198328".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222028290733923774".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B033".to_string(),
            business_code: "20013".to_string(),
            business_name: "教育储蓄".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户为子女办理教育储蓄。".to_string(),
            reference: vec![("accountNumber".to_string(), "3130173075616353".to_string()), ("accountName".to_string(), "林峰".to_string()), ("studentName".to_string(), "林小明".to_string()), ("school".to_string(), "北京第一中学".to_string()), ("monthlyAmount".to_string(), "500".to_string()), ("checkAccount".to_string(), "6228485707578483815".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3130173075616353".to_string(), options: vec![] },
        Field { name: "学生姓名".to_string(), kind: "text".to_string(), value: "林小明".to_string(), options: vec![] },
        Field { name: "月存金额".to_string(), kind: "text".to_string(), value: "500".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228485707578483815".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B034".to_string(),
            business_code: "20014".to_string(),
            business_name: "定活两便".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理定活两便存款。".to_string(),
            reference: vec![("accountNumber".to_string(), "0382278247145295".to_string()), ("accountName".to_string(), "黄磊".to_string()), ("amount".to_string(), "20000".to_string()), ("rate".to_string(), "按一年期定期六折".to_string()), ("checkAccount".to_string(), "6225752613683257643".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0382278247145295".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "20000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225752613683257643".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B035".to_string(),
            business_code: "20015".to_string(),
            business_name: "现金汇款".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户以现金方式向异地汇款。".to_string(),
            reference: vec![("payeeName".to_string(), "张三".to_string()), ("payeeAccount".to_string(), "1846564921697821".to_string()), ("payeeBank".to_string(), "中国工商银行上海分行".to_string()), ("amount".to_string(), "8000".to_string()), ("fee".to_string(), "8.00".to_string()), ("checkAccount".to_string(), "6212263291249085871".to_string())],
            fields: vec![
        Field { name: "收款人".to_string(), kind: "text".to_string(), value: "张三".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "1846564921697821".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "8000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212263291249085871".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B036".to_string(),
            business_code: "20016".to_string(),
            business_name: "零钱兑换".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户兑换零钱。".to_string(),
            reference: vec![("accountNumber".to_string(), "6482679037245153".to_string()), ("amount".to_string(), "1000".to_string()), ("denomination".to_string(), "10元".to_string()), ("checkAccount".to_string(), "6226219889039370356".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6482679037245153".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "1000".to_string(), options: vec![] },
        Field { name: "面额".to_string(), kind: "select".to_string(), value: "10元".to_string(), options: vec!["1元".to_string(), "5元".to_string(), "10元".to_string(), "20元".to_string(), "50元".to_string(), "100元".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226219889039370356".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B037".to_string(),
            business_code: "20017".to_string(),
            business_name: "残币兑换".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户兑换残缺人民币。".to_string(),
            reference: vec![("amount".to_string(), "500".to_string()), ("condition".to_string(), "残缺面积不超过1/5".to_string()), ("exchangeAmount".to_string(), "500".to_string()), ("checkAccount".to_string(), "6217006849749440499".to_string()), ("bookAccount".to_string(), "6226219892206845838".to_string())],
            fields: vec![
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "500".to_string(), options: vec![] },
        Field { name: "残缺程度".to_string(), kind: "select".to_string(), value: "残缺面积不超过1/5".to_string(), options: vec!["残缺面积不超过1/5".to_string(), "残缺面积不超过1/2".to_string(), "残缺面积超过1/2".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217006849749440499".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6226219892206845838".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B038".to_string(),
            business_code: "20018".to_string(),
            business_name: "定期到期支取".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户支取到期定期存款。".to_string(),
            reference: vec![("depositAccount".to_string(), "DT20250801001".to_string()), ("accountName".to_string(), "周杰".to_string()), ("principal".to_string(), "100000".to_string()), ("interest".to_string(), "1750".to_string()), ("maturityDate".to_string(), "20260801".to_string()), ("checkAccount".to_string(), "6228482050443905784".to_string()), ("bookAccount".to_string(), "6228483590235200257".to_string())],
            fields: vec![
        Field { name: "定期账号".to_string(), kind: "text".to_string(), value: "DT20250801001".to_string(), options: vec![] },
        Field { name: "本金".to_string(), kind: "text".to_string(), value: "100000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228482050443905784".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6228483590235200257".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B039".to_string(),
            business_code: "20019".to_string(),
            business_name: "利息税扣缴".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "查询利息税扣缴情况。".to_string(),
            reference: vec![("accountNumber".to_string(), "5919480879928302".to_string()), ("taxYear".to_string(), "2025".to_string()), ("interestIncome".to_string(), "3500".to_string()), ("taxAmount".to_string(), "700".to_string()), ("checkAccount".to_string(), "6212262137643563990".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "5919480879928302".to_string(), options: vec![] },
        Field { name: "税年".to_string(), kind: "text".to_string(), value: "2025".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212262137643563990".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B040".to_string(),
            business_code: "20020".to_string(),
            business_name: "存款证明".to_string(),
            category: "存取款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请开具存款证明。".to_string(),
            reference: vec![("accountNumber".to_string(), "4979601368335821".to_string()), ("accountName".to_string(), "孙丽".to_string()), ("balance".to_string(), "200000".to_string()), ("purpose".to_string(), "签证申请".to_string()), ("validUntil".to_string(), "20270201".to_string()), ("checkAccount".to_string(), "6217006539051874605".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "4979601368335821".to_string(), options: vec![] },
        Field { name: "用途".to_string(), kind: "text".to_string(), value: "签证申请".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217006539051874605".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B041".to_string(),
            business_code: "30001".to_string(),
            business_name: "行内转账".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理本行账户间转账。".to_string(),
            reference: vec![("fromAccount".to_string(), "9298193022986115".to_string()), ("toAccount".to_string(), "1684480111581712".to_string()), ("amount".to_string(), "10000".to_string()), ("remark".to_string(), "货款".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "9298193022986115".to_string(), options: vec![] },
        Field { name: "转入账号".to_string(), kind: "text".to_string(), value: "1684480111581712".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "10000".to_string(), options: vec![] },
        Field { name: "摘要".to_string(), kind: "text".to_string(), value: "货款".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B042".to_string(),
            business_code: "30002".to_string(),
            business_name: "跨行转账".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理跨行转账业务。".to_string(),
            reference: vec![("fromAccount".to_string(), "7479325694049682".to_string()), ("toAccount".to_string(), "5124903978294228".to_string()), ("toBank".to_string(), "中国建设银行北京分行".to_string()), ("amount".to_string(), "25000".to_string()), ("fee".to_string(), "2.50".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "7479325694049682".to_string(), options: vec![] },
        Field { name: "转入账号".to_string(), kind: "text".to_string(), value: "5124903978294228".to_string(), options: vec![] },
        Field { name: "收款银行".to_string(), kind: "text".to_string(), value: "中国建设银行北京分行".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "25000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B043".to_string(),
            business_code: "30003".to_string(),
            business_name: "对公转账".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理对公账户转账。".to_string(),
            reference: vec![("fromAccount".to_string(), "0200576615886000729".to_string()), ("companyName".to_string(), "北京科技有限公司".to_string()), ("toAccount".to_string(), "3100400974300970499".to_string()), ("toCompany".to_string(), "上海贸易有限公司".to_string()), ("amount".to_string(), "87863291".to_string()), ("purpose".to_string(), "采购款".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "0200576615886000729".to_string(), options: vec![] },
        Field { name: "转入账号".to_string(), kind: "text".to_string(), value: "3100400974300970499".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "87863291".to_string(), options: vec![] },
        Field { name: "用途".to_string(), kind: "text".to_string(), value: "采购款".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B044".to_string(),
            business_code: "30004".to_string(),
            business_name: "批量转账".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理工资批量转账。".to_string(),
            reference: vec![("fromAccount".to_string(), "0201749469057139337".to_string()), ("totalCount".to_string(), "50".to_string()), ("totalAmount".to_string(), "24414269".to_string()), ("batchId".to_string(), "BAT20260801001".to_string()), ("checkAccount".to_string(), "6212264378199648276".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "0201749469057139337".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "50".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "24414269".to_string(), options: vec![] },
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "BAT20260801001".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212264378199648276".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B045".to_string(),
            business_code: "30005".to_string(),
            business_name: "手机号转账".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "通过手机号向他人转账。".to_string(),
            reference: vec![("fromAccount".to_string(), "5129009470981288".to_string()), ("toPhone".to_string(), "13900139000".to_string()), ("toName".to_string(), "张三".to_string()), ("amount".to_string(), "3000".to_string()), ("checkAccount".to_string(), "6228486387888150401".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "5129009470981288".to_string(), options: vec![] },
        Field { name: "收款手机".to_string(), kind: "text".to_string(), value: "13900139000".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "3000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228486387888150401".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B046".to_string(),
            business_code: "30006".to_string(),
            business_name: "预约转账".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "设置定时预约转账。".to_string(),
            reference: vec![("fromAccount".to_string(), "4762967338788504".to_string()), ("toAccount".to_string(), "0106492316200030".to_string()), ("amount".to_string(), "5000".to_string()), ("executeDate".to_string(), "20260901".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "4762967338788504".to_string(), options: vec![] },
        Field { name: "转入账号".to_string(), kind: "text".to_string(), value: "0106492316200030".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "5000".to_string(), options: vec![] },
        Field { name: "执行日期".to_string(), kind: "text".to_string(), value: "20260901".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B047".to_string(),
            business_code: "30007".to_string(),
            business_name: "信用卡还款".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "中级".to_string(),
            description: "用储蓄卡为信用卡还款。".to_string(),
            reference: vec![("debitCard".to_string(), "8098300571257619".to_string()), ("creditCard".to_string(), "1459010254127806".to_string()), ("amount".to_string(), "12580".to_string()), ("type".to_string(), "全额还款".to_string())],
            fields: vec![
        Field { name: "储蓄卡号".to_string(), kind: "text".to_string(), value: "8098300571257619".to_string(), options: vec![] },
        Field { name: "信用卡号".to_string(), kind: "text".to_string(), value: "1459010254127806".to_string(), options: vec![] },
        Field { name: "还款金额".to_string(), kind: "text".to_string(), value: "12580".to_string(), options: vec![] },
        Field { name: "还款类型".to_string(), kind: "select".to_string(), value: "全额还款".to_string(), options: vec!["全额还款".to_string(), "最低还款".to_string(), "自定义金额".to_string()] }
            ],
        },
        Question {
            id: "B048".to_string(),
            business_code: "30008".to_string(),
            business_name: "贷款发放".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "发放个人消费贷款。".to_string(),
            reference: vec![("loanAccount".to_string(), "DK2026080001".to_string()), ("borrower".to_string(), "王强".to_string()), ("idNumber".to_string(), "945417194008179354".to_string()), ("amount".to_string(), "54251483".to_string()), ("term".to_string(), "36个月".to_string()), ("rate".to_string(), "4.75%".to_string()), ("checkAccount".to_string(), "6228480845176602801".to_string())],
            fields: vec![
        Field { name: "贷款账号".to_string(), kind: "text".to_string(), value: "DK2026080001".to_string(), options: vec![] },
        Field { name: "借款人".to_string(), kind: "text".to_string(), value: "王强".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "945417194008179354".to_string(), options: vec![] },
        Field { name: "贷款金额".to_string(), kind: "text".to_string(), value: "54251483".to_string(), options: vec![] },
        Field { name: "期限".to_string(), kind: "select".to_string(), value: "36个月".to_string(), options: vec!["12个月".to_string(), "24个月".to_string(), "36个月".to_string(), "60个月".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228480845176602801".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B049".to_string(),
            business_code: "30009".to_string(),
            business_name: "贷款还款".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "办理个人贷款提前还款。".to_string(),
            reference: vec![("loanAccount".to_string(), "DK2024010001".to_string()), ("borrower".to_string(), "李娜".to_string()), ("remainingPrincipal".to_string(), "350000".to_string()), ("repayAmount".to_string(), "73346099".to_string()), ("penalty".to_string(), "500".to_string()), ("checkAccount".to_string(), "6225751549912716556".to_string()), ("bookAccount".to_string(), "6216615688674881078".to_string())],
            fields: vec![
        Field { name: "贷款账号".to_string(), kind: "text".to_string(), value: "DK2024010001".to_string(), options: vec![] },
        Field { name: "还款金额".to_string(), kind: "text".to_string(), value: "73346099".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225751549912716556".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6216615688674881078".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B050".to_string(),
            business_code: "30010".to_string(),
            business_name: "外汇汇款".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "办理跨境外汇汇款。".to_string(),
            reference: vec![("fromAccount".to_string(), "9572699722572484".to_string()), ("beneficiaryName".to_string(), "John Smith".to_string()), ("beneficiaryBank".to_string(), "Bank of America".to_string()), ("swiftCode".to_string(), "BOFAUS3N".to_string()), ("usdAmount".to_string(), "10000".to_string()), ("purpose".to_string(), "留学费用".to_string()), ("checkAccount".to_string(), "6225758516879075915".to_string())],
            fields: vec![
        Field { name: "汇款账号".to_string(), kind: "text".to_string(), value: "9572699722572484".to_string(), options: vec![] },
        Field { name: "收款人".to_string(), kind: "text".to_string(), value: "John Smith".to_string(), options: vec![] },
        Field { name: "SWIFT代码".to_string(), kind: "text".to_string(), value: "BOFAUS3N".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "10000".to_string(), options: vec![] },
        Field { name: "汇款用途".to_string(), kind: "select".to_string(), value: "留学费用".to_string(), options: vec!["留学费用".to_string(), "旅游消费".to_string(), "赡家汇款".to_string(), "贸易货款".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225758516879075915".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B051".to_string(),
            business_code: "30011".to_string(),
            business_name: "定活互转".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "定期与活期账户互转。".to_string(),
            reference: vec![("fromAccount".to_string(), "DT2025010001".to_string()), ("toAccount".to_string(), "3379779730313248".to_string()), ("amount".to_string(), "50000".to_string()), ("direction".to_string(), "定期转活期".to_string()), ("checkAccount".to_string(), "6217009842227099694".to_string())],
            fields: vec![
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "DT2025010001".to_string(), options: vec![] },
        Field { name: "转入账号".to_string(), kind: "text".to_string(), value: "3379779730313248".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "50000".to_string(), options: vec![] },
        Field { name: "方向".to_string(), kind: "select".to_string(), value: "定期转活期".to_string(), options: vec!["定期转活期".to_string(), "活期转定期".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217009842227099694".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B052".to_string(),
            business_code: "30012".to_string(),
            business_name: "基金申购".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申购基金产品。".to_string(),
            reference: vec![("accountNumber".to_string(), "6670284361990669".to_string()), ("fundCode".to_string(), "000001".to_string()), ("fundName".to_string(), "华夏成长混合".to_string()), ("amount".to_string(), "10000".to_string()), ("share".to_string(), "5000.00".to_string()), ("checkAccount".to_string(), "6226214961227204112".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6670284361990669".to_string(), options: vec![] },
        Field { name: "基金代码".to_string(), kind: "text".to_string(), value: "000001".to_string(), options: vec![] },
        Field { name: "申购金额".to_string(), kind: "text".to_string(), value: "10000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226214961227204112".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B053".to_string(),
            business_code: "30013".to_string(),
            business_name: "基金赎回".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户赎回基金产品。".to_string(),
            reference: vec![("accountNumber".to_string(), "3179775653026530".to_string()), ("fundCode".to_string(), "000001".to_string()), ("share".to_string(), "5000.00".to_string()), ("amount".to_string(), "10500.00".to_string()), ("checkAccount".to_string(), "6217004742196811670".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3179775653026530".to_string(), options: vec![] },
        Field { name: "基金代码".to_string(), kind: "text".to_string(), value: "000001".to_string(), options: vec![] },
        Field { name: "赎回份额".to_string(), kind: "text".to_string(), value: "5000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217004742196811670".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B054".to_string(),
            business_code: "30014".to_string(),
            business_name: "理财产品购买".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户购买银行理财产品。".to_string(),
            reference: vec![("accountNumber".to_string(), "8029824535941071".to_string()), ("productCode".to_string(), "FP202608001".to_string()), ("productName".to_string(), "稳利宝90天".to_string()), ("amount".to_string(), "50000".to_string()), ("expectedReturn".to_string(), "3.85%".to_string()), ("checkAccount".to_string(), "6226214233677403028".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "8029824535941071".to_string(), options: vec![] },
        Field { name: "产品代码".to_string(), kind: "text".to_string(), value: "FP202608001".to_string(), options: vec![] },
        Field { name: "购买金额".to_string(), kind: "text".to_string(), value: "50000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226214233677403028".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B055".to_string(),
            business_code: "30015".to_string(),
            business_name: "代扣代缴".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "办理水电费代扣签约。".to_string(),
            reference: vec![("accountNumber".to_string(), "5272473073297764".to_string()), ("serviceType".to_string(), "电费".to_string()), ("customerNo".to_string(), "BJ20260001".to_string()), ("companyName".to_string(), "北京电力公司".to_string()), ("checkAccount".to_string(), "6216610740094628541".to_string())],
            fields: vec![
        Field { name: "扣款账号".to_string(), kind: "text".to_string(), value: "5272473073297764".to_string(), options: vec![] },
        Field { name: "服务类型".to_string(), kind: "select".to_string(), value: "电费".to_string(), options: vec!["电费".to_string(), "水费".to_string(), "燃气费".to_string(), "话费".to_string()] },
        Field { name: "客户编号".to_string(), kind: "text".to_string(), value: "BJ20260001".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216610740094628541".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B056".to_string(),
            business_code: "30016".to_string(),
            business_name: "工资代发".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理工资代发业务。".to_string(),
            reference: vec![("companyAccount".to_string(), "3100895386855100023".to_string()), ("companyName".to_string(), "北京科技有限公司".to_string()), ("totalCount".to_string(), "35".to_string()), ("totalAmount".to_string(), "22502815".to_string()), ("period".to_string(), "202607".to_string()), ("checkAccount".to_string(), "6225750299109913415".to_string())],
            fields: vec![
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "3100895386855100023".to_string(), options: vec![] },
        Field { name: "企业名称".to_string(), kind: "text".to_string(), value: "北京科技有限公司".to_string(), options: vec![] },
        Field { name: "发放人数".to_string(), kind: "text".to_string(), value: "35".to_string(), options: vec![] },
        Field { name: "发放总额".to_string(), kind: "text".to_string(), value: "22502815".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225750299109913415".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B057".to_string(),
            business_code: "30017".to_string(),
            business_name: "社保缴费".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "个人缴纳社会保险费。".to_string(),
            reference: vec![("accountNumber".to_string(), "4228214102194533".to_string()), ("socialSecurityNo".to_string(), "SB110101199003071234".to_string()), ("amount".to_string(), "1500".to_string()), ("period".to_string(), "202608".to_string()), ("checkAccount".to_string(), "6212260857221442737".to_string())],
            fields: vec![
        Field { name: "扣款账号".to_string(), kind: "text".to_string(), value: "4228214102194533".to_string(), options: vec![] },
        Field { name: "社保号".to_string(), kind: "text".to_string(), value: "SB110101199003071234".to_string(), options: vec![] },
        Field { name: "缴费金额".to_string(), kind: "text".to_string(), value: "1500".to_string(), options: vec![] },
        Field { name: "缴费月份".to_string(), kind: "text".to_string(), value: "202608".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212260857221442737".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B058".to_string(),
            business_code: "30018".to_string(),
            business_name: "税款缴纳".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业缴纳增值税。".to_string(),
            reference: vec![("companyAccount".to_string(), "0201402734733652886".to_string()), ("taxType".to_string(), "增值税".to_string()), ("taxPeriod".to_string(), "202607".to_string()), ("amount".to_string(), "35000".to_string()), ("taxNo".to_string(), "91110105MA0XXXXX".to_string()), ("checkAccount".to_string(), "6217004304712601760".to_string())],
            fields: vec![
        Field { name: "缴税账号".to_string(), kind: "text".to_string(), value: "0201402734733652886".to_string(), options: vec![] },
        Field { name: "税种".to_string(), kind: "select".to_string(), value: "增值税".to_string(), options: vec!["增值税".to_string(), "企业所得税".to_string(), "个人所得税".to_string()] },
        Field { name: "税期".to_string(), kind: "text".to_string(), value: "202607".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "35000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217004304712601760".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B059".to_string(),
            business_code: "30019".to_string(),
            business_name: "定期自动转存".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "设置定期存款到期自动转存。".to_string(),
            reference: vec![("depositAccount".to_string(), "DT2026010001".to_string()), ("accountName".to_string(), "赵敏".to_string()), ("principal".to_string(), "100000".to_string()), ("term".to_string(), "一年".to_string()), ("autoRenew".to_string(), "是".to_string()), ("checkAccount".to_string(), "6228481262282360333".to_string()), ("bookAccount".to_string(), "6228481089985803057".to_string())],
            fields: vec![
        Field { name: "定期账号".to_string(), kind: "text".to_string(), value: "DT2026010001".to_string(), options: vec![] },
        Field { name: "是否自动转存".to_string(), kind: "select".to_string(), value: "是".to_string(), options: vec!["是".to_string(), "否".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228481262282360333".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6228481089985803057".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B060".to_string(),
            business_code: "30020".to_string(),
            business_name: "跨行代收".to_string(),
            category: "转账汇款业务".to_string(),
            difficulty: "高级".to_string(),
            description: "办理跨行代收业务。".to_string(),
            reference: vec![("fromAccount".to_string(), "5346443093208616".to_string()), ("toAccount".to_string(), "0329257717900150".to_string()), ("toBank".to_string(), "中国农业银行".to_string()), ("amount".to_string(), "8000".to_string()), ("purpose".to_string(), "房租".to_string())],
            fields: vec![
        Field { name: "扣款账号".to_string(), kind: "text".to_string(), value: "5346443093208616".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "0329257717900150".to_string(), options: vec![] },
        Field { name: "收款银行".to_string(), kind: "text".to_string(), value: "中国农业银行".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "8000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B061".to_string(),
            business_code: "40001".to_string(),
            business_name: "手机号修改".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户修改预留手机号码。".to_string(),
            reference: vec![("accountNumber".to_string(), "9701681388091736".to_string()), ("customerName".to_string(), "张伟".to_string()), ("oldPhone".to_string(), "13800138000".to_string()), ("newPhone".to_string(), "13900139000".to_string()), ("checkAccount".to_string(), "6228481121984973803".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "9701681388091736".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "张伟".to_string(), options: vec![] },
        Field { name: "新手机号".to_string(), kind: "text".to_string(), value: "13900139000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228481121984973803".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B062".to_string(),
            business_code: "40002".to_string(),
            business_name: "地址修改".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户修改联系地址。".to_string(),
            reference: vec![("accountNumber".to_string(), "8415485745907127".to_string()), ("customerName".to_string(), "李娜".to_string()), ("oldAddress".to_string(), "北京市朝阳区建国路88号".to_string()), ("newAddress".to_string(), "北京市海淀区中关村大街1号".to_string()), ("checkAccount".to_string(), "6222023590877938990".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "8415485745907127".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "李娜".to_string(), options: vec![] },
        Field { name: "新地址".to_string(), kind: "text".to_string(), value: "北京市海淀区中关村大街1号".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222023590877938990".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B063".to_string(),
            business_code: "40003".to_string(),
            business_name: "证件更新".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户更新身份证件信息。".to_string(),
            reference: vec![("accountNumber".to_string(), "2083481755377953".to_string()), ("customerName".to_string(), "王强".to_string()), ("oldIdNumber".to_string(), "110101199003071234".to_string()), ("newIdNumber".to_string(), "894308200968557835".to_string()), ("expiryDate".to_string(), "20360801".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "2083481755377953".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "王强".to_string(), options: vec![] },
        Field { name: "新身份证号".to_string(), kind: "text".to_string(), value: "894308200968557835".to_string(), options: vec![] },
        Field { name: "有效期".to_string(), kind: "text".to_string(), value: "20360801".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B064".to_string(),
            business_code: "40004".to_string(),
            business_name: "客户等级维护".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "高级".to_string(),
            description: "调整客户星级等级。".to_string(),
            reference: vec![("customerName".to_string(), "赵敏".to_string()), ("currentLevel".to_string(), "四星级".to_string()), ("newLevel".to_string(), "五星级".to_string()), ("reason".to_string(), "资产达标".to_string()), ("checkAccount".to_string(), "6212263391044282697".to_string()), ("bookAccount".to_string(), "6216610649206198261".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "赵敏".to_string(), options: vec![] },
        Field { name: "新等级".to_string(), kind: "select".to_string(), value: "五星级".to_string(), options: vec!["一星级".to_string(), "二星级".to_string(), "三星级".to_string(), "四星级".to_string(), "五星级".to_string(), "六星级".to_string(), "七星级".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212263391044282697".to_string(), options: vec![] },
        Field { name: "记账账号".to_string(), kind: "text".to_string(), value: "6216610649206198261".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B065".to_string(),
            business_code: "40005".to_string(),
            business_name: "开卡".to_string(),
            category: "卡业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户申请开立储蓄卡。".to_string(),
            reference: vec![("customerName".to_string(), "刘洋".to_string()), ("idNumber".to_string(), "868965198117547739".to_string()), ("cardType".to_string(), "借记卡".to_string()), ("accountType".to_string(), "一类户".to_string()), ("checkAccount".to_string(), "6216615187067482032".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "刘洋".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "868965198117547739".to_string(), options: vec![] },
        Field { name: "卡类型".to_string(), kind: "select".to_string(), value: "借记卡".to_string(), options: vec!["借记卡".to_string(), "信用卡".to_string()] },
        Field { name: "账户类型".to_string(), kind: "select".to_string(), value: "一类户".to_string(), options: vec!["一类户".to_string(), "二类户".to_string(), "三类户".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216615187067482032".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B066".to_string(),
            business_code: "40006".to_string(),
            business_name: "挂失".to_string(),
            category: "卡业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理银行卡挂失。".to_string(),
            reference: vec![("cardNumber".to_string(), "2806728677216336".to_string()), ("customerName".to_string(), "陈晨".to_string()), ("lostDate".to_string(), "20260801".to_string()), ("lostType".to_string(), "口头挂失".to_string()), ("checkAccount".to_string(), "6217009814490358198".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "2806728677216336".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "陈晨".to_string(), options: vec![] },
        Field { name: "挂失类型".to_string(), kind: "select".to_string(), value: "口头挂失".to_string(), options: vec!["口头挂失".to_string(), "正式挂失".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217009814490358198".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B067".to_string(),
            business_code: "40007".to_string(),
            business_name: "解挂".to_string(),
            category: "卡业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理解除挂失。".to_string(),
            reference: vec![("cardNumber".to_string(), "3022617190266946".to_string()), ("customerName".to_string(), "陈晨".to_string()), ("reportDate".to_string(), "20260801".to_string()), ("status".to_string(), "已挂失".to_string()), ("checkAccount".to_string(), "6225754187782490841".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "3022617190266946".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "陈晨".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225754187782490841".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B068".to_string(),
            business_code: "40008".to_string(),
            business_name: "补卡".to_string(),
            category: "卡业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户申请补办新卡。".to_string(),
            reference: vec![("oldCardNumber".to_string(), "2010252418823268".to_string()), ("customerName".to_string(), "陈晨".to_string()), ("idNumber".to_string(), "939887200162474096".to_string()), ("reason".to_string(), "卡片损坏".to_string())],
            fields: vec![
        Field { name: "原卡号".to_string(), kind: "text".to_string(), value: "2010252418823268".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "陈晨".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "939887200162474096".to_string(), options: vec![] },
        Field { name: "补卡原因".to_string(), kind: "select".to_string(), value: "卡片损坏".to_string(), options: vec!["卡片损坏".to_string(), "卡片丢失".to_string(), "磁条失效".to_string()] }
            ],
        },
        Question {
            id: "B069".to_string(),
            business_code: "40009".to_string(),
            business_name: "销卡".to_string(),
            category: "卡业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请注销银行卡。".to_string(),
            reference: vec![("cardNumber".to_string(), "0537145768090261".to_string()), ("customerName".to_string(), "周杰".to_string()), ("balance".to_string(), "0.00".to_string()), ("reason".to_string(), "不再使用".to_string()), ("checkAccount".to_string(), "6228489082663111705".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "0537145768090261".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "周杰".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228489082663111705".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B070".to_string(),
            business_code: "40010".to_string(),
            business_name: "密码重置".to_string(),
            category: "特殊业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请重置账户密码。".to_string(),
            reference: vec![("accountNumber".to_string(), "0612717259625924".to_string()), ("customerName".to_string(), "马超".to_string()), ("idNumber".to_string(), "759587192085078353".to_string()), ("resetType".to_string(), "交易密码".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0612717259625924".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "马超".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "759587192085078353".to_string(), options: vec![] },
        Field { name: "密码类型".to_string(), kind: "select".to_string(), value: "交易密码".to_string(), options: vec!["交易密码".to_string(), "查询密码".to_string(), "登录密码".to_string()] }
            ],
        },
        Question {
            id: "B071".to_string(),
            business_code: "40011".to_string(),
            business_name: "账户冻结".to_string(),
            category: "特殊业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书冻结账户。".to_string(),
            reference: vec![("accountNumber".to_string(), "5228195902384539".to_string()), ("customerName".to_string(), "林峰".to_string()), ("freezeAmount".to_string(), "51697060".to_string()), ("reason".to_string(), "司法冻结".to_string()), ("courtOrder".to_string(), "JD20260801001".to_string()), ("checkAccount".to_string(), "6212268572316514330".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "5228195902384539".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "林峰".to_string(), options: vec![] },
        Field { name: "冻结金额".to_string(), kind: "text".to_string(), value: "51697060".to_string(), options: vec![] },
        Field { name: "冻结原因".to_string(), kind: "select".to_string(), value: "司法冻结".to_string(), options: vec!["司法冻结".to_string(), "行政冻结".to_string(), "银行冻结".to_string()] },
        Field { name: "冻结文号".to_string(), kind: "text".to_string(), value: "JD20260801001".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212268572316514330".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B072".to_string(),
            business_code: "40012".to_string(),
            business_name: "账户解冻".to_string(),
            category: "特殊业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书解除账户冻结。".to_string(),
            reference: vec![("accountNumber".to_string(), "9317939775890190".to_string()), ("customerName".to_string(), "林峰".to_string()), ("unfreezeDate".to_string(), "20260801".to_string()), ("courtOrder".to_string(), "JD20260801002".to_string()), ("checkAccount".to_string(), "6212262547288204074".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "9317939775890190".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "林峰".to_string(), options: vec![] },
        Field { name: "解冻文号".to_string(), kind: "text".to_string(), value: "JD20260801002".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212262547288204074".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B073".to_string(),
            business_code: "40013".to_string(),
            business_name: "凭证补打".to_string(),
            category: "特殊业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户申请补打交易凭证。".to_string(),
            reference: vec![("accountNumber".to_string(), "3505502944498430".to_string()), ("transactionId".to_string(), "TXN20260801005".to_string()), ("transactionDate".to_string(), "20260801".to_string()), ("amount".to_string(), "3000".to_string()), ("checkAccount".to_string(), "6216610891888139623".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "3505502944498430".to_string(), options: vec![] },
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "TXN20260801005".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216610891888139623".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B074".to_string(),
            business_code: "40014".to_string(),
            business_name: "限额调整".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请调整转账限额。".to_string(),
            reference: vec![("accountNumber".to_string(), "4860685376634001".to_string()), ("customerName".to_string(), "黄磊".to_string()), ("currentDailyLimit".to_string(), "50000".to_string()), ("newDailyLimit".to_string(), "100000".to_string()), ("newSingleLimit".to_string(), "50000".to_string()), ("checkAccount".to_string(), "6217005830704520781".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "4860685376634001".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "黄磊".to_string(), options: vec![] },
        Field { name: "新日限额".to_string(), kind: "text".to_string(), value: "100000".to_string(), options: vec![] },
        Field { name: "新单笔限额".to_string(), kind: "text".to_string(), value: "50000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217005830704520781".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B075".to_string(),
            business_code: "40015".to_string(),
            business_name: "电子银行签约".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户签约网上银行和手机银行。".to_string(),
            reference: vec![("accountNumber".to_string(), "0730038771836239".to_string()), ("customerName".to_string(), "孙丽".to_string()), ("services".to_string(), "网上银行,手机银行".to_string()), ("securityTool".to_string(), "U盾".to_string()), ("checkAccount".to_string(), "6222026493069407907".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0730038771836239".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "孙丽".to_string(), options: vec![] },
        Field { name: "签约服务".to_string(), kind: "select".to_string(), value: "网上银行".to_string(), options: vec!["网上银行".to_string(), "手机银行".to_string(), "电话银行".to_string()] },
        Field { name: "安全工具".to_string(), kind: "select".to_string(), value: "U盾".to_string(), options: vec!["U盾".to_string(), "短信验证".to_string(), "密码器".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222026493069407907".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B076".to_string(),
            business_code: "40016".to_string(),
            business_name: "电子银行解约".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户解除电子银行签约。".to_string(),
            reference: vec![("accountNumber".to_string(), "0955501398308945".to_string()), ("customerName".to_string(), "孙丽".to_string()), ("services".to_string(), "网上银行".to_string()), ("reason".to_string(), "不再使用".to_string()), ("checkAccount".to_string(), "6226215113044603444".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "0955501398308945".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "孙丽".to_string(), options: vec![] },
        Field { name: "解约服务".to_string(), kind: "select".to_string(), value: "网上银行".to_string(), options: vec!["网上银行".to_string(), "手机银行".to_string(), "电话银行".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6226215113044603444".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B077".to_string(),
            business_code: "40017".to_string(),
            business_name: "账户升降级".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请账户类型变更。".to_string(),
            reference: vec![("accountNumber".to_string(), "2841170212270285".to_string()), ("customerName".to_string(), "郑浩".to_string()), ("currentType".to_string(), "二类户".to_string()), ("newType".to_string(), "一类户".to_string()), ("reason".to_string(), "需要更多功能".to_string()), ("checkAccount".to_string(), "6228485738613914605".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "2841170212270285".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "郑浩".to_string(), options: vec![] },
        Field { name: "变更类型".to_string(), kind: "select".to_string(), value: "二类户升一类户".to_string(), options: vec!["一类户降二类户".to_string(), "二类户升一类户".to_string(), "三类户升二类户".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228485738613914605".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B078".to_string(),
            business_code: "40018".to_string(),
            business_name: "继承过户".to_string(),
            category: "特殊业务".to_string(),
            difficulty: "高级".to_string(),
            description: "办理已故客户存款继承。".to_string(),
            reference: vec![("deceasedAccount".to_string(), "4145918128946480".to_string()), ("deceasedName".to_string(), "吴磊".to_string()), ("heirName".to_string(), "吴明".to_string()), ("heirIdNumber".to_string(), "872360190705476831".to_string()), ("amount".to_string(), "82992155".to_string()), ("deathCertificate".to_string(), "DC20260801001".to_string())],
            fields: vec![
        Field { name: "被继承人账号".to_string(), kind: "text".to_string(), value: "4145918128946480".to_string(), options: vec![] },
        Field { name: "继承人姓名".to_string(), kind: "text".to_string(), value: "吴明".to_string(), options: vec![] },
        Field { name: "继承人身份证".to_string(), kind: "text".to_string(), value: "872360190705476831".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "82992155".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B079".to_string(),
            business_code: "40019".to_string(),
            business_name: "反洗钱可疑交易报告".to_string(),
            category: "特殊业务".to_string(),
            difficulty: "高级".to_string(),
            description: "发现可疑交易需报告。".to_string(),
            reference: vec![("accountNumber".to_string(), "5022926358623785".to_string()), ("customerName".to_string(), "马超".to_string()), ("transactionAmount".to_string(), "73186115".to_string()), ("transactionCount".to_string(), "5".to_string()), ("suspiciousType".to_string(), "频繁大额转账".to_string()), ("checkAccount".to_string(), "6225752631220528045".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "5022926358623785".to_string(), options: vec![] },
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "马超".to_string(), options: vec![] },
        Field { name: "交易金额".to_string(), kind: "text".to_string(), value: "73186115".to_string(), options: vec![] },
        Field { name: "可疑类型".to_string(), kind: "select".to_string(), value: "频繁大额转账".to_string(), options: vec!["频繁大额转账".to_string(), "拆分交易".to_string(), "异常时间交易".to_string(), "与身份不符交易".to_string()] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225752631220528045".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B080".to_string(),
            business_code: "40020".to_string(),
            business_name: "客户信息新建".to_string(),
            category: "客户维护业务".to_string(),
            difficulty: "中级".to_string(),
            description: "为新客户建立基本信息档案。".to_string(),
            reference: vec![("customerName".to_string(), "张三".to_string()), ("idType".to_string(), "居民身份证".to_string()), ("idNumber".to_string(), "454281200946490696".to_string()), ("phone".to_string(), "13600136000".to_string()), ("address".to_string(), "北京市东城区长安街1号".to_string()), ("checkAccount".to_string(), "6217000182152495032".to_string())],
            fields: vec![
        Field { name: "客户姓名".to_string(), kind: "text".to_string(), value: "张三".to_string(), options: vec![] },
        Field { name: "证件类型".to_string(), kind: "select".to_string(), value: "居民身份证".to_string(), options: vec!["居民身份证".to_string(), "护照".to_string(), "军官证".to_string()] },
        Field { name: "证件号码".to_string(), kind: "text".to_string(), value: "454281200946490696".to_string(), options: vec![] },
        Field { name: "手机号".to_string(), kind: "text".to_string(), value: "13600136000".to_string(), options: vec![] },
        Field { name: "地址".to_string(), kind: "text".to_string(), value: "北京市东城区长安街1号".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217000182152495032".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B081".to_string(),
            business_code: "50001".to_string(),
            business_name: "个人转账凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理个人转账后生成转账凭证，柜员核对并录入凭证要素。".to_string(),
            reference: vec![("cardNumber".to_string(), "6228482598931981527".to_string()), ("voucherNo".to_string(), "2026082148353790".to_string()), ("amount".to_string(), "3500".to_string())],
            fields: vec![
        Field { name: "转出卡号".to_string(), kind: "text".to_string(), value: "6228482598931981527".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026082148353790".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "3500".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B082".to_string(),
            business_code: "50002".to_string(),
            business_name: "现金存款凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理现金存款后生成存款凭证，录入账号与凭证信息。".to_string(),
            reference: vec![("accountNumber".to_string(), "6228482644187194199".to_string()), ("voucherNo".to_string(), "2026010338051044".to_string()), ("amount".to_string(), "5000".to_string())],
            fields: vec![
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6228482644187194199".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026010338051044".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "5000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B083".to_string(),
            business_code: "50003".to_string(),
            business_name: "现金取款凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理现金取款后生成取款凭证，录入卡号与凭证信息。".to_string(),
            reference: vec![("cardNumber".to_string(), "6226213356623604547".to_string()), ("voucherNo".to_string(), "2026091985518515".to_string()), ("amount".to_string(), "2000".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "6226213356623604547".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026091985518515".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "2000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B084".to_string(),
            business_code: "50004".to_string(),
            business_name: "转账汇款回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户转账完成后打印汇款回单，柜员核对回单要素。".to_string(),
            reference: vec![("transactionId".to_string(), "2026011128084662".to_string()), ("payeeAccount".to_string(), "6217000744803155412".to_string()), ("amount".to_string(), "12000".to_string()), ("fee".to_string(), "12".to_string())],
            fields: vec![
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "2026011128084662".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6217000744803155412".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "12000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B085".to_string(),
            business_code: "50005".to_string(),
            business_name: "跨行汇款回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理跨行汇款后打印回单，录入流水与收款信息。".to_string(),
            reference: vec![("transactionId".to_string(), "2026070491385659".to_string()), ("toAccount".to_string(), "6225759269989162137".to_string()), ("amount".to_string(), "25000".to_string())],
            fields: vec![
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "2026070491385659".to_string(), options: vec![] },
        Field { name: "转入账号".to_string(), kind: "text".to_string(), value: "6225759269989162137".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "25000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B086".to_string(),
            business_code: "50006".to_string(),
            business_name: "个人定期存单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理定期存款开户，柜员打印定期存单并核对要素。".to_string(),
            reference: vec![("depositAccount".to_string(), "6395773700409280".to_string()), ("accountNumber".to_string(), "6212269880490019367".to_string()), ("amount".to_string(), "79739846".to_string()), ("term".to_string(), "一年".to_string())],
            fields: vec![
        Field { name: "存单账号".to_string(), kind: "text".to_string(), value: "6395773700409280".to_string(), options: vec![] },
        Field { name: "存款账号".to_string(), kind: "text".to_string(), value: "6212269880490019367".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "79739846".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B087".to_string(),
            business_code: "50007".to_string(),
            business_name: "大额存单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户购买大额存单，柜员录入存单账号与金额。".to_string(),
            reference: vec![("depositAccount".to_string(), "3158896704676650".to_string()), ("amount".to_string(), "66320786".to_string()), ("term".to_string(), "三年".to_string()), ("rate".to_string(), "2.15%".to_string()), ("checkAccount".to_string(), "6217001603584958171".to_string())],
            fields: vec![
        Field { name: "存单账号".to_string(), kind: "text".to_string(), value: "3158896704676650".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "66320786".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6217001603584958171".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B088".to_string(),
            business_code: "50008".to_string(),
            business_name: "银行承兑汇票".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业持银行承兑汇票到柜面，柜员录入汇票要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026071773866726".to_string()), ("acceptorAccount".to_string(), "6222023760655819908".to_string()), ("amount".to_string(), "81268782".to_string()), ("expiryDate".to_string(), "20270201".to_string())],
            fields: vec![
        Field { name: "汇票号码".to_string(), kind: "text".to_string(), value: "2026071773866726".to_string(), options: vec![] },
        Field { name: "承兑人账号".to_string(), kind: "text".to_string(), value: "6222023760655819908".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "81268782".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B089".to_string(),
            business_code: "50009".to_string(),
            business_name: "商业承兑汇票".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业持商业承兑汇票到柜面，录入汇票号码与收款信息。".to_string(),
            reference: vec![("billNumber".to_string(), "2026032701958244".to_string()), ("payeeAccount".to_string(), "6216610232954832025".to_string()), ("amount".to_string(), "4219444".to_string())],
            fields: vec![
        Field { name: "汇票号码".to_string(), kind: "text".to_string(), value: "2026032701958244".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6216610232954832025".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "4219444".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B090".to_string(),
            business_code: "50010".to_string(),
            business_name: "转账支票".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户持转账支票办理业务，柜员录入支票要素。".to_string(),
            reference: vec![("checkNumber".to_string(), "2026091693790211".to_string()), ("payerAccount".to_string(), "6222022191417459398".to_string()), ("amount".to_string(), "80000".to_string())],
            fields: vec![
        Field { name: "支票号码".to_string(), kind: "text".to_string(), value: "2026091693790211".to_string(), options: vec![] },
        Field { name: "付款账号".to_string(), kind: "text".to_string(), value: "6222022191417459398".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "80000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B091".to_string(),
            business_code: "50011".to_string(),
            business_name: "现金支票".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户持现金支票取现，柜员录入支票号码与收款账号。".to_string(),
            reference: vec![("checkNumber".to_string(), "2026112111575163".to_string()), ("payeeAccount".to_string(), "6226219816413261802".to_string()), ("amount".to_string(), "50000".to_string())],
            fields: vec![
        Field { name: "支票号码".to_string(), kind: "text".to_string(), value: "2026112111575163".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6226219816413261802".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "50000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B092".to_string(),
            business_code: "50012".to_string(),
            business_name: "银行本票".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户持银行本票办理兑付，柜员录入本票要素。".to_string(),
            reference: vec![("draftNumber".to_string(), "2026062028580409".to_string()), ("payeeAccount".to_string(), "6217008150549723855".to_string()), ("amount".to_string(), "31094491".to_string())],
            fields: vec![
        Field { name: "本票号码".to_string(), kind: "text".to_string(), value: "2026062028580409".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6217008150549723855".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "31094491".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B093".to_string(),
            business_code: "50013".to_string(),
            business_name: "信用卡账单回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户信用卡还款后打印回单，柜员核对还款要素。".to_string(),
            reference: vec![("cardNumber".to_string(), "6216616274869256597".to_string()), ("billMonth".to_string(), "202607".to_string()), ("totalAmount".to_string(), "12580".to_string()), ("transactionId".to_string(), "2026102778300160".to_string())],
            fields: vec![
        Field { name: "信用卡号".to_string(), kind: "text".to_string(), value: "6216616274869256597".to_string(), options: vec![] },
        Field { name: "账单月份".to_string(), kind: "text".to_string(), value: "202607".to_string(), options: vec![] },
        Field { name: "账单金额".to_string(), kind: "text".to_string(), value: "12580".to_string(), options: vec![] },
        Field { name: "还款流水号".to_string(), kind: "text".to_string(), value: "2026102778300160".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B094".to_string(),
            business_code: "50014".to_string(),
            business_name: "借记卡开卡凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户新开借记卡，柜员录入新卡号与客户证件信息。".to_string(),
            reference: vec![("cardNumber".to_string(), "6228485469522748666".to_string()), ("idNumber".to_string(), "926917199717593644".to_string())],
            fields: vec![
        Field { name: "新卡号".to_string(), kind: "text".to_string(), value: "6228485469522748666".to_string(), options: vec![] },
        Field { name: "身份证号".to_string(), kind: "text".to_string(), value: "926917199717593644".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B095".to_string(),
            business_code: "50015".to_string(),
            business_name: "银行卡挂失凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "中级".to_string(),
            description: "客户办理银行卡挂失，柜员录入卡号与挂失凭证号。".to_string(),
            reference: vec![("cardNumber".to_string(), "6217006910819684273".to_string()), ("voucherNo".to_string(), "2026111400958073".to_string())],
            fields: vec![
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "6217006910819684273".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026111400958073".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B096".to_string(),
            business_code: "50016".to_string(),
            business_name: "电子回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请打印电子回单，柜员录入回单编号与流水号。".to_string(),
            reference: vec![("receiptNumber".to_string(), "2026042204990830".to_string()), ("transactionId".to_string(), "2026081149016746".to_string()), ("amount".to_string(), "6800".to_string())],
            fields: vec![
        Field { name: "回单编号".to_string(), kind: "text".to_string(), value: "2026042204990830".to_string(), options: vec![] },
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "2026081149016746".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "6800".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B097".to_string(),
            business_code: "50017".to_string(),
            business_name: "批量转账凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理批量转账生成凭证，柜员录入批次与金额信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026072058085697".to_string()), ("fromAccount".to_string(), "6225754931675919030".to_string()), ("totalCount".to_string(), "50".to_string()), ("totalAmount".to_string(), "11849450".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026072058085697".to_string(), options: vec![] },
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "6225754931675919030".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "50".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "11849450".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B098".to_string(),
            business_code: "50018".to_string(),
            business_name: "工资代发回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业工资代发完成后打印回单，柜员核对发放信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026110383041498".to_string()), ("companyAccount".to_string(), "6225756498828902816".to_string()), ("totalCount".to_string(), "35".to_string()), ("totalAmount".to_string(), "22017071".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026110383041498".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6225756498828902816".to_string(), options: vec![] },
        Field { name: "发放人数".to_string(), kind: "text".to_string(), value: "35".to_string(), options: vec![] },
        Field { name: "发放总额".to_string(), kind: "text".to_string(), value: "22017071".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B099".to_string(),
            business_code: "50019".to_string(),
            business_name: "外汇汇款回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理跨境汇款后打印回单，柜员录入汇款要素。".to_string(),
            reference: vec![("transactionId".to_string(), "2026050395720155".to_string()), ("swiftCode".to_string(), "BOFAUS3N".to_string()), ("usdAmount".to_string(), "10000".to_string()), ("checkAccount".to_string(), "6212261270097170722".to_string())],
            fields: vec![
        Field { name: "汇款流水号".to_string(), kind: "text".to_string(), value: "2026050395720155".to_string(), options: vec![] },
        Field { name: "SWIFT代码".to_string(), kind: "text".to_string(), value: "BOFAUS3N".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "10000".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212261270097170722".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B100".to_string(),
            business_code: "50020".to_string(),
            business_name: "贷款放款凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "个人贷款审批通过后放款，柜员录入放款凭证要素。".to_string(),
            reference: vec![("loanAccount".to_string(), "2811844597053755".to_string()), ("accountNumber".to_string(), "6226219554690757834".to_string()), ("amount".to_string(), "61465142".to_string()), ("term".to_string(), "36个月".to_string())],
            fields: vec![
        Field { name: "贷款账号".to_string(), kind: "text".to_string(), value: "2811844597053755".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6226219554690757834".to_string(), options: vec![] },
        Field { name: "贷款金额".to_string(), kind: "text".to_string(), value: "61465142".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B101".to_string(),
            business_code: "50021".to_string(),
            business_name: "贷款还款回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户提前还款后打印回单，柜员录入还款信息。".to_string(),
            reference: vec![("transactionId".to_string(), "2026090255150563".to_string()), ("loanAccount".to_string(), "9376174803341778".to_string()), ("repayAmount".to_string(), "1439141".to_string())],
            fields: vec![
        Field { name: "还款流水号".to_string(), kind: "text".to_string(), value: "2026090255150563".to_string(), options: vec![] },
        Field { name: "贷款账号".to_string(), kind: "text".to_string(), value: "9376174803341778".to_string(), options: vec![] },
        Field { name: "还款金额".to_string(), kind: "text".to_string(), value: "1439141".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B102".to_string(),
            business_code: "50022".to_string(),
            business_name: "社保缴费回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "个人缴纳社保后打印回单，柜员录入缴费信息。".to_string(),
            reference: vec![("transactionId".to_string(), "2026071655829217".to_string()), ("socialSecurityNo".to_string(), "143652199278059291".to_string()), ("amount".to_string(), "1500".to_string())],
            fields: vec![
        Field { name: "缴费流水号".to_string(), kind: "text".to_string(), value: "2026071655829217".to_string(), options: vec![] },
        Field { name: "社保号".to_string(), kind: "text".to_string(), value: "143652199278059291".to_string(), options: vec![] },
        Field { name: "缴费金额".to_string(), kind: "text".to_string(), value: "1500".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B103".to_string(),
            business_code: "50023".to_string(),
            business_name: "税款缴纳回单".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业缴纳税款后打印回单，柜员录入缴税信息。".to_string(),
            reference: vec![("transactionId".to_string(), "2026101713672044".to_string()), ("companyAccount".to_string(), "6216614927633704059".to_string()), ("taxPeriod".to_string(), "202607".to_string()), ("amount".to_string(), "35000".to_string())],
            fields: vec![
        Field { name: "缴税流水号".to_string(), kind: "text".to_string(), value: "2026101713672044".to_string(), options: vec![] },
        Field { name: "缴税账号".to_string(), kind: "text".to_string(), value: "6216614927633704059".to_string(), options: vec![] },
        Field { name: "税期".to_string(), kind: "text".to_string(), value: "202607".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "35000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B104".to_string(),
            business_code: "50024".to_string(),
            business_name: "凭证补打".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户申请补打交易凭证，柜员录入原凭证号与流水号。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026030820496264".to_string()), ("transactionId".to_string(), "2026030153375785".to_string()), ("amount".to_string(), "3000".to_string())],
            fields: vec![
        Field { name: "原凭证号".to_string(), kind: "text".to_string(), value: "2026030820496264".to_string(), options: vec![] },
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "2026030153375785".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "3000".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B105".to_string(),
            business_code: "50025".to_string(),
            business_name: "存单挂失凭证".to_string(),
            category: "凭证类业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户定期存单遗失办理挂失，柜员录入存单与凭证信息。".to_string(),
            reference: vec![("depositAccount".to_string(), "7671461846974020".to_string()), ("cardNumber".to_string(), "6226219366793854701".to_string()), ("voucherNo".to_string(), "2026050435227058".to_string())],
            fields: vec![
        Field { name: "存单账号".to_string(), kind: "text".to_string(), value: "7671461846974020".to_string(), options: vec![] },
        Field { name: "卡号".to_string(), kind: "text".to_string(), value: "6226219366793854701".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026050435227058".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B106".to_string(),
            business_code: "60001".to_string(),
            business_name: "大额协定存款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理协定存款，柜员录入企业账号与存款金额。".to_string(),
            reference: vec![("companyAccount".to_string(), "6212267607811628853".to_string()), ("amount".to_string(), "39771658".to_string()), ("checkAccount".to_string(), "6216618497728889823".to_string())],
            fields: vec![
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6212267607811628853".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "39771658".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216618497728889823".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B107".to_string(),
            business_code: "60002".to_string(),
            business_name: "大额协定存款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理协定存款，柜员录入企业账号与存款金额。".to_string(),
            reference: vec![("companyAccount".to_string(), "6212260516252176891".to_string()), ("amount".to_string(), "60590729".to_string()), ("checkAccount".to_string(), "6212268569106796911".to_string())],
            fields: vec![
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6212260516252176891".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "60590729".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212268569106796911".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B108".to_string(),
            business_code: "60003".to_string(),
            business_name: "单位通知存款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "单位办理七天通知存款，柜员录入账号与凭证要素。".to_string(),
            reference: vec![("accountNumber".to_string(), "6216613706889802697".to_string()), ("voucherNo".to_string(), "2026121726190700".to_string()), ("amount".to_string(), "57766".to_string())],
            fields: vec![
        Field { name: "单位账号".to_string(), kind: "text".to_string(), value: "6216613706889802697".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026121726190700".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "57766".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B109".to_string(),
            business_code: "60004".to_string(),
            business_name: "单位通知存款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "单位办理七天通知存款，柜员录入账号与凭证要素。".to_string(),
            reference: vec![("accountNumber".to_string(), "6226211935816284365".to_string()), ("voucherNo".to_string(), "2026061988100613".to_string()), ("amount".to_string(), "16214481".to_string())],
            fields: vec![
        Field { name: "单位账号".to_string(), kind: "text".to_string(), value: "6226211935816284365".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026061988100613".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "16214481".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B110".to_string(),
            business_code: "60005".to_string(),
            business_name: "大额存单转让".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户将大额存单转让给他人，柜员录入存单与受让信息。".to_string(),
            reference: vec![("depositAccount".to_string(), "0271826939784249".to_string()), ("assigneeAccount".to_string(), "6222027604932734454".to_string()), ("amount".to_string(), "32612711".to_string())],
            fields: vec![
        Field { name: "存单账号".to_string(), kind: "text".to_string(), value: "0271826939784249".to_string(), options: vec![] },
        Field { name: "受让账号".to_string(), kind: "text".to_string(), value: "6222027604932734454".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "32612711".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B111".to_string(),
            business_code: "60006".to_string(),
            business_name: "大额存单转让".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户将大额存单转让给他人，柜员录入存单与受让信息。".to_string(),
            reference: vec![("depositAccount".to_string(), "3949061980261099".to_string()), ("assigneeAccount".to_string(), "6217006201948503356".to_string()), ("amount".to_string(), "52936854".to_string())],
            fields: vec![
        Field { name: "存单账号".to_string(), kind: "text".to_string(), value: "3949061980261099".to_string(), options: vec![] },
        Field { name: "受让账号".to_string(), kind: "text".to_string(), value: "6217006201948503356".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "52936854".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B112".to_string(),
            business_code: "60007".to_string(),
            business_name: "银行承兑汇票贴现".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业持银承汇票办理贴现，柜员录入汇票要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026042527522163".to_string()), ("discounterAccount".to_string(), "6217009425207037809".to_string()), ("amount".to_string(), "10969470".to_string())],
            fields: vec![
        Field { name: "汇票号码".to_string(), kind: "text".to_string(), value: "2026042527522163".to_string(), options: vec![] },
        Field { name: "贴现账号".to_string(), kind: "text".to_string(), value: "6217009425207037809".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "10969470".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B113".to_string(),
            business_code: "60008".to_string(),
            business_name: "银行承兑汇票贴现".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业持银承汇票办理贴现，柜员录入汇票要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026090412053479".to_string()), ("discounterAccount".to_string(), "6212269213609522057".to_string()), ("amount".to_string(), "31641822".to_string())],
            fields: vec![
        Field { name: "汇票号码".to_string(), kind: "text".to_string(), value: "2026090412053479".to_string(), options: vec![] },
        Field { name: "贴现账号".to_string(), kind: "text".to_string(), value: "6212269213609522057".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "31641822".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B114".to_string(),
            business_code: "60009".to_string(),
            business_name: "商业承兑汇票贴现".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业持商承汇票办理贴现，柜员录入汇票要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026021611060160".to_string()), ("discounterAccount".to_string(), "6217008109475403833".to_string()), ("amount".to_string(), "95586617".to_string())],
            fields: vec![
        Field { name: "汇票号码".to_string(), kind: "text".to_string(), value: "2026021611060160".to_string(), options: vec![] },
        Field { name: "贴现账号".to_string(), kind: "text".to_string(), value: "6217008109475403833".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "95586617".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B115".to_string(),
            business_code: "60010".to_string(),
            business_name: "商业承兑汇票贴现".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业持商承汇票办理贴现，柜员录入汇票要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026062682350189".to_string()), ("discounterAccount".to_string(), "6212267527782339415".to_string()), ("amount".to_string(), "37009268".to_string())],
            fields: vec![
        Field { name: "汇票号码".to_string(), kind: "text".to_string(), value: "2026062682350189".to_string(), options: vec![] },
        Field { name: "贴现账号".to_string(), kind: "text".to_string(), value: "6212267527782339415".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "37009268".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B116".to_string(),
            business_code: "60011".to_string(),
            business_name: "票据转贴现".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行之间办理票据转贴现，柜员录入票据信息。".to_string(),
            reference: vec![("billNumber".to_string(), "2026121192066757".to_string()), ("fromAccount".to_string(), "6216613255745894035".to_string()), ("amount".to_string(), "33813926".to_string())],
            fields: vec![
        Field { name: "票据号码".to_string(), kind: "text".to_string(), value: "2026121192066757".to_string(), options: vec![] },
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "6216613255745894035".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "33813926".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B117".to_string(),
            business_code: "60012".to_string(),
            business_name: "票据转贴现".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行之间办理票据转贴现，柜员录入票据信息。".to_string(),
            reference: vec![("billNumber".to_string(), "2026052306180252".to_string()), ("fromAccount".to_string(), "6226216383462419859".to_string()), ("amount".to_string(), "51880199".to_string())],
            fields: vec![
        Field { name: "票据号码".to_string(), kind: "text".to_string(), value: "2026052306180252".to_string(), options: vec![] },
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "6226216383462419859".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "51880199".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B118".to_string(),
            business_code: "60013".to_string(),
            business_name: "票据质押".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业以票据质押融资，柜员录入质押要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026111534199031".to_string()), ("pledgeAccount".to_string(), "6216619983542391442".to_string()), ("amount".to_string(), "93980945".to_string())],
            fields: vec![
        Field { name: "票据号码".to_string(), kind: "text".to_string(), value: "2026111534199031".to_string(), options: vec![] },
        Field { name: "质押账号".to_string(), kind: "text".to_string(), value: "6216619983542391442".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "93980945".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B119".to_string(),
            business_code: "60014".to_string(),
            business_name: "票据质押".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业以票据质押融资，柜员录入质押要素。".to_string(),
            reference: vec![("billNumber".to_string(), "2026111078388398".to_string()), ("pledgeAccount".to_string(), "6228489794631028247".to_string()), ("amount".to_string(), "78661652".to_string())],
            fields: vec![
        Field { name: "票据号码".to_string(), kind: "text".to_string(), value: "2026111078388398".to_string(), options: vec![] },
        Field { name: "质押账号".to_string(), kind: "text".to_string(), value: "6228489794631028247".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "78661652".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B120".to_string(),
            business_code: "60015".to_string(),
            business_name: "出口信用证".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业出口收汇凭信用证结算，柜员录入信用证要素。".to_string(),
            reference: vec![("letterCreditNo".to_string(), "2026101459627551".to_string()), ("beneficiaryAccount".to_string(), "6212269221969365728".to_string()), ("amount".to_string(), "41656891".to_string())],
            fields: vec![
        Field { name: "信用证号".to_string(), kind: "text".to_string(), value: "2026101459627551".to_string(), options: vec![] },
        Field { name: "受益人账号".to_string(), kind: "text".to_string(), value: "6212269221969365728".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "41656891".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B121".to_string(),
            business_code: "60016".to_string(),
            business_name: "出口信用证".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业出口收汇凭信用证结算，柜员录入信用证要素。".to_string(),
            reference: vec![("letterCreditNo".to_string(), "2026102883483208".to_string()), ("beneficiaryAccount".to_string(), "6222029045750984946".to_string()), ("amount".to_string(), "3056520".to_string())],
            fields: vec![
        Field { name: "信用证号".to_string(), kind: "text".to_string(), value: "2026102883483208".to_string(), options: vec![] },
        Field { name: "受益人账号".to_string(), kind: "text".to_string(), value: "6222029045750984946".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "3056520".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B122".to_string(),
            business_code: "60017".to_string(),
            business_name: "进口信用证".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业进口开立信用证，柜员录入开证要素。".to_string(),
            reference: vec![("letterCreditNo".to_string(), "2026112451853320".to_string()), ("issuingAccount".to_string(), "6222026671483937506".to_string()), ("amount".to_string(), "93353002".to_string())],
            fields: vec![
        Field { name: "信用证号".to_string(), kind: "text".to_string(), value: "2026112451853320".to_string(), options: vec![] },
        Field { name: "开证账号".to_string(), kind: "text".to_string(), value: "6222026671483937506".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "93353002".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B123".to_string(),
            business_code: "60018".to_string(),
            business_name: "进口信用证".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业进口开立信用证，柜员录入开证要素。".to_string(),
            reference: vec![("letterCreditNo".to_string(), "2026032720779608".to_string()), ("issuingAccount".to_string(), "6222027905820314626".to_string()), ("amount".to_string(), "13880597".to_string())],
            fields: vec![
        Field { name: "信用证号".to_string(), kind: "text".to_string(), value: "2026032720779608".to_string(), options: vec![] },
        Field { name: "开证账号".to_string(), kind: "text".to_string(), value: "6222027905820314626".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "13880597".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B124".to_string(),
            business_code: "60019".to_string(),
            business_name: "跟单托收".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理出口跟单托收，柜员录入托收要素。".to_string(),
            reference: vec![("collectionNo".to_string(), "2026030130917196".to_string()), ("payeeAccount".to_string(), "6217003427162331280".to_string()), ("amount".to_string(), "96067466".to_string())],
            fields: vec![
        Field { name: "托收号".to_string(), kind: "text".to_string(), value: "2026030130917196".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6217003427162331280".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "96067466".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B125".to_string(),
            business_code: "60020".to_string(),
            business_name: "跟单托收".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理出口跟单托收，柜员录入托收要素。".to_string(),
            reference: vec![("collectionNo".to_string(), "2026070967712250".to_string()), ("payeeAccount".to_string(), "6226215581076125769".to_string()), ("amount".to_string(), "37072735".to_string())],
            fields: vec![
        Field { name: "托收号".to_string(), kind: "text".to_string(), value: "2026070967712250".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6226215581076125769".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "37072735".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B126".to_string(),
            business_code: "60021".to_string(),
            business_name: "光票托收".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理光票托收业务，柜员录入托收信息。".to_string(),
            reference: vec![("collectionNo".to_string(), "2026042594280136".to_string()), ("payeeAccount".to_string(), "6222028114918323727".to_string()), ("amount".to_string(), "67109279".to_string())],
            fields: vec![
        Field { name: "托收号".to_string(), kind: "text".to_string(), value: "2026042594280136".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6222028114918323727".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "67109279".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B127".to_string(),
            business_code: "60022".to_string(),
            business_name: "光票托收".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户办理光票托收业务，柜员录入托收信息。".to_string(),
            reference: vec![("collectionNo".to_string(), "2026090253781454".to_string()), ("payeeAccount".to_string(), "6226216107463854198".to_string()), ("amount".to_string(), "36870158".to_string())],
            fields: vec![
        Field { name: "托收号".to_string(), kind: "text".to_string(), value: "2026090253781454".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6226216107463854198".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "36870158".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B128".to_string(),
            business_code: "60023".to_string(),
            business_name: "银行保函".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业申请银行保函，柜员录入保函要素。".to_string(),
            reference: vec![("guaranteeNo".to_string(), "2026072650452191".to_string()), ("applicantAccount".to_string(), "6226212924479380925".to_string()), ("amount".to_string(), "3775189".to_string())],
            fields: vec![
        Field { name: "保函编号".to_string(), kind: "text".to_string(), value: "2026072650452191".to_string(), options: vec![] },
        Field { name: "申请人账号".to_string(), kind: "text".to_string(), value: "6226212924479380925".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "3775189".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B129".to_string(),
            business_code: "60024".to_string(),
            business_name: "银行保函".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业申请银行保函，柜员录入保函要素。".to_string(),
            reference: vec![("guaranteeNo".to_string(), "2026100966863298".to_string()), ("applicantAccount".to_string(), "6226216050170733182".to_string()), ("amount".to_string(), "72994573".to_string())],
            fields: vec![
        Field { name: "保函编号".to_string(), kind: "text".to_string(), value: "2026100966863298".to_string(), options: vec![] },
        Field { name: "申请人账号".to_string(), kind: "text".to_string(), value: "6226216050170733182".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "72994573".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B130".to_string(),
            business_code: "60025".to_string(),
            business_name: "履约保函".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业申请履约保函，柜员录入保函要素。".to_string(),
            reference: vec![("guaranteeNo".to_string(), "2026040330153435".to_string()), ("applicantAccount".to_string(), "6222028663967319440".to_string()), ("amount".to_string(), "20990885".to_string())],
            fields: vec![
        Field { name: "保函编号".to_string(), kind: "text".to_string(), value: "2026040330153435".to_string(), options: vec![] },
        Field { name: "申请人账号".to_string(), kind: "text".to_string(), value: "6222028663967319440".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "20990885".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B131".to_string(),
            business_code: "60026".to_string(),
            business_name: "履约保函".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业申请履约保函，柜员录入保函要素。".to_string(),
            reference: vec![("guaranteeNo".to_string(), "2026061203225660".to_string()), ("applicantAccount".to_string(), "6226212682720290737".to_string()), ("amount".to_string(), "23033515".to_string())],
            fields: vec![
        Field { name: "保函编号".to_string(), kind: "text".to_string(), value: "2026061203225660".to_string(), options: vec![] },
        Field { name: "申请人账号".to_string(), kind: "text".to_string(), value: "6226212682720290737".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "23033515".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B132".to_string(),
            business_code: "60027".to_string(),
            business_name: "结汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户将外汇结汇为人民币，柜员录入结汇要素。".to_string(),
            reference: vec![("settleNo".to_string(), "2026040324237698".to_string()), ("accountNumber".to_string(), "6216617264042606536".to_string()), ("usdAmount".to_string(), "47110557".to_string()), ("cnyAmount".to_string(), "18312426".to_string())],
            fields: vec![
        Field { name: "结汇流水号".to_string(), kind: "text".to_string(), value: "2026040324237698".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6216617264042606536".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "47110557".to_string(), options: vec![] },
        Field { name: "人民币金额".to_string(), kind: "text".to_string(), value: "18312426".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B133".to_string(),
            business_code: "60028".to_string(),
            business_name: "结汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户将外汇结汇为人民币，柜员录入结汇要素。".to_string(),
            reference: vec![("settleNo".to_string(), "2026091955122029".to_string()), ("accountNumber".to_string(), "6212260195916614660".to_string()), ("usdAmount".to_string(), "47065888".to_string()), ("cnyAmount".to_string(), "92426169".to_string())],
            fields: vec![
        Field { name: "结汇流水号".to_string(), kind: "text".to_string(), value: "2026091955122029".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6212260195916614660".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "47065888".to_string(), options: vec![] },
        Field { name: "人民币金额".to_string(), kind: "text".to_string(), value: "92426169".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B134".to_string(),
            business_code: "60029".to_string(),
            business_name: "售汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户购汇用于境外支付，柜员录入售汇要素。".to_string(),
            reference: vec![("sellNo".to_string(), "2026062068891986".to_string()), ("accountNumber".to_string(), "6225751332503858727".to_string()), ("usdAmount".to_string(), "27079596".to_string()), ("cnyAmount".to_string(), "82995657".to_string())],
            fields: vec![
        Field { name: "售汇流水号".to_string(), kind: "text".to_string(), value: "2026062068891986".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6225751332503858727".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "27079596".to_string(), options: vec![] },
        Field { name: "人民币金额".to_string(), kind: "text".to_string(), value: "82995657".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B135".to_string(),
            business_code: "60030".to_string(),
            business_name: "售汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户购汇用于境外支付，柜员录入售汇要素。".to_string(),
            reference: vec![("sellNo".to_string(), "2026052230015471".to_string()), ("accountNumber".to_string(), "6212267385768750562".to_string()), ("usdAmount".to_string(), "89230281".to_string()), ("cnyAmount".to_string(), "78163950".to_string())],
            fields: vec![
        Field { name: "售汇流水号".to_string(), kind: "text".to_string(), value: "2026052230015471".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6212267385768750562".to_string(), options: vec![] },
        Field { name: "美元金额".to_string(), kind: "text".to_string(), value: "89230281".to_string(), options: vec![] },
        Field { name: "人民币金额".to_string(), kind: "text".to_string(), value: "78163950".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B136".to_string(),
            business_code: "60031".to_string(),
            business_name: "出口收汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业出口货款到账办理入账，柜员录入收汇要素。".to_string(),
            reference: vec![("remitNo".to_string(), "2026071334819916".to_string()), ("receivingAccount".to_string(), "6225752083299306400".to_string()), ("amount".to_string(), "76449329".to_string())],
            fields: vec![
        Field { name: "收汇流水号".to_string(), kind: "text".to_string(), value: "2026071334819916".to_string(), options: vec![] },
        Field { name: "收汇账号".to_string(), kind: "text".to_string(), value: "6225752083299306400".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "76449329".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B137".to_string(),
            business_code: "60032".to_string(),
            business_name: "出口收汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业出口货款到账办理入账，柜员录入收汇要素。".to_string(),
            reference: vec![("remitNo".to_string(), "2026102305547263".to_string()), ("receivingAccount".to_string(), "6226216208974458295".to_string()), ("amount".to_string(), "41748729".to_string())],
            fields: vec![
        Field { name: "收汇流水号".to_string(), kind: "text".to_string(), value: "2026102305547263".to_string(), options: vec![] },
        Field { name: "收汇账号".to_string(), kind: "text".to_string(), value: "6226216208974458295".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "41748729".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B138".to_string(),
            business_code: "60033".to_string(),
            business_name: "进口付汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业进口对外付汇，柜员录入付汇要素。".to_string(),
            reference: vec![("remitNo".to_string(), "2026040294799723".to_string()), ("payingAccount".to_string(), "6216612848582502165".to_string()), ("amount".to_string(), "78573659".to_string())],
            fields: vec![
        Field { name: "付汇流水号".to_string(), kind: "text".to_string(), value: "2026040294799723".to_string(), options: vec![] },
        Field { name: "付汇账号".to_string(), kind: "text".to_string(), value: "6216612848582502165".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "78573659".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B139".to_string(),
            business_code: "60034".to_string(),
            business_name: "进口付汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业进口对外付汇，柜员录入付汇要素。".to_string(),
            reference: vec![("remitNo".to_string(), "2026051047513252".to_string()), ("payingAccount".to_string(), "6226213120600049351".to_string()), ("amount".to_string(), "34843791".to_string())],
            fields: vec![
        Field { name: "付汇流水号".to_string(), kind: "text".to_string(), value: "2026051047513252".to_string(), options: vec![] },
        Field { name: "付汇账号".to_string(), kind: "text".to_string(), value: "6226213120600049351".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "34843791".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B140".to_string(),
            business_code: "60035".to_string(),
            business_name: "跨境人民币结算".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理跨境人民币结算，柜员录入结算要素。".to_string(),
            reference: vec![("settleNo".to_string(), "2026070373191527".to_string()), ("settlementAccount".to_string(), "6212260613461187957".to_string()), ("amount".to_string(), "68392354".to_string())],
            fields: vec![
        Field { name: "结算流水号".to_string(), kind: "text".to_string(), value: "2026070373191527".to_string(), options: vec![] },
        Field { name: "结算账号".to_string(), kind: "text".to_string(), value: "6212260613461187957".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "68392354".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B141".to_string(),
            business_code: "60036".to_string(),
            business_name: "跨境人民币结算".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业办理跨境人民币结算，柜员录入结算要素。".to_string(),
            reference: vec![("settleNo".to_string(), "2026030542491552".to_string()), ("settlementAccount".to_string(), "6212264508032707828".to_string()), ("amount".to_string(), "75726461".to_string())],
            fields: vec![
        Field { name: "结算流水号".to_string(), kind: "text".to_string(), value: "2026030542491552".to_string(), options: vec![] },
        Field { name: "结算账号".to_string(), kind: "text".to_string(), value: "6212264508032707828".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "75726461".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B142".to_string(),
            business_code: "60037".to_string(),
            business_name: "远期结售汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业与银行签订远期结售汇合约，柜员录入合约要素。".to_string(),
            reference: vec![("swapNo".to_string(), "2026091729855714".to_string()), ("accountNumber".to_string(), "6212260379222858894".to_string()), ("amount".to_string(), "24271574".to_string())],
            fields: vec![
        Field { name: "远期编号".to_string(), kind: "text".to_string(), value: "2026091729855714".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6212260379222858894".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "24271574".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B143".to_string(),
            business_code: "60038".to_string(),
            business_name: "远期结售汇".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业与银行签订远期结售汇合约，柜员录入合约要素。".to_string(),
            reference: vec![("swapNo".to_string(), "2026042367084434".to_string()), ("accountNumber".to_string(), "6217008243199181662".to_string()), ("amount".to_string(), "49109781".to_string())],
            fields: vec![
        Field { name: "远期编号".to_string(), kind: "text".to_string(), value: "2026042367084434".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6217008243199181662".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "49109781".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B144".to_string(),
            business_code: "60039".to_string(),
            business_name: "外汇期权".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业买入外汇期权，柜员录入期权要素。".to_string(),
            reference: vec![("optionNo".to_string(), "2026102034933743".to_string()), ("accountNumber".to_string(), "6226217464945406462".to_string()), ("amount".to_string(), "44508349".to_string())],
            fields: vec![
        Field { name: "期权编号".to_string(), kind: "text".to_string(), value: "2026102034933743".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6226217464945406462".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "44508349".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B145".to_string(),
            business_code: "60040".to_string(),
            business_name: "外汇期权".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业买入外汇期权，柜员录入期权要素。".to_string(),
            reference: vec![("optionNo".to_string(), "2026082302766562".to_string()), ("accountNumber".to_string(), "6212260950351718677".to_string()), ("amount".to_string(), "31855548".to_string())],
            fields: vec![
        Field { name: "期权编号".to_string(), kind: "text".to_string(), value: "2026082302766562".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6212260950351718677".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "31855548".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B146".to_string(),
            business_code: "60041".to_string(),
            business_name: "批量代发工资".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业批量代发工资，柜员录入批次与金额信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026072851377916".to_string()), ("companyAccount".to_string(), "6228481168955247667".to_string()), ("totalCount".to_string(), "34".to_string()), ("totalAmount".to_string(), "4991790".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026072851377916".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6228481168955247667".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "34".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "4991790".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B147".to_string(),
            business_code: "60042".to_string(),
            business_name: "批量代发工资".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业批量代发工资，柜员录入批次与金额信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026061719225172".to_string()), ("companyAccount".to_string(), "6217005776740711647".to_string()), ("totalCount".to_string(), "50".to_string()), ("totalAmount".to_string(), "18029574".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026061719225172".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6217005776740711647".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "50".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "18029574".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B148".to_string(),
            business_code: "60043".to_string(),
            business_name: "批量代扣".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业委托银行批量代扣，柜员录入批次信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026122493944167".to_string()), ("companyAccount".to_string(), "6228486517187243727".to_string()), ("totalCount".to_string(), "11".to_string()), ("totalAmount".to_string(), "29541326".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026122493944167".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6228486517187243727".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "11".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "29541326".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B149".to_string(),
            business_code: "60044".to_string(),
            business_name: "批量代扣".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业委托银行批量代扣，柜员录入批次信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026011140054972".to_string()), ("companyAccount".to_string(), "6217002188939730318".to_string()), ("totalCount".to_string(), "12".to_string()), ("totalAmount".to_string(), "6396029".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026011140054972".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "6217002188939730318".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "12".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "6396029".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B150".to_string(),
            business_code: "60045".to_string(),
            business_name: "银企直连转账".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业通过银企直连发起大额转账，柜员核对划款要素。".to_string(),
            reference: vec![("transferNo".to_string(), "2026041617367772".to_string()), ("transferAccount".to_string(), "6216612225953441028".to_string()), ("amount".to_string(), "5590984".to_string())],
            fields: vec![
        Field { name: "划款流水号".to_string(), kind: "text".to_string(), value: "2026041617367772".to_string(), options: vec![] },
        Field { name: "划款账号".to_string(), kind: "text".to_string(), value: "6216612225953441028".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "5590984".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B151".to_string(),
            business_code: "60046".to_string(),
            business_name: "银企直连转账".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业通过银企直连发起大额转账，柜员核对划款要素。".to_string(),
            reference: vec![("transferNo".to_string(), "2026041405825969".to_string()), ("transferAccount".to_string(), "6222025097640770252".to_string()), ("amount".to_string(), "18508535".to_string())],
            fields: vec![
        Field { name: "划款流水号".to_string(), kind: "text".to_string(), value: "2026041405825969".to_string(), options: vec![] },
        Field { name: "划款账号".to_string(), kind: "text".to_string(), value: "6222025097640770252".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "18508535".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B152".to_string(),
            business_code: "60047".to_string(),
            business_name: "大额支付系统汇款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "通过大额支付系统办理汇款，柜员录入支付要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026010875409792".to_string()), ("payeeAccount".to_string(), "6216614903470382192".to_string()), ("amount".to_string(), "96943496".to_string())],
            fields: vec![
        Field { name: "支付流水号".to_string(), kind: "text".to_string(), value: "2026010875409792".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6216614903470382192".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "96943496".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B153".to_string(),
            business_code: "60048".to_string(),
            business_name: "大额支付系统汇款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "通过大额支付系统办理汇款，柜员录入支付要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026081514111608".to_string()), ("payeeAccount".to_string(), "6226215160460577768".to_string()), ("amount".to_string(), "93552095".to_string())],
            fields: vec![
        Field { name: "支付流水号".to_string(), kind: "text".to_string(), value: "2026081514111608".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6226215160460577768".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "93552095".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B154".to_string(),
            business_code: "60049".to_string(),
            business_name: "小额支付系统汇款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "通过小额支付系统办理汇款，柜员录入支付要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026072315784831".to_string()), ("payeeAccount".to_string(), "0200168673661367101".to_string()), ("amount".to_string(), "4102860".to_string())],
            fields: vec![
        Field { name: "支付流水号".to_string(), kind: "text".to_string(), value: "2026072315784831".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "0200168673661367101".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "4102860".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B155".to_string(),
            business_code: "60050".to_string(),
            business_name: "小额支付系统汇款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "通过小额支付系统办理汇款，柜员录入支付要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026111038851580".to_string()), ("payeeAccount".to_string(), "6216612984331697996".to_string()), ("amount".to_string(), "59558716".to_string())],
            fields: vec![
        Field { name: "支付流水号".to_string(), kind: "text".to_string(), value: "2026111038851580".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6216612984331697996".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "59558716".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B156".to_string(),
            business_code: "60051".to_string(),
            business_name: "同城票据交换".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业票据通过同城交换清算，柜员录入交换要素。".to_string(),
            reference: vec![("exchangeNo".to_string(), "2026121469265801".to_string()), ("payeeAccount".to_string(), "6228487985609215608".to_string()), ("amount".to_string(), "57688972".to_string())],
            fields: vec![
        Field { name: "交换流水号".to_string(), kind: "text".to_string(), value: "2026121469265801".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6228487985609215608".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "57688972".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B157".to_string(),
            business_code: "60052".to_string(),
            business_name: "同城票据交换".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业票据通过同城交换清算，柜员录入交换要素。".to_string(),
            reference: vec![("exchangeNo".to_string(), "2026111201002728".to_string()), ("payeeAccount".to_string(), "6212260119710813435".to_string()), ("amount".to_string(), "41747785".to_string())],
            fields: vec![
        Field { name: "交换流水号".to_string(), kind: "text".to_string(), value: "2026111201002728".to_string(), options: vec![] },
        Field { name: "收款账号".to_string(), kind: "text".to_string(), value: "6212260119710813435".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "41747785".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B158".to_string(),
            business_code: "60053".to_string(),
            business_name: "集中代收付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "单位委托银行集中代收付，柜员录入批次信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026102804122731".to_string()), ("accountNumber".to_string(), "6217003202142944936".to_string()), ("totalCount".to_string(), "64".to_string()), ("totalAmount".to_string(), "94626535".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026102804122731".to_string(), options: vec![] },
        Field { name: "单位账号".to_string(), kind: "text".to_string(), value: "6217003202142944936".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "64".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "94626535".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B159".to_string(),
            business_code: "60054".to_string(),
            business_name: "集中代收付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "单位委托银行集中代收付，柜员录入批次信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026071761040509".to_string()), ("accountNumber".to_string(), "6222023286288433768".to_string()), ("totalCount".to_string(), "54".to_string()), ("totalAmount".to_string(), "61673986".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026071761040509".to_string(), options: vec![] },
        Field { name: "单位账号".to_string(), kind: "text".to_string(), value: "6222023286288433768".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "54".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "61673986".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B160".to_string(),
            business_code: "60055".to_string(),
            business_name: "财政集中支付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "财政资金集中支付，柜员录入支付凭证要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026042452130907".to_string()), ("budgetAccount".to_string(), "6222025723927427726".to_string()), ("amount".to_string(), "89052137".to_string())],
            fields: vec![
        Field { name: "支付凭证号".to_string(), kind: "text".to_string(), value: "2026042452130907".to_string(), options: vec![] },
        Field { name: "预算单位账号".to_string(), kind: "text".to_string(), value: "6222025723927427726".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "89052137".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B161".to_string(),
            business_code: "60056".to_string(),
            business_name: "财政集中支付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "财政资金集中支付，柜员录入支付凭证要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026070536278568".to_string()), ("budgetAccount".to_string(), "6217001444340306144".to_string()), ("amount".to_string(), "48218019".to_string())],
            fields: vec![
        Field { name: "支付凭证号".to_string(), kind: "text".to_string(), value: "2026070536278568".to_string(), options: vec![] },
        Field { name: "预算单位账号".to_string(), kind: "text".to_string(), value: "6217001444340306144".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "48218019".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B162".to_string(),
            business_code: "60057".to_string(),
            business_name: "国库集中支付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "国库资金集中支付，柜员录入支付要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026121314474542".to_string()), ("budgetAccount".to_string(), "6226212890279192440".to_string()), ("amount".to_string(), "71870648".to_string())],
            fields: vec![
        Field { name: "支付凭证号".to_string(), kind: "text".to_string(), value: "2026121314474542".to_string(), options: vec![] },
        Field { name: "预算单位账号".to_string(), kind: "text".to_string(), value: "6226212890279192440".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "71870648".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B163".to_string(),
            business_code: "60058".to_string(),
            business_name: "国库集中支付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "国库资金集中支付，柜员录入支付要素。".to_string(),
            reference: vec![("paymentNo".to_string(), "2026011720771027".to_string()), ("budgetAccount".to_string(), "6222025930557249284".to_string()), ("amount".to_string(), "6890804".to_string())],
            fields: vec![
        Field { name: "支付凭证号".to_string(), kind: "text".to_string(), value: "2026011720771027".to_string(), options: vec![] },
        Field { name: "预算单位账号".to_string(), kind: "text".to_string(), value: "6222025930557249284".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "6890804".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B164".to_string(),
            business_code: "60059".to_string(),
            business_name: "现金管理池归集".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团资金通过现金管理池归集，柜员录入归集要素。".to_string(),
            reference: vec![("fundPoolNo".to_string(), "2026031629848237".to_string()), ("groupAccount".to_string(), "6226219138117160895".to_string()), ("subAccount".to_string(), "6222028126431366298".to_string()), ("amount".to_string(), "96886293".to_string())],
            fields: vec![
        Field { name: "归集流水号".to_string(), kind: "text".to_string(), value: "2026031629848237".to_string(), options: vec![] },
        Field { name: "集团账号".to_string(), kind: "text".to_string(), value: "6226219138117160895".to_string(), options: vec![] },
        Field { name: "下挂账号".to_string(), kind: "text".to_string(), value: "6222028126431366298".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "96886293".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B165".to_string(),
            business_code: "60060".to_string(),
            business_name: "现金管理池归集".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团资金通过现金管理池归集，柜员录入归集要素。".to_string(),
            reference: vec![("fundPoolNo".to_string(), "2026072802156908".to_string()), ("groupAccount".to_string(), "6212268593383706906".to_string()), ("subAccount".to_string(), "6216616045268508063".to_string()), ("amount".to_string(), "95091251".to_string())],
            fields: vec![
        Field { name: "归集流水号".to_string(), kind: "text".to_string(), value: "2026072802156908".to_string(), options: vec![] },
        Field { name: "集团账号".to_string(), kind: "text".to_string(), value: "6212268593383706906".to_string(), options: vec![] },
        Field { name: "下挂账号".to_string(), kind: "text".to_string(), value: "6216616045268508063".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "95091251".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B166".to_string(),
            business_code: "60061".to_string(),
            business_name: "集团资金归集".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团下属单位资金上划，柜员录入归集要素。".to_string(),
            reference: vec![("fundPoolNo".to_string(), "2026011930613903".to_string()), ("groupAccount".to_string(), "6217002059658261092".to_string()), ("amount".to_string(), "67025334".to_string())],
            fields: vec![
        Field { name: "归集流水号".to_string(), kind: "text".to_string(), value: "2026011930613903".to_string(), options: vec![] },
        Field { name: "集团账号".to_string(), kind: "text".to_string(), value: "6217002059658261092".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "67025334".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B167".to_string(),
            business_code: "60062".to_string(),
            business_name: "集团资金归集".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团下属单位资金上划，柜员录入归集要素。".to_string(),
            reference: vec![("fundPoolNo".to_string(), "2026091736512969".to_string()), ("groupAccount".to_string(), "6216615738122689175".to_string()), ("amount".to_string(), "8572703".to_string())],
            fields: vec![
        Field { name: "归集流水号".to_string(), kind: "text".to_string(), value: "2026091736512969".to_string(), options: vec![] },
        Field { name: "集团账号".to_string(), kind: "text".to_string(), value: "6216615738122689175".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "8572703".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B168".to_string(),
            business_code: "60063".to_string(),
            business_name: "法人透支".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业法人账户透支，柜员录入透支要素。".to_string(),
            reference: vec![("overdraftAccount".to_string(), "6212264429600181306".to_string()), ("amount".to_string(), "56985401".to_string()), ("overdraftLimit".to_string(), "50146612".to_string()), ("checkAccount".to_string(), "6216610972412922781".to_string())],
            fields: vec![
        Field { name: "透支账号".to_string(), kind: "text".to_string(), value: "6212264429600181306".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "56985401".to_string(), options: vec![] },
        Field { name: "透支额度".to_string(), kind: "text".to_string(), value: "50146612".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216610972412922781".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B169".to_string(),
            business_code: "60064".to_string(),
            business_name: "法人透支".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业法人账户透支，柜员录入透支要素。".to_string(),
            reference: vec![("overdraftAccount".to_string(), "6228489089428790277".to_string()), ("amount".to_string(), "69269360".to_string()), ("overdraftLimit".to_string(), "51827174".to_string()), ("checkAccount".to_string(), "6212267624044342376".to_string())],
            fields: vec![
        Field { name: "透支账号".to_string(), kind: "text".to_string(), value: "6228489089428790277".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "69269360".to_string(), options: vec![] },
        Field { name: "透支额度".to_string(), kind: "text".to_string(), value: "51827174".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6212267624044342376".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B170".to_string(),
            business_code: "60065".to_string(),
            business_name: "同业存放".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "他行资金存放本行，柜员录入同业要素。".to_string(),
            reference: vec![("interbankAccount".to_string(), "6216616051091509666".to_string()), ("amount".to_string(), "81607609".to_string()), ("checkAccount".to_string(), "6222029855465940532".to_string())],
            fields: vec![
        Field { name: "同业账号".to_string(), kind: "text".to_string(), value: "6216616051091509666".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "81607609".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222029855465940532".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B171".to_string(),
            business_code: "60066".to_string(),
            business_name: "同业存放".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "他行资金存放本行，柜员录入同业要素。".to_string(),
            reference: vec![("interbankAccount".to_string(), "6217001083049529919".to_string()), ("amount".to_string(), "91617515".to_string()), ("checkAccount".to_string(), "6225759722518144570".to_string())],
            fields: vec![
        Field { name: "同业账号".to_string(), kind: "text".to_string(), value: "6217001083049529919".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "91617515".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6225759722518144570".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B172".to_string(),
            business_code: "60067".to_string(),
            business_name: "存放同业".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "本行资金存放他行，柜员录入同业要素。".to_string(),
            reference: vec![("interbankAccount".to_string(), "6226211091489586650".to_string()), ("amount".to_string(), "12187829".to_string()), ("checkAccount".to_string(), "6216610849401994288".to_string())],
            fields: vec![
        Field { name: "存放账号".to_string(), kind: "text".to_string(), value: "6226211091489586650".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "12187829".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216610849401994288".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B173".to_string(),
            business_code: "60068".to_string(),
            business_name: "存放同业".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "本行资金存放他行，柜员录入同业要素。".to_string(),
            reference: vec![("interbankAccount".to_string(), "6217003712248509847".to_string()), ("amount".to_string(), "12807950".to_string()), ("checkAccount".to_string(), "6222029207422494759".to_string())],
            fields: vec![
        Field { name: "存放账号".to_string(), kind: "text".to_string(), value: "6217003712248509847".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "12807950".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6222029207422494759".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B174".to_string(),
            business_code: "60069".to_string(),
            business_name: "同业拆借".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间拆借资金，柜员录入拆借要素。".to_string(),
            reference: vec![("borrowingNo".to_string(), "2026050688479547".to_string()), ("interbankAccount".to_string(), "6212269222544349583".to_string()), ("amount".to_string(), "89670332".to_string())],
            fields: vec![
        Field { name: "拆借流水号".to_string(), kind: "text".to_string(), value: "2026050688479547".to_string(), options: vec![] },
        Field { name: "拆借账号".to_string(), kind: "text".to_string(), value: "6212269222544349583".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "89670332".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B175".to_string(),
            business_code: "60070".to_string(),
            business_name: "同业拆借".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间拆借资金，柜员录入拆借要素。".to_string(),
            reference: vec![("borrowingNo".to_string(), "2026122482352016".to_string()), ("interbankAccount".to_string(), "6225752674093942331".to_string()), ("amount".to_string(), "47188177".to_string())],
            fields: vec![
        Field { name: "拆借流水号".to_string(), kind: "text".to_string(), value: "2026122482352016".to_string(), options: vec![] },
        Field { name: "拆借账号".to_string(), kind: "text".to_string(), value: "6225752674093942331".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "47188177".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B176".to_string(),
            business_code: "60071".to_string(),
            business_name: "债券买入".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间市场买入债券，柜员录入债券要素。".to_string(),
            reference: vec![("bondNo".to_string(), "2026100413906652".to_string()), ("fundAccount".to_string(), "6216613936220824502".to_string()), ("amount".to_string(), "74845534".to_string())],
            fields: vec![
        Field { name: "债券托管号".to_string(), kind: "text".to_string(), value: "2026100413906652".to_string(), options: vec![] },
        Field { name: "资金账号".to_string(), kind: "text".to_string(), value: "6216613936220824502".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "74845534".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B177".to_string(),
            business_code: "60072".to_string(),
            business_name: "债券买入".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间市场买入债券，柜员录入债券要素。".to_string(),
            reference: vec![("bondNo".to_string(), "2026021670198430".to_string()), ("fundAccount".to_string(), "6216610777180391030".to_string()), ("amount".to_string(), "49978446".to_string())],
            fields: vec![
        Field { name: "债券托管号".to_string(), kind: "text".to_string(), value: "2026021670198430".to_string(), options: vec![] },
        Field { name: "资金账号".to_string(), kind: "text".to_string(), value: "6216610777180391030".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "49978446".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B178".to_string(),
            business_code: "60073".to_string(),
            business_name: "债券卖出".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间市场卖出债券，柜员录入债券要素。".to_string(),
            reference: vec![("bondNo".to_string(), "2026092386912783".to_string()), ("fundAccount".to_string(), "6216614559425745550".to_string()), ("amount".to_string(), "74498584".to_string())],
            fields: vec![
        Field { name: "债券托管号".to_string(), kind: "text".to_string(), value: "2026092386912783".to_string(), options: vec![] },
        Field { name: "资金账号".to_string(), kind: "text".to_string(), value: "6216614559425745550".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "74498584".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B179".to_string(),
            business_code: "60074".to_string(),
            business_name: "债券卖出".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间市场卖出债券，柜员录入债券要素。".to_string(),
            reference: vec![("bondNo".to_string(), "2026102168341912".to_string()), ("fundAccount".to_string(), "6226216636164772952".to_string()), ("amount".to_string(), "47639735".to_string())],
            fields: vec![
        Field { name: "债券托管号".to_string(), kind: "text".to_string(), value: "2026102168341912".to_string(), options: vec![] },
        Field { name: "资金账号".to_string(), kind: "text".to_string(), value: "6226216636164772952".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "47639735".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B180".to_string(),
            business_code: "60075".to_string(),
            business_name: "债券回购".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间债券质押式回购，柜员录入回购要素。".to_string(),
            reference: vec![("repoNo".to_string(), "2026111719826225".to_string()), ("fundAccount".to_string(), "6217009725064490474".to_string()), ("amount".to_string(), "1795624".to_string())],
            fields: vec![
        Field { name: "回购编号".to_string(), kind: "text".to_string(), value: "2026111719826225".to_string(), options: vec![] },
        Field { name: "资金账号".to_string(), kind: "text".to_string(), value: "6217009725064490474".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "1795624".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B181".to_string(),
            business_code: "60076".to_string(),
            business_name: "债券回购".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "银行间债券质押式回购，柜员录入回购要素。".to_string(),
            reference: vec![("repoNo".to_string(), "2026080794675782".to_string()), ("fundAccount".to_string(), "6225754575406831509".to_string()), ("amount".to_string(), "39318015".to_string())],
            fields: vec![
        Field { name: "回购编号".to_string(), kind: "text".to_string(), value: "2026080794675782".to_string(), options: vec![] },
        Field { name: "资金账号".to_string(), kind: "text".to_string(), value: "6225754575406831509".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "39318015".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B182".to_string(),
            business_code: "60077".to_string(),
            business_name: "基金专户划款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "基金专户资金划转，柜员录入划款要素。".to_string(),
            reference: vec![("transferNo".to_string(), "2026030192297193".to_string()), ("custodianAccount".to_string(), "6222025121413150193".to_string()), ("amount".to_string(), "40105517".to_string())],
            fields: vec![
        Field { name: "划款流水号".to_string(), kind: "text".to_string(), value: "2026030192297193".to_string(), options: vec![] },
        Field { name: "托管账号".to_string(), kind: "text".to_string(), value: "6222025121413150193".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "40105517".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B183".to_string(),
            business_code: "60078".to_string(),
            business_name: "基金专户划款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "基金专户资金划转，柜员录入划款要素。".to_string(),
            reference: vec![("transferNo".to_string(), "2026111949803822".to_string()), ("custodianAccount".to_string(), "6217008042532683107".to_string()), ("amount".to_string(), "75800497".to_string())],
            fields: vec![
        Field { name: "划款流水号".to_string(), kind: "text".to_string(), value: "2026111949803822".to_string(), options: vec![] },
        Field { name: "托管账号".to_string(), kind: "text".to_string(), value: "6217008042532683107".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "75800497".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B184".to_string(),
            business_code: "60079".to_string(),
            business_name: "理财转让".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户转让持有的理财产品，柜员录入转让要素。".to_string(),
            reference: vec![("assignNo".to_string(), "2026021245777142".to_string()), ("fromAccount".to_string(), "6226212484370615184".to_string()), ("amount".to_string(), "26823248".to_string())],
            fields: vec![
        Field { name: "转让编号".to_string(), kind: "text".to_string(), value: "2026021245777142".to_string(), options: vec![] },
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "6226212484370615184".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "26823248".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B185".to_string(),
            business_code: "60080".to_string(),
            business_name: "理财转让".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户转让持有的理财产品，柜员录入转让要素。".to_string(),
            reference: vec![("assignNo".to_string(), "2026090380577832".to_string()), ("fromAccount".to_string(), "6228486287576617796".to_string()), ("amount".to_string(), "40028204".to_string())],
            fields: vec![
        Field { name: "转让编号".to_string(), kind: "text".to_string(), value: "2026090380577832".to_string(), options: vec![] },
        Field { name: "转出账号".to_string(), kind: "text".to_string(), value: "6228486287576617796".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "40028204".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B186".to_string(),
            business_code: "60081".to_string(),
            business_name: "大额理财申购".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户大额申购理财产品，柜员录入申购要素。".to_string(),
            reference: vec![("purchaseNo".to_string(), "2026081925492683".to_string()), ("accountNumber".to_string(), "6222021341858665331".to_string()), ("amount".to_string(), "91385169".to_string())],
            fields: vec![
        Field { name: "申购流水号".to_string(), kind: "text".to_string(), value: "2026081925492683".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6222021341858665331".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "91385169".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B187".to_string(),
            business_code: "60082".to_string(),
            business_name: "大额理财申购".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户大额申购理财产品，柜员录入申购要素。".to_string(),
            reference: vec![("purchaseNo".to_string(), "2026112608748785".to_string()), ("accountNumber".to_string(), "6226218861406953065".to_string()), ("amount".to_string(), "34019738".to_string())],
            fields: vec![
        Field { name: "申购流水号".to_string(), kind: "text".to_string(), value: "2026112608748785".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6226218861406953065".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "34019738".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B188".to_string(),
            business_code: "60083".to_string(),
            business_name: "信托划款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "信托计划资金划付，柜员录入划款要素。".to_string(),
            reference: vec![("transferNo".to_string(), "2026072842533478".to_string()), ("trustAccount".to_string(), "6217007153843108121".to_string()), ("amount".to_string(), "50344075".to_string())],
            fields: vec![
        Field { name: "划款流水号".to_string(), kind: "text".to_string(), value: "2026072842533478".to_string(), options: vec![] },
        Field { name: "信托账号".to_string(), kind: "text".to_string(), value: "6217007153843108121".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "50344075".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B189".to_string(),
            business_code: "60084".to_string(),
            business_name: "信托划款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "信托计划资金划付，柜员录入划款要素。".to_string(),
            reference: vec![("transferNo".to_string(), "2026072736807295".to_string()), ("trustAccount".to_string(), "6216618778272591729".to_string()), ("amount".to_string(), "30768858".to_string())],
            fields: vec![
        Field { name: "划款流水号".to_string(), kind: "text".to_string(), value: "2026072736807295".to_string(), options: vec![] },
        Field { name: "信托账号".to_string(), kind: "text".to_string(), value: "6216618778272591729".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "30768858".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B190".to_string(),
            business_code: "60085".to_string(),
            business_name: "保证金存入".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户存入保证金，柜员录入保证金要素。".to_string(),
            reference: vec![("marginAccount".to_string(), "6216615413445260571".to_string()), ("amount".to_string(), "88652634".to_string()), ("voucherNo".to_string(), "2026110858655013".to_string())],
            fields: vec![
        Field { name: "保证金账号".to_string(), kind: "text".to_string(), value: "6216615413445260571".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "88652634".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026110858655013".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B191".to_string(),
            business_code: "60086".to_string(),
            business_name: "保证金存入".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户存入保证金，柜员录入保证金要素。".to_string(),
            reference: vec![("marginAccount".to_string(), "6212267773091827886".to_string()), ("amount".to_string(), "61903270".to_string()), ("voucherNo".to_string(), "2026031229885696".to_string())],
            fields: vec![
        Field { name: "保证金账号".to_string(), kind: "text".to_string(), value: "6212267773091827886".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "61903270".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026031229885696".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B192".to_string(),
            business_code: "60087".to_string(),
            business_name: "保证金退还".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "业务完结退还保证金，柜员录入退还要素。".to_string(),
            reference: vec![("marginAccount".to_string(), "6225755506174763847".to_string()), ("amount".to_string(), "14645750".to_string()), ("voucherNo".to_string(), "2026022762527691".to_string())],
            fields: vec![
        Field { name: "保证金账号".to_string(), kind: "text".to_string(), value: "6225755506174763847".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "14645750".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026022762527691".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B193".to_string(),
            business_code: "60088".to_string(),
            business_name: "保证金退还".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "业务完结退还保证金，柜员录入退还要素。".to_string(),
            reference: vec![("marginAccount".to_string(), "6228485463670605323".to_string()), ("amount".to_string(), "68352841".to_string()), ("voucherNo".to_string(), "2026052658874588".to_string())],
            fields: vec![
        Field { name: "保证金账号".to_string(), kind: "text".to_string(), value: "6228485463670605323".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "68352841".to_string(), options: vec![] },
        Field { name: "凭证号".to_string(), kind: "text".to_string(), value: "2026052658874588".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B194".to_string(),
            business_code: "60089".to_string(),
            business_name: "司法冻结".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书冻结账户，柜员录入冻结要素。".to_string(),
            reference: vec![("frozenAccount".to_string(), "6212265105231490683".to_string()), ("freezeAmount".to_string(), "26877949".to_string()), ("courtOrder".to_string(), "2026070393772139".to_string())],
            fields: vec![
        Field { name: "冻结账号".to_string(), kind: "text".to_string(), value: "6212265105231490683".to_string(), options: vec![] },
        Field { name: "冻结金额".to_string(), kind: "text".to_string(), value: "26877949".to_string(), options: vec![] },
        Field { name: "司法文号".to_string(), kind: "text".to_string(), value: "2026070393772139".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B195".to_string(),
            business_code: "60090".to_string(),
            business_name: "司法冻结".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书冻结账户，柜员录入冻结要素。".to_string(),
            reference: vec![("frozenAccount".to_string(), "6225752303507502933".to_string()), ("freezeAmount".to_string(), "72478342".to_string()), ("courtOrder".to_string(), "2026122598172371".to_string())],
            fields: vec![
        Field { name: "冻结账号".to_string(), kind: "text".to_string(), value: "6225752303507502933".to_string(), options: vec![] },
        Field { name: "冻结金额".to_string(), kind: "text".to_string(), value: "72478342".to_string(), options: vec![] },
        Field { name: "司法文号".to_string(), kind: "text".to_string(), value: "2026122598172371".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B196".to_string(),
            business_code: "60091".to_string(),
            business_name: "司法扣划".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书扣划款项，柜员录入扣划要素。".to_string(),
            reference: vec![("deductNo".to_string(), "2026101812294591".to_string()), ("deductAccount".to_string(), "6225750192068165285".to_string()), ("amount".to_string(), "40308306".to_string())],
            fields: vec![
        Field { name: "扣划文号".to_string(), kind: "text".to_string(), value: "2026101812294591".to_string(), options: vec![] },
        Field { name: "扣划账号".to_string(), kind: "text".to_string(), value: "6225750192068165285".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "40308306".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B197".to_string(),
            business_code: "60092".to_string(),
            business_name: "司法扣划".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书扣划款项，柜员录入扣划要素。".to_string(),
            reference: vec![("deductNo".to_string(), "2026120292605094".to_string()), ("deductAccount".to_string(), "6217008040822982437".to_string()), ("amount".to_string(), "97752126".to_string())],
            fields: vec![
        Field { name: "扣划文号".to_string(), kind: "text".to_string(), value: "2026120292605094".to_string(), options: vec![] },
        Field { name: "扣划账号".to_string(), kind: "text".to_string(), value: "6217008040822982437".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "97752126".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B198".to_string(),
            business_code: "60093".to_string(),
            business_name: "账户止付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据止付通知办理账户止付，柜员录入止付要素。".to_string(),
            reference: vec![("stopPayNo".to_string(), "2026110755967518".to_string()), ("accountNumber".to_string(), "6217006174606226521".to_string()), ("amount".to_string(), "57507687".to_string())],
            fields: vec![
        Field { name: "止付编号".to_string(), kind: "text".to_string(), value: "2026110755967518".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6217006174606226521".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "57507687".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B199".to_string(),
            business_code: "60094".to_string(),
            business_name: "账户止付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据止付通知办理账户止付，柜员录入止付要素。".to_string(),
            reference: vec![("stopPayNo".to_string(), "2026091449417925".to_string()), ("accountNumber".to_string(), "6225751229184928904".to_string()), ("amount".to_string(), "68001728".to_string())],
            fields: vec![
        Field { name: "止付编号".to_string(), kind: "text".to_string(), value: "2026091449417925".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6225751229184928904".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "68001728".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B200".to_string(),
            business_code: "60095".to_string(),
            business_name: "挂账处理".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "处理无法入账的挂账款项，柜员录入挂账要素。".to_string(),
            reference: vec![("suspenseNo".to_string(), "2026101686225782".to_string()), ("accountNumber".to_string(), "6222029032731921247".to_string()), ("amount".to_string(), "45280170".to_string())],
            fields: vec![
        Field { name: "挂账流水号".to_string(), kind: "text".to_string(), value: "2026101686225782".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6222029032731921247".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "45280170".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B201".to_string(),
            business_code: "60096".to_string(),
            business_name: "挂账处理".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "处理无法入账的挂账款项，柜员录入挂账要素。".to_string(),
            reference: vec![("suspenseNo".to_string(), "2026051093466516".to_string()), ("accountNumber".to_string(), "6217005391624405520".to_string()), ("amount".to_string(), "72485624".to_string())],
            fields: vec![
        Field { name: "挂账流水号".to_string(), kind: "text".to_string(), value: "2026051093466516".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6217005391624405520".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "72485624".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B202".to_string(),
            business_code: "60097".to_string(),
            business_name: "呆账核销".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "核销经批准的呆账，柜员录入核销要素。".to_string(),
            reference: vec![("writeoffNo".to_string(), "2026032061113404".to_string()), ("accountNumber".to_string(), "6222028607956044501".to_string()), ("amount".to_string(), "36278022".to_string())],
            fields: vec![
        Field { name: "核销凭证号".to_string(), kind: "text".to_string(), value: "2026032061113404".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6222028607956044501".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "36278022".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B203".to_string(),
            business_code: "60098".to_string(),
            business_name: "呆账核销".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "核销经批准的呆账，柜员录入核销要素。".to_string(),
            reference: vec![("writeoffNo".to_string(), "2026061451004599".to_string()), ("accountNumber".to_string(), "6225755590336882562".to_string()), ("amount".to_string(), "91638413".to_string())],
            fields: vec![
        Field { name: "核销凭证号".to_string(), kind: "text".to_string(), value: "2026061451004599".to_string(), options: vec![] },
        Field { name: "账号".to_string(), kind: "text".to_string(), value: "6225755590336882562".to_string(), options: vec![] },
        Field { name: "金额".to_string(), kind: "text".to_string(), value: "91638413".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B204".to_string(),
            business_code: "60099".to_string(),
            business_name: "批量开户".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业批量开立账户，柜员录入批次与机构信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026111571777075".to_string()), ("institutionCode".to_string(), "2026112527814464".to_string()), ("totalCount".to_string(), "86".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026111571777075".to_string(), options: vec![] },
        Field { name: "机构代码".to_string(), kind: "text".to_string(), value: "2026112527814464".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "86".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B205".to_string(),
            business_code: "60100".to_string(),
            business_name: "批量开户".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业批量开立账户，柜员录入批次与机构信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026122514889354".to_string()), ("institutionCode".to_string(), "2026030139133853".to_string()), ("totalCount".to_string(), "49".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026122514889354".to_string(), options: vec![] },
        Field { name: "机构代码".to_string(), kind: "text".to_string(), value: "2026030139133853".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "49".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B206".to_string(),
            business_code: "70001".to_string(),
            business_name: "多账户归集划转".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团多账户资金归集划转，柜员录入主账户与归集账户信息。".to_string(),
            reference: vec![("mainAccount".to_string(), "6216612809125547851".to_string()), ("poolAccount".to_string(), "6228489349165873482".to_string()), ("transferNo".to_string(), "2026071962273604".to_string()), ("amount".to_string(), "26792906".to_string())],
            fields: vec![
        Field { name: "主账户".to_string(), kind: "text".to_string(), value: "6216612809125547851".to_string(), options: vec![] },
        Field { name: "归集账户".to_string(), kind: "text".to_string(), value: "6228489349165873482".to_string(), options: vec![] },
        Field { name: "归集流水号".to_string(), kind: "text".to_string(), value: "2026071962273604".to_string(), options: vec![] },
        Field { name: "归集金额".to_string(), kind: "text".to_string(), value: "26792906".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B207".to_string(),
            business_code: "70002".to_string(),
            business_name: "多账户归集划转".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团多账户资金归集划转，柜员录入主账户与归集账户信息。".to_string(),
            reference: vec![("mainAccount".to_string(), "6216617953447998536".to_string()), ("poolAccount".to_string(), "6228485604744918081".to_string()), ("transferNo".to_string(), "2026031968208005".to_string()), ("amount".to_string(), "67150007".to_string())],
            fields: vec![
        Field { name: "主账户".to_string(), kind: "text".to_string(), value: "6216617953447998536".to_string(), options: vec![] },
        Field { name: "归集账户".to_string(), kind: "text".to_string(), value: "6228485604744918081".to_string(), options: vec![] },
        Field { name: "归集流水号".to_string(), kind: "text".to_string(), value: "2026031968208005".to_string(), options: vec![] },
        Field { name: "归集金额".to_string(), kind: "text".to_string(), value: "67150007".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B208".to_string(),
            business_code: "70003".to_string(),
            business_name: "集团资金池归集".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团下属多成员账户资金归集至集团账户。".to_string(),
            reference: vec![("companyAccount".to_string(), "3100150382072633186".to_string()), ("memberAccount".to_string(), "6228488673293848806".to_string()), ("memberAccount2".to_string(), "6217000144986596641".to_string()), ("amount".to_string(), "66846703".to_string()), ("batchId".to_string(), "2026090691186804".to_string())],
            fields: vec![
        Field { name: "集团账户".to_string(), kind: "text".to_string(), value: "3100150382072633186".to_string(), options: vec![] },
        Field { name: "成员账户一".to_string(), kind: "text".to_string(), value: "6228488673293848806".to_string(), options: vec![] },
        Field { name: "成员账户二".to_string(), kind: "text".to_string(), value: "6217000144986596641".to_string(), options: vec![] },
        Field { name: "归集金额".to_string(), kind: "text".to_string(), value: "66846703".to_string(), options: vec![] },
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026090691186804".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B209".to_string(),
            business_code: "70004".to_string(),
            business_name: "集团资金池归集".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "集团下属多成员账户资金归集至集团账户。".to_string(),
            reference: vec![("companyAccount".to_string(), "3100192251442431019".to_string()), ("memberAccount".to_string(), "6225758202679509607".to_string()), ("memberAccount2".to_string(), "6228483401496991644".to_string()), ("amount".to_string(), "60648121".to_string()), ("batchId".to_string(), "2026022674704578".to_string())],
            fields: vec![
        Field { name: "集团账户".to_string(), kind: "text".to_string(), value: "3100192251442431019".to_string(), options: vec![] },
        Field { name: "成员账户一".to_string(), kind: "text".to_string(), value: "6225758202679509607".to_string(), options: vec![] },
        Field { name: "成员账户二".to_string(), kind: "text".to_string(), value: "6228483401496991644".to_string(), options: vec![] },
        Field { name: "归集金额".to_string(), kind: "text".to_string(), value: "60648121".to_string(), options: vec![] },
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026022674704578".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B210".to_string(),
            business_code: "70005".to_string(),
            business_name: "批量账户核对".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "柜员核对批量账户清单中的多个账户信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026022052967708".to_string()), ("accountNumber".to_string(), "6226213020337457614".to_string()), ("accountNumber2".to_string(), "6212263501328374990".to_string()), ("accountNumber3".to_string(), "6222029629860372132".to_string()), ("totalCount".to_string(), "39".to_string())],
            fields: vec![
        Field { name: "核对批次号".to_string(), kind: "text".to_string(), value: "2026022052967708".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6226213020337457614".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6212263501328374990".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6222029629860372132".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "39".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B211".to_string(),
            business_code: "70006".to_string(),
            business_name: "批量账户核对".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "柜员核对批量账户清单中的多个账户信息。".to_string(),
            reference: vec![("batchId".to_string(), "2026021925715212".to_string()), ("accountNumber".to_string(), "6226219919610683628".to_string()), ("accountNumber2".to_string(), "6228481093868166798".to_string()), ("accountNumber3".to_string(), "6222029404184819766".to_string()), ("totalCount".to_string(), "62".to_string())],
            fields: vec![
        Field { name: "核对批次号".to_string(), kind: "text".to_string(), value: "2026021925715212".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6226219919610683628".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6228481093868166798".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6222029404184819766".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "62".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B212".to_string(),
            business_code: "70007".to_string(),
            business_name: "多账户还款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户使用多个关联账户归还贷款。".to_string(),
            reference: vec![("cardNumber".to_string(), "6228482994991872989".to_string()), ("relatedAccount".to_string(), "6212265397873417245".to_string()), ("relatedAccount2".to_string(), "6226213128121860149".to_string()), ("repayAmount".to_string(), "40768992".to_string()), ("transactionId".to_string(), "2026030693491823".to_string())],
            fields: vec![
        Field { name: "还款账户".to_string(), kind: "text".to_string(), value: "6228482994991872989".to_string(), options: vec![] },
        Field { name: "关联账户一".to_string(), kind: "text".to_string(), value: "6212265397873417245".to_string(), options: vec![] },
        Field { name: "关联账户二".to_string(), kind: "text".to_string(), value: "6226213128121860149".to_string(), options: vec![] },
        Field { name: "还款金额".to_string(), kind: "text".to_string(), value: "40768992".to_string(), options: vec![] },
        Field { name: "还款流水号".to_string(), kind: "text".to_string(), value: "2026030693491823".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B213".to_string(),
            business_code: "70008".to_string(),
            business_name: "多账户还款".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户使用多个关联账户归还贷款。".to_string(),
            reference: vec![("cardNumber".to_string(), "6222028292526000570".to_string()), ("relatedAccount".to_string(), "6212265645559726176".to_string()), ("relatedAccount2".to_string(), "6217007550859721285".to_string()), ("repayAmount".to_string(), "79129319".to_string()), ("transactionId".to_string(), "2026080499379813".to_string())],
            fields: vec![
        Field { name: "还款账户".to_string(), kind: "text".to_string(), value: "6222028292526000570".to_string(), options: vec![] },
        Field { name: "关联账户一".to_string(), kind: "text".to_string(), value: "6212265645559726176".to_string(), options: vec![] },
        Field { name: "关联账户二".to_string(), kind: "text".to_string(), value: "6217007550859721285".to_string(), options: vec![] },
        Field { name: "还款金额".to_string(), kind: "text".to_string(), value: "79129319".to_string(), options: vec![] },
        Field { name: "还款流水号".to_string(), kind: "text".to_string(), value: "2026080499379813".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B214".to_string(),
            business_code: "70009".to_string(),
            business_name: "账户间划拨".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "主账户向多个目标账户划拨资金。".to_string(),
            reference: vec![("fromAccount".to_string(), "6216619424915495718".to_string()), ("toAccount".to_string(), "6222027019176635806".to_string()), ("toAccount2".to_string(), "6212262053702548063".to_string()), ("amount".to_string(), "5021223".to_string()), ("transferNo".to_string(), "2026092387091900".to_string())],
            fields: vec![
        Field { name: "划出账户".to_string(), kind: "text".to_string(), value: "6216619424915495718".to_string(), options: vec![] },
        Field { name: "划入账户一".to_string(), kind: "text".to_string(), value: "6222027019176635806".to_string(), options: vec![] },
        Field { name: "划入账户二".to_string(), kind: "text".to_string(), value: "6212262053702548063".to_string(), options: vec![] },
        Field { name: "划拨金额".to_string(), kind: "text".to_string(), value: "5021223".to_string(), options: vec![] },
        Field { name: "划拨流水号".to_string(), kind: "text".to_string(), value: "2026092387091900".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B215".to_string(),
            business_code: "70010".to_string(),
            business_name: "账户间划拨".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "主账户向多个目标账户划拨资金。".to_string(),
            reference: vec![("fromAccount".to_string(), "6212269597248031441".to_string()), ("toAccount".to_string(), "6226213019296661554".to_string()), ("toAccount2".to_string(), "6216610891168267615".to_string()), ("amount".to_string(), "83877322".to_string()), ("transferNo".to_string(), "2026101341494397".to_string())],
            fields: vec![
        Field { name: "划出账户".to_string(), kind: "text".to_string(), value: "6212269597248031441".to_string(), options: vec![] },
        Field { name: "划入账户一".to_string(), kind: "text".to_string(), value: "6226213019296661554".to_string(), options: vec![] },
        Field { name: "划入账户二".to_string(), kind: "text".to_string(), value: "6216610891168267615".to_string(), options: vec![] },
        Field { name: "划拨金额".to_string(), kind: "text".to_string(), value: "83877322".to_string(), options: vec![] },
        Field { name: "划拨流水号".to_string(), kind: "text".to_string(), value: "2026101341494397".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B216".to_string(),
            business_code: "70011".to_string(),
            business_name: "工资代发多账号".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业批量代发工资至多名员工账户。".to_string(),
            reference: vec![("batchId".to_string(), "2026040744454118".to_string()), ("companyAccount".to_string(), "0200926714839375092".to_string()), ("staffAccount".to_string(), "6228488203146218807".to_string()), ("staffAccount2".to_string(), "6216614022862030911".to_string()), ("totalAmount".to_string(), "72866952".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026040744454118".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "0200926714839375092".to_string(), options: vec![] },
        Field { name: "员工账户一".to_string(), kind: "text".to_string(), value: "6228488203146218807".to_string(), options: vec![] },
        Field { name: "员工账户二".to_string(), kind: "text".to_string(), value: "6216614022862030911".to_string(), options: vec![] },
        Field { name: "发放总额".to_string(), kind: "text".to_string(), value: "72866952".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B217".to_string(),
            business_code: "70012".to_string(),
            business_name: "工资代发多账号".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业批量代发工资至多名员工账户。".to_string(),
            reference: vec![("batchId".to_string(), "2026032862799790".to_string()), ("companyAccount".to_string(), "0200136181149183237".to_string()), ("staffAccount".to_string(), "6225750537814540985".to_string()), ("staffAccount2".to_string(), "6212267230417639610".to_string()), ("totalAmount".to_string(), "8816612".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026032862799790".to_string(), options: vec![] },
        Field { name: "企业账号".to_string(), kind: "text".to_string(), value: "0200136181149183237".to_string(), options: vec![] },
        Field { name: "员工账户一".to_string(), kind: "text".to_string(), value: "6225750537814540985".to_string(), options: vec![] },
        Field { name: "员工账户二".to_string(), kind: "text".to_string(), value: "6212267230417639610".to_string(), options: vec![] },
        Field { name: "发放总额".to_string(), kind: "text".to_string(), value: "8816612".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B218".to_string(),
            business_code: "70013".to_string(),
            business_name: "批量代扣多账号".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业委托银行对多个账户批量代扣。".to_string(),
            reference: vec![("batchId".to_string(), "2026091463854193".to_string()), ("deductAccount".to_string(), "6228487362094069926".to_string()), ("deductAccount2".to_string(), "6217008183500529300".to_string()), ("deductAccount3".to_string(), "6212260581979387163".to_string()), ("totalAmount".to_string(), "3415422".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026091463854193".to_string(), options: vec![] },
        Field { name: "扣款账户一".to_string(), kind: "text".to_string(), value: "6228487362094069926".to_string(), options: vec![] },
        Field { name: "扣款账户二".to_string(), kind: "text".to_string(), value: "6217008183500529300".to_string(), options: vec![] },
        Field { name: "扣款账户三".to_string(), kind: "text".to_string(), value: "6212260581979387163".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "3415422".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B219".to_string(),
            business_code: "70014".to_string(),
            business_name: "批量代扣多账号".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "企业委托银行对多个账户批量代扣。".to_string(),
            reference: vec![("batchId".to_string(), "2026020721504573".to_string()), ("deductAccount".to_string(), "6222023203015343517".to_string()), ("deductAccount2".to_string(), "6216616639673194475".to_string()), ("deductAccount3".to_string(), "6212268272029073233".to_string()), ("totalAmount".to_string(), "10008417".to_string())],
            fields: vec![
        Field { name: "批次号".to_string(), kind: "text".to_string(), value: "2026020721504573".to_string(), options: vec![] },
        Field { name: "扣款账户一".to_string(), kind: "text".to_string(), value: "6222023203015343517".to_string(), options: vec![] },
        Field { name: "扣款账户二".to_string(), kind: "text".to_string(), value: "6216616639673194475".to_string(), options: vec![] },
        Field { name: "扣款账户三".to_string(), kind: "text".to_string(), value: "6212268272029073233".to_string(), options: vec![] },
        Field { name: "总金额".to_string(), kind: "text".to_string(), value: "10008417".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B220".to_string(),
            business_code: "70015".to_string(),
            business_name: "多账号挂失".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户一次挂失多张银行卡。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026031323769887".to_string()), ("cardNumber".to_string(), "6226219065083257696".to_string()), ("cardNumber2".to_string(), "6217006867385768759".to_string()), ("cardNumber3".to_string(), "6225752083299306400".to_string())],
            fields: vec![
        Field { name: "挂失凭证号".to_string(), kind: "text".to_string(), value: "2026031323769887".to_string(), options: vec![] },
        Field { name: "卡一".to_string(), kind: "text".to_string(), value: "6226219065083257696".to_string(), options: vec![] },
        Field { name: "卡二".to_string(), kind: "text".to_string(), value: "6217006867385768759".to_string(), options: vec![] },
        Field { name: "卡三".to_string(), kind: "text".to_string(), value: "6225752083299306400".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B221".to_string(),
            business_code: "70016".to_string(),
            business_name: "多账号挂失".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户一次挂失多张银行卡。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026072280554726".to_string()), ("cardNumber".to_string(), "6222029620897445827".to_string()), ("cardNumber2".to_string(), "6228482491552430109".to_string()), ("cardNumber3".to_string(), "6216615571450379220".to_string())],
            fields: vec![
        Field { name: "挂失凭证号".to_string(), kind: "text".to_string(), value: "2026072280554726".to_string(), options: vec![] },
        Field { name: "卡一".to_string(), kind: "text".to_string(), value: "6222029620897445827".to_string(), options: vec![] },
        Field { name: "卡二".to_string(), kind: "text".to_string(), value: "6228482491552430109".to_string(), options: vec![] },
        Field { name: "卡三".to_string(), kind: "text".to_string(), value: "6216615571450379220".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B222".to_string(),
            business_code: "70017".to_string(),
            business_name: "账户合并".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多个账户合并至一个主账户。".to_string(),
            reference: vec![("mainAccount".to_string(), "6216619284824319916".to_string()), ("mergedAccount".to_string(), "6228482844525386701".to_string()), ("mergedAccount2".to_string(), "6226219953966095038".to_string()), ("transactionId".to_string(), "2026080671867399".to_string())],
            fields: vec![
        Field { name: "主账户".to_string(), kind: "text".to_string(), value: "6216619284824319916".to_string(), options: vec![] },
        Field { name: "被合并账户一".to_string(), kind: "text".to_string(), value: "6228482844525386701".to_string(), options: vec![] },
        Field { name: "被合并账户二".to_string(), kind: "text".to_string(), value: "6226219953966095038".to_string(), options: vec![] },
        Field { name: "合并流水号".to_string(), kind: "text".to_string(), value: "2026080671867399".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B223".to_string(),
            business_code: "70018".to_string(),
            business_name: "账户合并".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多个账户合并至一个主账户。".to_string(),
            reference: vec![("mainAccount".to_string(), "6226212539411689553".to_string()), ("mergedAccount".to_string(), "6225750497276324842".to_string()), ("mergedAccount2".to_string(), "6225756590875030879".to_string()), ("transactionId".to_string(), "2026122493944167".to_string())],
            fields: vec![
        Field { name: "主账户".to_string(), kind: "text".to_string(), value: "6226212539411689553".to_string(), options: vec![] },
        Field { name: "被合并账户一".to_string(), kind: "text".to_string(), value: "6225750497276324842".to_string(), options: vec![] },
        Field { name: "被合并账户二".to_string(), kind: "text".to_string(), value: "6225756590875030879".to_string(), options: vec![] },
        Field { name: "合并流水号".to_string(), kind: "text".to_string(), value: "2026122493944167".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B224".to_string(),
            business_code: "70019".to_string(),
            business_name: "多账户查询授权".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户授权柜员查询多个账户信息。".to_string(),
            reference: vec![("authNo".to_string(), "2026040785651718".to_string()), ("authAccount".to_string(), "6226218722034005498".to_string()), ("relatedAccount".to_string(), "6216612902694803886".to_string()), ("relatedAccount2".to_string(), "6222028351736777284".to_string())],
            fields: vec![
        Field { name: "授权编号".to_string(), kind: "text".to_string(), value: "2026040785651718".to_string(), options: vec![] },
        Field { name: "授权账户".to_string(), kind: "text".to_string(), value: "6226218722034005498".to_string(), options: vec![] },
        Field { name: "被授权账户一".to_string(), kind: "text".to_string(), value: "6216612902694803886".to_string(), options: vec![] },
        Field { name: "被授权账户二".to_string(), kind: "text".to_string(), value: "6222028351736777284".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B225".to_string(),
            business_code: "70020".to_string(),
            business_name: "多账户查询授权".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户授权柜员查询多个账户信息。".to_string(),
            reference: vec![("authNo".to_string(), "2026030725953441".to_string()), ("authAccount".to_string(), "6217003405825969902".to_string()), ("relatedAccount".to_string(), "6222025943313950095".to_string()), ("relatedAccount2".to_string(), "6216614903470382192".to_string())],
            fields: vec![
        Field { name: "授权编号".to_string(), kind: "text".to_string(), value: "2026030725953441".to_string(), options: vec![] },
        Field { name: "授权账户".to_string(), kind: "text".to_string(), value: "6217003405825969902".to_string(), options: vec![] },
        Field { name: "被授权账户一".to_string(), kind: "text".to_string(), value: "6222025943313950095".to_string(), options: vec![] },
        Field { name: "被授权账户二".to_string(), kind: "text".to_string(), value: "6216614903470382192".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B226".to_string(),
            business_code: "70021".to_string(),
            business_name: "联名账户开立".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多人共同开立联名账户。".to_string(),
            reference: vec![("joinAccount".to_string(), "6228487776958157842".to_string()), ("memberAccount".to_string(), "6226213854782979262".to_string()), ("memberAccount2".to_string(), "6212268294981408330".to_string()), ("transactionId".to_string(), "2026081851399354".to_string())],
            fields: vec![
        Field { name: "联名账户".to_string(), kind: "text".to_string(), value: "6228487776958157842".to_string(), options: vec![] },
        Field { name: "成员账户一".to_string(), kind: "text".to_string(), value: "6226213854782979262".to_string(), options: vec![] },
        Field { name: "成员账户二".to_string(), kind: "text".to_string(), value: "6212268294981408330".to_string(), options: vec![] },
        Field { name: "开户流水号".to_string(), kind: "text".to_string(), value: "2026081851399354".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B227".to_string(),
            business_code: "70022".to_string(),
            business_name: "联名账户开立".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多人共同开立联名账户。".to_string(),
            reference: vec![("joinAccount".to_string(), "6212267593553222909".to_string()), ("memberAccount".to_string(), "6228489294725270151".to_string()), ("memberAccount2".to_string(), "6222026108859368735".to_string()), ("transactionId".to_string(), "2026072333191271".to_string())],
            fields: vec![
        Field { name: "联名账户".to_string(), kind: "text".to_string(), value: "6212267593553222909".to_string(), options: vec![] },
        Field { name: "成员账户一".to_string(), kind: "text".to_string(), value: "6228489294725270151".to_string(), options: vec![] },
        Field { name: "成员账户二".to_string(), kind: "text".to_string(), value: "6222026108859368735".to_string(), options: vec![] },
        Field { name: "开户流水号".to_string(), kind: "text".to_string(), value: "2026072333191271".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B228".to_string(),
            business_code: "70023".to_string(),
            business_name: "账户重组".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "对多个原账户进行重组并开立新账户。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026022134925334".to_string()), ("accountNumber".to_string(), "6226215637717781046".to_string()), ("accountNumber2".to_string(), "6217001042495016862".to_string()), ("targetAccount".to_string(), "6228481580829843317".to_string())],
            fields: vec![
        Field { name: "重组流水号".to_string(), kind: "text".to_string(), value: "2026022134925334".to_string(), options: vec![] },
        Field { name: "原账户一".to_string(), kind: "text".to_string(), value: "6226215637717781046".to_string(), options: vec![] },
        Field { name: "原账户二".to_string(), kind: "text".to_string(), value: "6217001042495016862".to_string(), options: vec![] },
        Field { name: "新账户".to_string(), kind: "text".to_string(), value: "6228481580829843317".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B229".to_string(),
            business_code: "70024".to_string(),
            business_name: "账户重组".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "对多个原账户进行重组并开立新账户。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026090679099469".to_string()), ("accountNumber".to_string(), "6216616556989041226".to_string()), ("accountNumber2".to_string(), "6217001092328934617".to_string()), ("targetAccount".to_string(), "6212260503875979414".to_string())],
            fields: vec![
        Field { name: "重组流水号".to_string(), kind: "text".to_string(), value: "2026090679099469".to_string(), options: vec![] },
        Field { name: "原账户一".to_string(), kind: "text".to_string(), value: "6216616556989041226".to_string(), options: vec![] },
        Field { name: "原账户二".to_string(), kind: "text".to_string(), value: "6217001092328934617".to_string(), options: vec![] },
        Field { name: "新账户".to_string(), kind: "text".to_string(), value: "6212260503875979414".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B230".to_string(),
            business_code: "70025".to_string(),
            business_name: "多账号冻结".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书冻结多个账户。".to_string(),
            reference: vec![("courtOrder".to_string(), "2026010463320214".to_string()), ("frozenAccount".to_string(), "6216610712192197406".to_string()), ("frozenAccount2".to_string(), "6222022571328628845".to_string()), ("freezeAmount".to_string(), "31528428".to_string())],
            fields: vec![
        Field { name: "冻结文号".to_string(), kind: "text".to_string(), value: "2026010463320214".to_string(), options: vec![] },
        Field { name: "冻结账户一".to_string(), kind: "text".to_string(), value: "6216610712192197406".to_string(), options: vec![] },
        Field { name: "冻结账户二".to_string(), kind: "text".to_string(), value: "6222022571328628845".to_string(), options: vec![] },
        Field { name: "冻结金额".to_string(), kind: "text".to_string(), value: "31528428".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B231".to_string(),
            business_code: "70026".to_string(),
            business_name: "多账号冻结".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据司法文书冻结多个账户。".to_string(),
            reference: vec![("courtOrder".to_string(), "2026022306919747".to_string()), ("frozenAccount".to_string(), "6222025723927427726".to_string()), ("frozenAccount2".to_string(), "6216614169849209058".to_string()), ("freezeAmount".to_string(), "80971638".to_string())],
            fields: vec![
        Field { name: "冻结文号".to_string(), kind: "text".to_string(), value: "2026022306919747".to_string(), options: vec![] },
        Field { name: "冻结账户一".to_string(), kind: "text".to_string(), value: "6222025723927427726".to_string(), options: vec![] },
        Field { name: "冻结账户二".to_string(), kind: "text".to_string(), value: "6216614169849209058".to_string(), options: vec![] },
        Field { name: "冻结金额".to_string(), kind: "text".to_string(), value: "80971638".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B232".to_string(),
            business_code: "70027".to_string(),
            business_name: "批量开户核验".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "批量开立账户后逐户核验。".to_string(),
            reference: vec![("batchId".to_string(), "2026091128583705".to_string()), ("accountNumber".to_string(), "6216619027919244709".to_string()), ("accountNumber2".to_string(), "6216618913811716087".to_string()), ("accountNumber3".to_string(), "6226216972143594872".to_string()), ("totalCount".to_string(), "61".to_string())],
            fields: vec![
        Field { name: "核验批次号".to_string(), kind: "text".to_string(), value: "2026091128583705".to_string(), options: vec![] },
        Field { name: "新账户一".to_string(), kind: "text".to_string(), value: "6216619027919244709".to_string(), options: vec![] },
        Field { name: "新账户二".to_string(), kind: "text".to_string(), value: "6216618913811716087".to_string(), options: vec![] },
        Field { name: "新账户三".to_string(), kind: "text".to_string(), value: "6226216972143594872".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "61".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B233".to_string(),
            business_code: "70028".to_string(),
            business_name: "批量开户核验".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "批量开立账户后逐户核验。".to_string(),
            reference: vec![("batchId".to_string(), "2026081858022870".to_string()), ("accountNumber".to_string(), "6217006805501601488".to_string()), ("accountNumber2".to_string(), "6228486604718455762".to_string()), ("accountNumber3".to_string(), "6217004296001813058".to_string()), ("totalCount".to_string(), "31".to_string())],
            fields: vec![
        Field { name: "核验批次号".to_string(), kind: "text".to_string(), value: "2026081858022870".to_string(), options: vec![] },
        Field { name: "新账户一".to_string(), kind: "text".to_string(), value: "6217006805501601488".to_string(), options: vec![] },
        Field { name: "新账户二".to_string(), kind: "text".to_string(), value: "6228486604718455762".to_string(), options: vec![] },
        Field { name: "新账户三".to_string(), kind: "text".to_string(), value: "6217004296001813058".to_string(), options: vec![] },
        Field { name: "总笔数".to_string(), kind: "text".to_string(), value: "31".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B234".to_string(),
            business_code: "70029".to_string(),
            business_name: "账户迁移".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多个账户从旧系统迁移至新系统。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026121832590894".to_string()), ("fromAccount".to_string(), "6226217187392167663".to_string()), ("fromAccount2".to_string(), "6216613496796744097".to_string()), ("targetAccount".to_string(), "6216613049529910996".to_string())],
            fields: vec![
        Field { name: "迁移流水号".to_string(), kind: "text".to_string(), value: "2026121832590894".to_string(), options: vec![] },
        Field { name: "迁出账户一".to_string(), kind: "text".to_string(), value: "6226217187392167663".to_string(), options: vec![] },
        Field { name: "迁出账户二".to_string(), kind: "text".to_string(), value: "6216613496796744097".to_string(), options: vec![] },
        Field { name: "迁入账户".to_string(), kind: "text".to_string(), value: "6216613049529910996".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B235".to_string(),
            business_code: "70030".to_string(),
            business_name: "账户迁移".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多个账户从旧系统迁移至新系统。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026030191489586".to_string()), ("fromAccount".to_string(), "6212265303103581412".to_string()), ("fromAccount2".to_string(), "6216615098431328845".to_string()), ("targetAccount".to_string(), "6225759547692225444".to_string())],
            fields: vec![
        Field { name: "迁移流水号".to_string(), kind: "text".to_string(), value: "2026030191489586".to_string(), options: vec![] },
        Field { name: "迁出账户一".to_string(), kind: "text".to_string(), value: "6212265303103581412".to_string(), options: vec![] },
        Field { name: "迁出账户二".to_string(), kind: "text".to_string(), value: "6216615098431328845".to_string(), options: vec![] },
        Field { name: "迁入账户".to_string(), kind: "text".to_string(), value: "6225759547692225444".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B236".to_string(),
            business_code: "70031".to_string(),
            business_name: "主副账户划转".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "主账户与多个副账户之间资金划转。".to_string(),
            reference: vec![("mainAccount".to_string(), "6222023347286945292".to_string()), ("subAccount".to_string(), "6216618113906652830".to_string()), ("subAccount2".to_string(), "6226213622082450718".to_string()), ("amount".to_string(), "55233519".to_string())],
            fields: vec![
        Field { name: "主账户".to_string(), kind: "text".to_string(), value: "6222023347286945292".to_string(), options: vec![] },
        Field { name: "副账户一".to_string(), kind: "text".to_string(), value: "6216618113906652830".to_string(), options: vec![] },
        Field { name: "副账户二".to_string(), kind: "text".to_string(), value: "6226213622082450718".to_string(), options: vec![] },
        Field { name: "划转金额".to_string(), kind: "text".to_string(), value: "55233519".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B237".to_string(),
            business_code: "70032".to_string(),
            business_name: "主副账户划转".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "主账户与多个副账户之间资金划转。".to_string(),
            reference: vec![("mainAccount".to_string(), "6216610198430807776".to_string()), ("subAccount".to_string(), "6225758341912510079".to_string()), ("subAccount2".to_string(), "6222026477295848943".to_string()), ("amount".to_string(), "55829562".to_string())],
            fields: vec![
        Field { name: "主账户".to_string(), kind: "text".to_string(), value: "6216610198430807776".to_string(), options: vec![] },
        Field { name: "副账户一".to_string(), kind: "text".to_string(), value: "6225758341912510079".to_string(), options: vec![] },
        Field { name: "副账户二".to_string(), kind: "text".to_string(), value: "6222026477295848943".to_string(), options: vec![] },
        Field { name: "划转金额".to_string(), kind: "text".to_string(), value: "55829562".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B238".to_string(),
            business_code: "70033".to_string(),
            business_name: "资金归集下拨".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "归集账户向下辖多个账户下拨资金。".to_string(),
            reference: vec![("transferNo".to_string(), "2026092835008619".to_string()), ("poolAccount".to_string(), "6216612622539725066".to_string()), ("remitAccount".to_string(), "6222026294675782182".to_string()), ("remitAccount2".to_string(), "6212263981240744670".to_string()), ("amount".to_string(), "5211656".to_string())],
            fields: vec![
        Field { name: "下拨流水号".to_string(), kind: "text".to_string(), value: "2026092835008619".to_string(), options: vec![] },
        Field { name: "归集账户".to_string(), kind: "text".to_string(), value: "6216612622539725066".to_string(), options: vec![] },
        Field { name: "下拨账户一".to_string(), kind: "text".to_string(), value: "6222026294675782182".to_string(), options: vec![] },
        Field { name: "下拨账户二".to_string(), kind: "text".to_string(), value: "6212263981240744670".to_string(), options: vec![] },
        Field { name: "下拨金额".to_string(), kind: "text".to_string(), value: "5211656".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B239".to_string(),
            business_code: "70034".to_string(),
            business_name: "资金归集下拨".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "归集账户向下辖多个账户下拨资金。".to_string(),
            reference: vec![("transferNo".to_string(), "2026042784419574".to_string()), ("poolAccount".to_string(), "6212267540683150328".to_string()), ("remitAccount".to_string(), "6225752115172624333".to_string()), ("remitAccount2".to_string(), "6226218038222758461".to_string()), ("amount".to_string(), "22430013".to_string())],
            fields: vec![
        Field { name: "下拨流水号".to_string(), kind: "text".to_string(), value: "2026042784419574".to_string(), options: vec![] },
        Field { name: "归集账户".to_string(), kind: "text".to_string(), value: "6212267540683150328".to_string(), options: vec![] },
        Field { name: "下拨账户一".to_string(), kind: "text".to_string(), value: "6225752115172624333".to_string(), options: vec![] },
        Field { name: "下拨账户二".to_string(), kind: "text".to_string(), value: "6226218038222758461".to_string(), options: vec![] },
        Field { name: "下拨金额".to_string(), kind: "text".to_string(), value: "22430013".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B240".to_string(),
            business_code: "70035".to_string(),
            business_name: "多账号对账".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "柜员对多个账户进行余额核对。".to_string(),
            reference: vec![("batchId".to_string(), "2026021970138042".to_string()), ("accountNumber".to_string(), "6217000805592484378".to_string()), ("accountNumber2".to_string(), "6226216368795681291".to_string()), ("accountNumber3".to_string(), "6222027793662549263".to_string()), ("totalCount".to_string(), "89".to_string())],
            fields: vec![
        Field { name: "对账批次号".to_string(), kind: "text".to_string(), value: "2026021970138042".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6217000805592484378".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6226216368795681291".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6222027793662549263".to_string(), options: vec![] },
        Field { name: "差异笔数".to_string(), kind: "text".to_string(), value: "89".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B241".to_string(),
            business_code: "70036".to_string(),
            business_name: "多账号对账".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "柜员对多个账户进行余额核对。".to_string(),
            reference: vec![("batchId".to_string(), "2026010290380511".to_string()), ("accountNumber".to_string(), "6228480421891759662".to_string()), ("accountNumber2".to_string(), "6212268665339890875".to_string()), ("accountNumber3".to_string(), "6217004349255427305".to_string()), ("totalCount".to_string(), "65".to_string())],
            fields: vec![
        Field { name: "对账批次号".to_string(), kind: "text".to_string(), value: "2026010290380511".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6228480421891759662".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6212268665339890875".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6217004349255427305".to_string(), options: vec![] },
        Field { name: "差异笔数".to_string(), kind: "text".to_string(), value: "65".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B242".to_string(),
            business_code: "70037".to_string(),
            business_name: "账户拆分".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "一个账户拆分为多个新账户。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026071400583991".to_string()), ("fromAccount".to_string(), "6226218861406953065".to_string()), ("targetAccount".to_string(), "6212263347837153842".to_string()), ("targetAccount2".to_string(), "6217001081264514350".to_string())],
            fields: vec![
        Field { name: "拆分流水号".to_string(), kind: "text".to_string(), value: "2026071400583991".to_string(), options: vec![] },
        Field { name: "原账户".to_string(), kind: "text".to_string(), value: "6226218861406953065".to_string(), options: vec![] },
        Field { name: "新账户一".to_string(), kind: "text".to_string(), value: "6212263347837153842".to_string(), options: vec![] },
        Field { name: "新账户二".to_string(), kind: "text".to_string(), value: "6217001081264514350".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B243".to_string(),
            business_code: "70038".to_string(),
            business_name: "账户拆分".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "一个账户拆分为多个新账户。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026030793759368".to_string()), ("fromAccount".to_string(), "6212269172833854134".to_string()), ("targetAccount".to_string(), "6212262527691924310".to_string()), ("targetAccount2".to_string(), "6212267060532620629".to_string())],
            fields: vec![
        Field { name: "拆分流水号".to_string(), kind: "text".to_string(), value: "2026030793759368".to_string(), options: vec![] },
        Field { name: "原账户".to_string(), kind: "text".to_string(), value: "6212269172833854134".to_string(), options: vec![] },
        Field { name: "新账户一".to_string(), kind: "text".to_string(), value: "6212262527691924310".to_string(), options: vec![] },
        Field { name: "新账户二".to_string(), kind: "text".to_string(), value: "6212267060532620629".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B244".to_string(),
            business_code: "70039".to_string(),
            business_name: "多币种账户划转".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户在人民币、美元、欧元账户间划转资金。".to_string(),
            reference: vec![("transferNo".to_string(), "2026051764350324".to_string()), ("accountNumber".to_string(), "6228485882633972977".to_string()), ("usdAccount".to_string(), "6217001448998032506".to_string()), ("eurAccount".to_string(), "6217006871372712523".to_string()), ("amount".to_string(), "55935506".to_string())],
            fields: vec![
        Field { name: "划转流水号".to_string(), kind: "text".to_string(), value: "2026051764350324".to_string(), options: vec![] },
        Field { name: "人民币账户".to_string(), kind: "text".to_string(), value: "6228485882633972977".to_string(), options: vec![] },
        Field { name: "美元账户".to_string(), kind: "text".to_string(), value: "6217001448998032506".to_string(), options: vec![] },
        Field { name: "欧元账户".to_string(), kind: "text".to_string(), value: "6217006871372712523".to_string(), options: vec![] },
        Field { name: "划转金额".to_string(), kind: "text".to_string(), value: "55935506".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B245".to_string(),
            business_code: "70040".to_string(),
            business_name: "多币种账户划转".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户在人民币、美元、欧元账户间划转资金。".to_string(),
            reference: vec![("transferNo".to_string(), "2026062361229459".to_string()), ("accountNumber".to_string(), "6222029343919574041".to_string()), ("usdAccount".to_string(), "6216617019206816523".to_string()), ("eurAccount".to_string(), "6226212571229184923".to_string()), ("amount".to_string(), "87311935".to_string())],
            fields: vec![
        Field { name: "划转流水号".to_string(), kind: "text".to_string(), value: "2026062361229459".to_string(), options: vec![] },
        Field { name: "人民币账户".to_string(), kind: "text".to_string(), value: "6222029343919574041".to_string(), options: vec![] },
        Field { name: "美元账户".to_string(), kind: "text".to_string(), value: "6216617019206816523".to_string(), options: vec![] },
        Field { name: "欧元账户".to_string(), kind: "text".to_string(), value: "6226212571229184923".to_string(), options: vec![] },
        Field { name: "划转金额".to_string(), kind: "text".to_string(), value: "87311935".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B246".to_string(),
            business_code: "70041".to_string(),
            business_name: "多账户利息入账".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "批量向多个账户入账利息。".to_string(),
            reference: vec![("batchId".to_string(), "2026120168586225".to_string()), ("accountNumber".to_string(), "6222028537483613157".to_string()), ("accountNumber2".to_string(), "6226218145409846108".to_string()), ("accountNumber3".to_string(), "6226219279081683353".to_string()), ("totalAmount".to_string(), "53477078".to_string())],
            fields: vec![
        Field { name: "入账批次号".to_string(), kind: "text".to_string(), value: "2026120168586225".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6222028537483613157".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6226218145409846108".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6226219279081683353".to_string(), options: vec![] },
        Field { name: "利息总额".to_string(), kind: "text".to_string(), value: "53477078".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B247".to_string(),
            business_code: "70042".to_string(),
            business_name: "多账户利息入账".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "批量向多个账户入账利息。".to_string(),
            reference: vec![("batchId".to_string(), "2026082430519032".to_string()), ("accountNumber".to_string(), "6228486651645391628".to_string()), ("accountNumber2".to_string(), "6217004055297860144".to_string()), ("accountNumber3".to_string(), "6216616408243324826".to_string()), ("totalAmount".to_string(), "70930750".to_string())],
            fields: vec![
        Field { name: "入账批次号".to_string(), kind: "text".to_string(), value: "2026082430519032".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6228486651645391628".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6217004055297860144".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6216616408243324826".to_string(), options: vec![] },
        Field { name: "利息总额".to_string(), kind: "text".to_string(), value: "70930750".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B248".to_string(),
            business_code: "70043".to_string(),
            business_name: "多账户理财申购".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户使用多个账户申购理财产品。".to_string(),
            reference: vec![("purchaseNo".to_string(), "2026080511340423".to_string()), ("accountNumber".to_string(), "6212260795604450374".to_string()), ("accountNumber2".to_string(), "6222028615553208056".to_string()), ("totalAmount".to_string(), "76213893".to_string())],
            fields: vec![
        Field { name: "申购流水号".to_string(), kind: "text".to_string(), value: "2026080511340423".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6212260795604450374".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6222028615553208056".to_string(), options: vec![] },
        Field { name: "申购总额".to_string(), kind: "text".to_string(), value: "76213893".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B249".to_string(),
            business_code: "70044".to_string(),
            business_name: "多账户理财申购".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户使用多个账户申购理财产品。".to_string(),
            reference: vec![("purchaseNo".to_string(), "2026091824106162".to_string()), ("accountNumber".to_string(), "6228483532445100455".to_string()), ("accountNumber2".to_string(), "6226219146194626696".to_string()), ("totalAmount".to_string(), "93835867".to_string())],
            fields: vec![
        Field { name: "申购流水号".to_string(), kind: "text".to_string(), value: "2026091824106162".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6228483532445100455".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6226219146194626696".to_string(), options: vec![] },
        Field { name: "申购总额".to_string(), kind: "text".to_string(), value: "93835867".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B250".to_string(),
            business_code: "70045".to_string(),
            business_name: "多账户保证金".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "为多个业务合约存入保证金。".to_string(),
            reference: vec![("batchId".to_string(), "2026090208032375".to_string()), ("marginAccount".to_string(), "6216612560985717775".to_string()), ("marginAccount2".to_string(), "6216617297106225603".to_string()), ("totalAmount".to_string(), "16252920".to_string())],
            fields: vec![
        Field { name: "保证金批次号".to_string(), kind: "text".to_string(), value: "2026090208032375".to_string(), options: vec![] },
        Field { name: "保证金账户一".to_string(), kind: "text".to_string(), value: "6216612560985717775".to_string(), options: vec![] },
        Field { name: "保证金账户二".to_string(), kind: "text".to_string(), value: "6216617297106225603".to_string(), options: vec![] },
        Field { name: "保证金总额".to_string(), kind: "text".to_string(), value: "16252920".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B251".to_string(),
            business_code: "70046".to_string(),
            business_name: "多账户保证金".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "为多个业务合约存入保证金。".to_string(),
            reference: vec![("batchId".to_string(), "2026050985335329".to_string()), ("marginAccount".to_string(), "6216610027400934817".to_string()), ("marginAccount2".to_string(), "6222022363970253886".to_string()), ("totalAmount".to_string(), "72137626".to_string())],
            fields: vec![
        Field { name: "保证金批次号".to_string(), kind: "text".to_string(), value: "2026050985335329".to_string(), options: vec![] },
        Field { name: "保证金账户一".to_string(), kind: "text".to_string(), value: "6216610027400934817".to_string(), options: vec![] },
        Field { name: "保证金账户二".to_string(), kind: "text".to_string(), value: "6222022363970253886".to_string(), options: vec![] },
        Field { name: "保证金总额".to_string(), kind: "text".to_string(), value: "72137626".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B252".to_string(),
            business_code: "70047".to_string(),
            business_name: "多账户转账复核".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "大额多账户转账需双人复核。".to_string(),
            reference: vec![("transactionId".to_string(), "2026080735880271".to_string()), ("fromAccount".to_string(), "6228483771847188375".to_string()), ("toAccount".to_string(), "6212269907008606615".to_string()), ("toAccount2".to_string(), "6226211613245276415".to_string()), ("checkAccount".to_string(), "6216614011360166269".to_string())],
            fields: vec![
        Field { name: "转账流水号".to_string(), kind: "text".to_string(), value: "2026080735880271".to_string(), options: vec![] },
        Field { name: "转出账户".to_string(), kind: "text".to_string(), value: "6228483771847188375".to_string(), options: vec![] },
        Field { name: "转入账户一".to_string(), kind: "text".to_string(), value: "6212269907008606615".to_string(), options: vec![] },
        Field { name: "转入账户二".to_string(), kind: "text".to_string(), value: "6226211613245276415".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6216614011360166269".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B253".to_string(),
            business_code: "70048".to_string(),
            business_name: "多账户转账复核".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "大额多账户转账需双人复核。".to_string(),
            reference: vec![("transactionId".to_string(), "2026031038419107".to_string()), ("fromAccount".to_string(), "6222021438618869607".to_string()), ("toAccount".to_string(), "6226211349016690183".to_string()), ("toAccount2".to_string(), "6212261760675186033".to_string()), ("checkAccount".to_string(), "6228489559707994626".to_string())],
            fields: vec![
        Field { name: "转账流水号".to_string(), kind: "text".to_string(), value: "2026031038419107".to_string(), options: vec![] },
        Field { name: "转出账户".to_string(), kind: "text".to_string(), value: "6222021438618869607".to_string(), options: vec![] },
        Field { name: "转入账户一".to_string(), kind: "text".to_string(), value: "6226211349016690183".to_string(), options: vec![] },
        Field { name: "转入账户二".to_string(), kind: "text".to_string(), value: "6212261760675186033".to_string(), options: vec![] },
        Field { name: "复核账号".to_string(), kind: "text".to_string(), value: "6228489559707994626".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B254".to_string(),
            business_code: "70049".to_string(),
            business_name: "多账户签约".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户一次性签约多个账户的电子银行服务。".to_string(),
            reference: vec![("batchId".to_string(), "2026031401193941".to_string()), ("accountNumber".to_string(), "6226213893375747983".to_string()), ("accountNumber2".to_string(), "6226214274594218206".to_string()), ("accountNumber3".to_string(), "6212267137681626746".to_string()), ("transactionId".to_string(), "2026080333837762".to_string())],
            fields: vec![
        Field { name: "签约批次号".to_string(), kind: "text".to_string(), value: "2026031401193941".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6226213893375747983".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6226214274594218206".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6212267137681626746".to_string(), options: vec![] },
        Field { name: "签约流水号".to_string(), kind: "text".to_string(), value: "2026080333837762".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B255".to_string(),
            business_code: "70050".to_string(),
            business_name: "多账户签约".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户一次性签约多个账户的电子银行服务。".to_string(),
            reference: vec![("batchId".to_string(), "2026032423909151".to_string()), ("accountNumber".to_string(), "6226215562746992689".to_string()), ("accountNumber2".to_string(), "6226214438932754731".to_string()), ("accountNumber3".to_string(), "6225759061634679353".to_string()), ("transactionId".to_string(), "2026092806671426".to_string())],
            fields: vec![
        Field { name: "签约批次号".to_string(), kind: "text".to_string(), value: "2026032423909151".to_string(), options: vec![] },
        Field { name: "账户一".to_string(), kind: "text".to_string(), value: "6226215562746992689".to_string(), options: vec![] },
        Field { name: "账户二".to_string(), kind: "text".to_string(), value: "6226214438932754731".to_string(), options: vec![] },
        Field { name: "账户三".to_string(), kind: "text".to_string(), value: "6225759061634679353".to_string(), options: vec![] },
        Field { name: "签约流水号".to_string(), kind: "text".to_string(), value: "2026092806671426".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B256".to_string(),
            business_code: "70051".to_string(),
            business_name: "多账户外汇买卖".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户使用多个账户办理外汇买卖。".to_string(),
            reference: vec![("transactionId".to_string(), "2026031758912818".to_string()), ("accountNumber".to_string(), "6216619101541201716".to_string()), ("usdAccount".to_string(), "6217007091523703888".to_string()), ("transactionAmount".to_string(), "87780971".to_string())],
            fields: vec![
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "2026031758912818".to_string(), options: vec![] },
        Field { name: "人民币账户".to_string(), kind: "text".to_string(), value: "6216619101541201716".to_string(), options: vec![] },
        Field { name: "美元账户".to_string(), kind: "text".to_string(), value: "6217007091523703888".to_string(), options: vec![] },
        Field { name: "交易金额".to_string(), kind: "text".to_string(), value: "87780971".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B257".to_string(),
            business_code: "70052".to_string(),
            business_name: "多账户外汇买卖".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户使用多个账户办理外汇买卖。".to_string(),
            reference: vec![("transactionId".to_string(), "2026070108875498".to_string()), ("accountNumber".to_string(), "6228480497790006504".to_string()), ("usdAccount".to_string(), "6226215098931055933".to_string()), ("transactionAmount".to_string(), "25183045".to_string())],
            fields: vec![
        Field { name: "交易流水号".to_string(), kind: "text".to_string(), value: "2026070108875498".to_string(), options: vec![] },
        Field { name: "人民币账户".to_string(), kind: "text".to_string(), value: "6228480497790006504".to_string(), options: vec![] },
        Field { name: "美元账户".to_string(), kind: "text".to_string(), value: "6226215098931055933".to_string(), options: vec![] },
        Field { name: "交易金额".to_string(), kind: "text".to_string(), value: "25183045".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B258".to_string(),
            business_code: "70053".to_string(),
            business_name: "多账户质押".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户以多个账户资金质押融资。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026051885990100".to_string()), ("pledgeAccount".to_string(), "6217009762604220749".to_string()), ("pledgeAccount2".to_string(), "6226215697746686269".to_string()), ("amount".to_string(), "56447948".to_string())],
            fields: vec![
        Field { name: "质押流水号".to_string(), kind: "text".to_string(), value: "2026051885990100".to_string(), options: vec![] },
        Field { name: "质押账户一".to_string(), kind: "text".to_string(), value: "6217009762604220749".to_string(), options: vec![] },
        Field { name: "质押账户二".to_string(), kind: "text".to_string(), value: "6226215697746686269".to_string(), options: vec![] },
        Field { name: "质押金额".to_string(), kind: "text".to_string(), value: "56447948".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B259".to_string(),
            business_code: "70054".to_string(),
            business_name: "多账户质押".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "客户以多个账户资金质押融资。".to_string(),
            reference: vec![("voucherNo".to_string(), "2026040395593807".to_string()), ("pledgeAccount".to_string(), "6217007007682790136".to_string()), ("pledgeAccount2".to_string(), "6212261268138599719".to_string()), ("amount".to_string(), "26213668".to_string())],
            fields: vec![
        Field { name: "质押流水号".to_string(), kind: "text".to_string(), value: "2026040395593807".to_string(), options: vec![] },
        Field { name: "质押账户一".to_string(), kind: "text".to_string(), value: "6217007007682790136".to_string(), options: vec![] },
        Field { name: "质押账户二".to_string(), kind: "text".to_string(), value: "6212261268138599719".to_string(), options: vec![] },
        Field { name: "质押金额".to_string(), kind: "text".to_string(), value: "26213668".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B260".to_string(),
            business_code: "70055".to_string(),
            business_name: "多账户代发补贴".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "单位批量代发补贴至多账户。".to_string(),
            reference: vec![("batchId".to_string(), "2026100293949109".to_string()), ("companyAccount".to_string(), "3100588704127127694".to_string()), ("staffAccount".to_string(), "6222027746091512187".to_string()), ("staffAccount2".to_string(), "6226219894843895424".to_string()), ("totalAmount".to_string(), "54095033".to_string())],
            fields: vec![
        Field { name: "代发批次号".to_string(), kind: "text".to_string(), value: "2026100293949109".to_string(), options: vec![] },
        Field { name: "单位账户".to_string(), kind: "text".to_string(), value: "3100588704127127694".to_string(), options: vec![] },
        Field { name: "补贴账户一".to_string(), kind: "text".to_string(), value: "6222027746091512187".to_string(), options: vec![] },
        Field { name: "补贴账户二".to_string(), kind: "text".to_string(), value: "6226219894843895424".to_string(), options: vec![] },
        Field { name: "代发总额".to_string(), kind: "text".to_string(), value: "54095033".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B261".to_string(),
            business_code: "70056".to_string(),
            business_name: "多账户代发补贴".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "单位批量代发补贴至多账户。".to_string(),
            reference: vec![("batchId".to_string(), "2026110476604304".to_string()), ("companyAccount".to_string(), "0201828325063940477".to_string()), ("staffAccount".to_string(), "6212265996754576076".to_string()), ("staffAccount2".to_string(), "6212263418622454776".to_string()), ("totalAmount".to_string(), "93243893".to_string())],
            fields: vec![
        Field { name: "代发批次号".to_string(), kind: "text".to_string(), value: "2026110476604304".to_string(), options: vec![] },
        Field { name: "单位账户".to_string(), kind: "text".to_string(), value: "0201828325063940477".to_string(), options: vec![] },
        Field { name: "补贴账户一".to_string(), kind: "text".to_string(), value: "6212265996754576076".to_string(), options: vec![] },
        Field { name: "补贴账户二".to_string(), kind: "text".to_string(), value: "6212263418622454776".to_string(), options: vec![] },
        Field { name: "代发总额".to_string(), kind: "text".to_string(), value: "93243893".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B262".to_string(),
            business_code: "70057".to_string(),
            business_name: "多账户挂账处理".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多个账户的挂账款项统一处理。".to_string(),
            reference: vec![("suspenseNo".to_string(), "2026062771405829".to_string()), ("accountNumber".to_string(), "6228482270832901547".to_string()), ("accountNumber2".to_string(), "6225754287006005480".to_string()), ("amount".to_string(), "45382612".to_string())],
            fields: vec![
        Field { name: "挂账流水号".to_string(), kind: "text".to_string(), value: "2026062771405829".to_string(), options: vec![] },
        Field { name: "挂账账户一".to_string(), kind: "text".to_string(), value: "6228482270832901547".to_string(), options: vec![] },
        Field { name: "挂账账户二".to_string(), kind: "text".to_string(), value: "6225754287006005480".to_string(), options: vec![] },
        Field { name: "挂账金额".to_string(), kind: "text".to_string(), value: "45382612".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B263".to_string(),
            business_code: "70058".to_string(),
            business_name: "多账户挂账处理".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "多个账户的挂账款项统一处理。".to_string(),
            reference: vec![("suspenseNo".to_string(), "2026120946282907".to_string()), ("accountNumber".to_string(), "6217003923770971939".to_string()), ("accountNumber2".to_string(), "6217006087965570752".to_string()), ("amount".to_string(), "83720648".to_string())],
            fields: vec![
        Field { name: "挂账流水号".to_string(), kind: "text".to_string(), value: "2026120946282907".to_string(), options: vec![] },
        Field { name: "挂账账户一".to_string(), kind: "text".to_string(), value: "6217003923770971939".to_string(), options: vec![] },
        Field { name: "挂账账户二".to_string(), kind: "text".to_string(), value: "6217006087965570752".to_string(), options: vec![] },
        Field { name: "挂账金额".to_string(), kind: "text".to_string(), value: "83720648".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B264".to_string(),
            business_code: "70059".to_string(),
            business_name: "多账户止付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据止付通知对多个账户办理止付。".to_string(),
            reference: vec![("stopPayNo".to_string(), "2026062438172613".to_string()), ("accountNumber".to_string(), "6212268325764666478".to_string()), ("accountNumber2".to_string(), "6228483299060087009".to_string()), ("accountNumber3".to_string(), "6212268970280144276".to_string())],
            fields: vec![
        Field { name: "止付编号".to_string(), kind: "text".to_string(), value: "2026062438172613".to_string(), options: vec![] },
        Field { name: "止付账户一".to_string(), kind: "text".to_string(), value: "6212268325764666478".to_string(), options: vec![] },
        Field { name: "止付账户二".to_string(), kind: "text".to_string(), value: "6228483299060087009".to_string(), options: vec![] },
        Field { name: "止付账户三".to_string(), kind: "text".to_string(), value: "6212268970280144276".to_string(), options: vec![] }
            ],
        },
        Question {
            id: "B265".to_string(),
            business_code: "70060".to_string(),
            business_name: "多账户止付".to_string(),
            category: "高级业务".to_string(),
            difficulty: "高级".to_string(),
            description: "根据止付通知对多个账户办理止付。".to_string(),
            reference: vec![("stopPayNo".to_string(), "2026121418190116".to_string()), ("accountNumber".to_string(), "6212268839989220689".to_string()), ("accountNumber2".to_string(), "6217005830802177450".to_string()), ("accountNumber3".to_string(), "6217003992851015833".to_string())],
            fields: vec![
        Field { name: "止付编号".to_string(), kind: "text".to_string(), value: "2026121418190116".to_string(), options: vec![] },
        Field { name: "止付账户一".to_string(), kind: "text".to_string(), value: "6212268839989220689".to_string(), options: vec![] },
        Field { name: "止付账户二".to_string(), kind: "text".to_string(), value: "6217005830802177450".to_string(), options: vec![] },
        Field { name: "止付账户三".to_string(), kind: "text".to_string(), value: "6217003992851015833".to_string(), options: vec![] }
            ],
        },
    ]
});
