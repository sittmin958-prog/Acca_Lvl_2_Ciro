// Chapter 1, 2, 3 Full Burmese Curriculum + Real-World Examples + Comics/Memes + Quizzes
// နောက်ထပ် Chapter 4, 5, 6... ထပ်ထည့်ချင်တိုင်း ဒီ LESSONS_DATA array ထဲမှာ ဆက်ထည့်သွားရုံပါပဲ။
const LESSONS_DATA = [
  {
    id: "chapter-1",
    chapterNumber: 1,
    title: "Chapter 1: Basic Bookkeeping Procedure",
    subtitle: "စီးပွားရေးလုပ်ငန်း၊ စာရင်းကိုင်အခြေခံနှင့် ဘောက်ချာစာရွက်စာတမ်းများ (Pages 2–12)",
    sections: [
      {
        heading: "1.1.1 စီးပွားရေးလုပ်ငန်းနှင့် အမြတ် (What is a Business & Profit?)",
        content: "စီးပွားရေးလုပ်ငန်း (Business) ဆိုသည်မှာ ပိုင်ရှင်အတွက် အမြတ်အစွန်း (Profit) ရရှိစေရန် ရည်ရွယ်ဖွဲ့စည်းထားသော အဖွဲ့အစည်းဖြစ်သည်။ အမြတ် (Profit) ဆိုသည်မှာ လုပ်ငန်း၏ ဝင်ငွေ (Income) နှင့် ကုန်ကျစရိတ် (Expenses) တို့၏ ခြားနားချက်ဖြစ်သည်။",
        formula: "Profit (အမြတ်) = Income (ဝင်ငွေ) − Expenses (ကုန်ကျစရိတ်)",
        example: "ဥပမာ - မမိုး၏ အထည်ဆိုင်သည် တစ်လအတွင်း အင်္ကျီရောင်းရငွေ (Income) ၅၀ သိန်း ရရှိပြီး ဆိုင်ခန်းငှားခ၊ မီးဖိုးနှင့် ဝန်ထမ်းလစာ (Expenses) စုစုပေါင်း ၃၅ သိန်း ကုန်ကျပါက အသားတင်အမြတ် (Profit) ၁၅ သိန်း ရရှိပါသည်။"
      },
      {
        heading: "1.1.2 ပိုင်ဆိုင်မှုနှင့် Business Entity Concept (Capital & Drawings)",
        content: "တစ်ဦးတည်းပိုင်လုပ်ငန်း (Sole Trader) တွင် ဥပဒေအရ ပိုင်ရှင်နှင့် လုပ်ငန်းသည် တစ်သားတည်းဖြစ်သော်လည်း စာရင်းကိုင်ပညာ (Accounting) အရ လုပ်ငန်းနှင့် ပိုင်ရှင်၏ ကိုယ်ရေးကိုယ်တာ အသုံးစရိတ်များကို လုံးဝ သီးခြားစီ ခွဲခြားမှတ်တမ်းတင်ရပါသည်။",
        bullets: [
          "Capital (အရင်းအနှီး): ပိုင်ရှင်မှ လုပ်ငန်းစတင်ရန် သို့မဟုတ် တိုးချဲ့ရန် လုပ်ငန်းထဲသို့ ထည့်ဝင်သော ငွေသား သို့မဟုတ် ပိုင်ဆိုင်မှု (Assets) များ။",
          "Drawings (ထုတ်ယူသုံးစွဲခြင်း): ပိုင်ရှင်မှ မိမိကိုယ်ရေးကိုယ်တာအတွက် လုပ်ငန်းထဲမှ ငွေသား သို့မဟုတ် ကုန်ပစ္စည်းများ ပြန်လည်ထုတ်ယူသုံးစွဲခြင်း။ (လုပ်ငန်း Expense ထဲ လုံးဝ မထည့်ရပါ)"
        ],
        example: "ဥပမာ - ဆိုင်ရှင် ဦးမောင်က ဆိုင်ငွေထဲမှ ၃ သိန်းယူပြီး သူ့သား ကျောင်းလခ သွင်းလိုက်ပါက ဆိုင်၏ Expense စာရင်းထဲ မထည့်ရဘဲ Drawings စာရင်းထဲတွင်သာ မှတ်တမ်းတင်ရပါမည်။"
      },
      {
        heading: "1.1.3 Bookkeeping နှင့် Accounting ကွာခြားချက်",
        content: "စာရင်းသွင်းခြင်း (Bookkeeping) နှင့် စာရင်းကိုင်ပညာ (Accounting) သည် အဆင့်ဆင့် ချိတ်ဆက်နေသော လုပ်ငန်းစဉ်များ ဖြစ်သည်။",
        bullets: [
          "Bookkeeping: နေ့စဉ် ဖြစ်ပွားသော အရောင်းအဝယ် ဘောက်ချာများကို စနစ်တကျ တိတိကျကျ မှတ်တမ်းတင်ခြင်း (စာရေးမ အလုပ်)။",
          "Accounting: Bookkeeper မှတ်တမ်းတင်ထားသော အချက်အလက်များကို အသုံးပြု၍ နှစ်ချုပ်စာရင်းများ (Statement of Profit or Loss နှင့် Statement of Financial Position) ရေးဆွဲခြင်း (Accountant အလုပ်)။"
        ]
      },
      {
        heading: "1.1.4 & 1.1.5 စာရင်းပြုစုပုံ အဆင့် (၅) ဆင့် နှင့် အသုံးပြုသူ (၄) ဦး",
        content: "စာရင်းအချက်အလက်များသည် Business Transactions → Financial Documents → Computerised Accounting System / General Ledger → Trial Balance → Financial Statements ဟူ၍ အဆင့် (၅) ဆင့်ဖြင့် စီးဆင်းပါသည်။",
        bullets: [
          "Tax Authorities (အခွန်ဦးစီးဌာန): လုပ်ငန်းမှ ဝင်ငွေခွန်နှင့် အရောင်းခွန် မှန်ကန်စွာ ပေးဆောင်ခြင်း ရှိ/မရှိ စစ်ဆေးရန်။",
          "Future Investors (ရင်းနှီးမြှုပ်နှံမည့်သူများ): လုပ်ငန်း အမြတ်အစွန်း ကောင်း/မကောင်း ကြည့်ရှုပြီး ငွေထည့်ဝင်ရန်။",
          "Bank Managers (ဘဏ်မန်နေဂျာများ): ချေးငွေ (Bank Loan) ထုတ်ပေးသင့်/မသင့် ဆုံးဖြတ်ရန်။",
          "Suppliers (ကုန်ပစ္စည်းပေးသွင်းသူများ): အကြွေးစနစ် (Credit Account) ဖြင့် ကုန်ပစ္စည်း ပေးသင့်/မသင့် စစ်ဆေးရန်။"
        ]
      },
      {
        heading: "1.2 & 1.3 အရောင်းအဝယ် အမျိုးအစား (၈) မျိုး နှင့် ဘောက်ချာစာရွက်စာတမ်း (၁၁) မျိုး",
        content: "စာရင်းသွင်းမှုတိုင်းတွင် ခိုင်လုံသော အထောက်အထား စာရွက်စာတမ်း (Source Documents) ရှိရပါမည်။",
        bullets: [
          "1. Quotation: ရောင်းသူမှ ဈေးနှုန်းအသေးစိတ် ဖော်ပြပေးပို့သော ဈေးနှုန်းကမ်းလှမ်းလွှာ။",
          "2. Purchase Order (PO): ဝယ်သူမှ မှာယူလိုသည့် ပစ္စည်းစာရင်း ရေးသားပေးပို့သော အမှာစာ။",
          "3. Delivery Note: ကုန်ပစ္စည်း ပို့ဆောင်ရာတွင် တစ်ပါတည်း ပါရှိပြီး ဝယ်သူက လက်ခံရရှိကြောင်း လက်မှတ်ထိုးပေးရသည့် စာရွက်။",
          "4. Goods Received Note (GRN): ဝယ်သူဘက်မှ မှာထားသည့်အတိုင်း အစုံအလင် ရောက်/မရောက် စစ်ဆေးမှတ်တမ်းတင်သည့် အတွင်းရေးစာရွက်။",
          "5. Invoice: အကြွေးဝယ်ယူ/ရောင်းချမှုအတွက် ရက်စွဲ၊ အရေအတွက်၊ ဈေးနှုန်းနှင့် ငွေပေးချေရမည့် ရက်သတ်မှတ်ချက် (Credit Term) ပါဝင်သော တရားဝင် ငွေတောင်းခံလွှာ။",
          "6. Credit Note: ပစ္စည်းပျက်စီး/မှားယွင်း၍ ပြန်ပို့သည့်အခါ ရောင်းသူ (Supplier) မှ မူလ Invoice တန်ဖိုးကို လျှော့ပေးကြောင်း ထုတ်ပေးသည့် စာရွက်။",
          "7. Debit Note: ပစ္စည်းပျက်စီး၍ ဈေးလျှော့ပေးရန် (Credit Note ထုတ်ပေးရန်) ဝယ်သူ (Customer) ဘက်မှ တောင်းဆိုသည့် စာရွက်။",
          "8. Statement of Account: လကုန်ချိန်တွင် ရောင်းသူမှ ဝယ်သူထံ တစ်လအတွင်း အရောင်းအဝယ်နှင့် လက်ကျန်အကြွေးစာရင်း ပေးပို့သော လချုပ်ရှင်းတမ်း။",
          "9. Remittance Advice: ဝယ်သူမှ ငွေပေးချေပြီးကြောင်း ရောင်းသူထံ အကြောင်းကြားပေးပို့သည့် စာရွက်။",
          "10. Cheque: ဘဏ်မှတစ်ဆင့် ငွေလွှဲပေးချေရန် ရေးသားထုတ်ပေးသော ချက်လက်မှတ်။",
          "11. Petty Cash Voucher: အသေးသုံးငွေသေတ္တာ (Petty Cash Tin) ထဲမှ ငွေထုတ်သုံးမှုကို မှတ်တမ်းတင်သည့် ဘောက်ချာ။"
        ]
      },
      {
        heading: "2.1 Cash vs Credit Transactions နှင့် Books of Prime Entry (၇) အုပ်",
        content: "လက်ငင်းငွေချေ (Cash) နှင့် အကြွေး (Credit) အရောင်းအဝယ်များကို အောက်ပါ ကနဦးစာရင်းစာအုပ် (Books of Prime Entry) ၇ အုပ်တွင် စတင်မှတ်တမ်းတင်ရပါသည်။",
        bullets: [
          "1. Sales Day Book (Sales Journal): အကြွေးရောင်းချမှု (Credit Sales) များအတွက်",
          "2. Purchases Day Book (Purchases Journal): အကြွေးဝယ်ယူမှု (Credit Purchases) များအတွက်",
          "3. Returns Inwards Journal (Sales Returns Book): ဖောက်သည်မှ ပစ္စည်းပြန်ပို့ခြင်း (Sales Returns) အတွက်",
          "4. Returns Outwards Journal (Purchases Returns Book): Supplier ထံ ပစ္စည်းပြန်ပို့ခြင်း (Purchase Returns) အတွက်",
          "5. Cash Book: ငွေသားနှင့် ဘဏ် အဝင်/အထွက် အားလုံးအတွက်",
          "6. Petty Cash Book: အသေးသုံးငွေ အသုံးစရိတ်များအတွက်",
          "7. General Journal: အထက်ပါ စာအုပ်များတွင် မပါဝင်သော အခြားစာရင်းညှိနှိုင်းမှုများအတွက်"
        ],
        example: "လေ့ကျင့်ခန်း တွက်ချက်မှု ဥပမာ (Page 11 Q1): K Devine ထံ List Price $320 တန် ပစ္စည်းကို 10% Trade Discount ပေးပြီး အကြွေးရောင်းလျှင် Trade Discount $32 ကို နှုတ်ပြီး အသားတင် $288 ကိုသာ Sales Day Book တွင် သွင်းရပါမည်။"
      }
    ],
    panels: [
      { id: "ch1-comic-1", type: "comic", title: "ကာတွန်း (၁) - စီးပွားရေးနှင့် အမြတ် (Profit)", caption: "Profit = Income − Expenses (ဝင်ငွေထဲမှ ကုန်ကျစရိတ် နှုတ်လျှင် အမြတ်ရသည်)" },
      { id: "ch1-comic-2", type: "comic", title: "ကာတွန်း (၂) - Business Entity Concept", caption: "ပိုင်ရှင်၏ ကိုယ်ရေးကိုယ်တာ အသုံးစရိတ်ကို Drawings ဟုသာ သီးသန့်မှတ်ရမည်။" },
      { id: "ch1-meme-1", type: "meme", title: "Meme (၁) - Personal Expenses vs Drawings", caption: "ဆိုင်ပိုက်ဆံ ယူသုံးတိုင်း Expense ထဲ မထည့်ပါနဲ့၊ Drawings ထဲ ထည့်ပါ!" },
      { id: "ch1-meme-2", type: "meme", title: "Meme (၂) - Debit Note vs Credit Note", caption: "Customer က Debit Note တောင်းတယ်၊ Supplier က Credit Note ပြန်ပေးတယ်။" }
    ],
    tasks: [
      {
        id: "ch1-q1",
        question: "ဆိုင်ပိုင်ရှင် ဦးမောင်က သူ့မိသားစု ခရီးသွားဖို့ ဆိုင်ပိုက်ဆံထဲက $500 ထုတ်သုံးလိုက်ပါတယ်။ ဒါကို ဘယ်လို မှတ်တမ်းတင်ရမလဲ?",
        options: ["ဆိုင်ရဲ့ Travelling Expense ထဲ ထည့်မည်", "Drawings အဖြစ် သီးသန့် မှတ်တမ်းတင်မည်", "စာရင်းထဲ လုံးဝ ထည့်မရေးဘဲ ထားမည်"],
        correctAnswer: 1,
        explanation: "Business Entity Concept အရ ပိုင်ရှင်၏ ကိုယ်ရေးကိုယ်တာ ထုတ်ယူသုံးစွဲမှု မှန်သမျှကို Drawings အဖြစ် သီးသန့်မှတ်တမ်းတင်ရပါသည်။"
      },
      {
        id: "ch1-q2",
        question: "ပစ္စည်းပျက်စီးနေလို့ ဝယ်သူ (Customer) ဘက်က ရောင်းသူ (Supplier) ဆီ ဈေးလျှော့ပေးဖို့ တောင်းဆိုတဲ့အခါ ဘာစာရွက် ထုတ်ပေးရသလဲ?",
        options: ["Credit Note", "Debit Note", "Remittance Advice", "Delivery Note"],
        correctAnswer: 1,
        explanation: "Customer ဘက်မှ စတင်တောင်းဆိုသော စာရွက်မှာ Debit Note ဖြစ်ပြီး Supplier ဘက်မှ အတည်ပြု ပြန်ထုတ်ပေးသည်မှာ Credit Note ဖြစ်ပါသည်။"
      },
      {
        id: "ch1-q3",
        question: "List price $320 တန် ကုန်ပစ္စည်းကို 10% Trade Discount ပေးပြီး အကြွေးရောင်းလိုက်ပါက Sales Day Book တွင် မည်မျှ သွင်းရမည်နည်း?",
        options: ["$320", "$288", "$352"],
        correctAnswer: 1,
        explanation: "$320 − ($320 × 10%) = $288 ဖြစ်ပါသည်။ Trade Discount ကို နှုတ်ပြီးသား အသားတင်တန်ဖိုးကိုသာ စာရင်းသွင်းရပါသည်။"
      },
      {
        id: "ch1-q4",
        question: "အကြွေးဝယ်ယူမှု (Credit Purchases) များကို မည်သည့် Book of Prime Entry တွင် စတင်မှတ်တမ်းတင်သနည်း?",
        options: ["Cash Book", "Purchases Day Book", "General Journal"],
        correctAnswer: 1,
        explanation: "အကြွေးဝယ်ယူမှု မှန်သမျှကို Purchases Day Book (Purchases Journal) တွင် စတင်မှတ်တမ်းတင်ရပါသည်။"
      }
    ]
  },
  {
    id: "chapter-2",
    chapterNumber: 2,
    title: "Chapter 2: Double Entry Bookkeeping",
    subtitle: "နှစ်ထပ်စာရင်းသွင်းစနစ်၊ ဂျာနယ်စာရင်းသွင်းခြင်းနှင့် Trial Balance (Pages 13–19)",
    sections: [
      {
        heading: "1.1 Double-Entry Bookkeeping (နှစ်ထပ်စာရင်းသွင်းစနစ် အခြေခံ)",
        content: "စီးပွားရေး အရောင်းအဝယ် (Financial Transaction) တစ်ခု ဖြစ်ပွားတိုင်း စာရင်းခေါင်းစဉ် အနည်းဆုံး ၂ ခုအပေါ် သက်ရောက်မှု ရှိပါသည်။ တစ်ဖက်တွင် Debit (Dr) သွင်းလျှင် အခြားတစ်ဖက်တွင် တန်ဖိုးတူ Credit (Cr) သွင်းရပြီး အချိန်တိုင်း Total Debit = Total Credit ဖြစ်နေရပါမည်။",
        formula: "Total Debit Value (Dr) = Total Credit Value (Cr)",
        example: "ဥပမာ - လုပ်ငန်းသုံး ကားတစ်စီးကို ငွေသားဖြင့် ဝယ်လိုက်ပါက ကား (Delivery Vehicle Asset) တိုးလာ၍ Dr. Delivery Vehicle သွင်းရပြီး၊ ငွေသား (Cash Asset) လျော့သွား၍ Cr. Cash သွင်းရပါသည်။"
      },
      {
        heading: "Rules of Journal Entry Posting (DEAD CLIC အလွယ်မှတ်နည်း)",
        content: "မည်သည့်စာရင်း တိုးလာလျှင် Debit သွင်းရမည်၊ မည်သည့်စာရင်း တိုးလာလျှင် Credit သွင်းရမည်ကို အောက်ပါ ဇယားဖြင့် အလွယ်တကူ မှတ်သားနိုင်ပါသည်။",
        bullets: [
          "DEBIT (Dr) တိုးလာရင် သွင်းရမည့် စာရင်းများ (DEAD): Drawings (ထုတ်သုံးငွေ)၊ Expenses (ကုန်ကျစရိတ်)၊ Assets (ပိုင်ဆိုင်မှု)၊ Debtors/Receivables (ရရန်ရှိသူ)",
          "CREDIT (Cr) တိုးလာရင် သွင်းရမည့် စာရင်းများ (CLIC): Capital (အရင်းအနှီး)၊ Liabilities (ပေးရန်တာဝန်)၊ Income/Sales (ဝင်ငွေ)၊ Creditors/Payables (ပေးရန်ရှိသူ)",
          "မှတ်ချက် - အထက်ပါ စာရင်းများ လျော့နည်းသွားပါက ပြောင်းပြန်ဘက် (Opposite side) တွင် စာရင်းသွင်းရပါမည်။"
        ]
      },
      {
        heading: "1.2 Example 3: လက်တွေ့ Journal Entries ဥပမာ (၄) ခု (Pages 14–15)",
        content: "စာရင်းသွင်းပုံ အဆင့်ဆင့်ကို အောက်ပါ ဥပမာ ၄ ခုဖြင့် လေ့လာပါ-",
        bullets: [
          "Transaction 1: ပိုင်ရှင်မှ လုပ်ငန်းဘဏ်အကောင့်ထဲသို့ $20,000 အရင်းအနှီး ထည့်ဝင်ခြင်း → Dr. Bank (Asset +) $20,000 / Cr. Capital (Capital +) $20,000",
          "Transaction 2: ဆိုင်သုံး ပရိဘောဂ $1,500 ဖိုးကို ဘဏ်မှ ငွေပေးချေ ဝယ်ယူခြင်း → Dr. Furniture (Asset +) $1,500 / Cr. Bank (Asset -) $1,500",
          "Transaction 3: ပြန်ရောင်းရန် ဂါဝန် $700 ဖိုးကို Supplier ထံမှ ရက် ၃၀ အကြွေးဖြင့် ဝယ်ယူခြင်း → Dr. Purchases (Expense +) $700 / Cr. Payables (Liability +) $700",
          "Transaction 4: ဖောက်သည် Manisha ထံ ဂါဝန်များကို လက်ငင်းငွေသား $300 ဖြင့် ရောင်းချခြင်း → Dr. Cash (Asset +) $300 / Cr. Sales (Income +) $300"
        ]
      },
      {
        heading: "Activity 4 & Exercise အဖြေချုပ်များ (Pages 16–19)",
        content: "လေ့ကျင့်ခန်းများ ဖြေဆိုရာတွင် အသုံးပြုရမည့် အဓိက စာရင်းသွင်းပုံများ-",
        bullets: [
          "Paid insurance / wages / rent by cash: Dr. Insurance / Wages / Rent (Expense +) | Cr. Cash (Asset -)",
          "Rent / Commission received in cash: Dr. Cash (Asset +) | Cr. Rent / Commission Received (Income +)",
          "Goods returned from customer (B Perkins): Dr. Sales Returns / Returns Inwards | Cr. Receivables (B Perkins)",
          "Goods returned to supplier (J Reid): Dr. Payables (J Reid) | Cr. Purchases Returns / Returns Outwards",
          "Trial Balance (စမ်းသပ်ရှင်းတမ်း): Ledger တစ်ခုချင်းစီ၏ လက်ကျန် (Balance b/d) များကို စုစည်းပြီး Debit စုစုပေါင်းနှင့် Credit စုစုပေါင်း ကိုက်ညီမှု ရှိ/မရှိ စစ်ဆေးသော ဇယားဖြစ်သည်။"
        ]
      }
    ],
    panels: [
      { id: "ch2-comic-1", type: "comic", title: "ကာတွန်း - Double Entry နှစ်ဖက်ညီမျှခြင်း", caption: "ပစ္စည်းတစ်ခု ဝင်လာရင် (Dr)၊ ငွေသား သို့မဟုတ် အကြွေး တစ်ခုခု ပြန်ထွက်/တက် (Cr) ရပါတယ်။" },
      { id: "ch2-meme-1", type: "meme", title: "Meme - DEAD CLIC မှော်ဂါထာ", caption: "DEAD (Drawings, Expenses, Assets) တိုးရင် Debit၊ CLIC (Capital, Liabilities, Income) တိုးရင် Credit!" }
    ],
    tasks: [
      {
        id: "ch2-q1",
        question: "လုပ်ငန်းသုံး ပရိဘောဂ (Furniture) $1,500 ဖိုးကို ဘဏ်ချက်လက်မှတ်ဖြင့် ဝယ်ယူလိုက်ပါက မည်သို့ စာရင်းသွင်းရမည်နည်း?",
        options: ["Dr. Bank $1,500 / Cr. Furniture $1,500", "Dr. Furniture $1,500 / Cr. Bank $1,500", "Dr. Purchases $1,500 / Cr. Cash $1,500"],
        correctAnswer: 1,
        explanation: "Furniture (Asset) တိုးလာ၍ Debit သွင်းရပြီး Bank (Asset) လျော့သွား၍ Credit သွင်းရပါသည်။"
      },
      {
        id: "ch2-q2",
        question: "အကြွေးဝယ်ယူထားသော ဖောက်သည် B Perkins ထံမှ ကုန်ပစ္စည်းများ ပြန်လည်ပေးပို့လာပါက (Sales Returns) မည်သို့ စာရင်းသွင်းရမည်နည်း?",
        options: ["Dr. Sales Returns / Cr. Receivables (B Perkins)", "Dr. Receivables (B Perkins) / Cr. Sales Returns", "Dr. Purchases Returns / Cr. Payables"],
        correctAnswer: 0,
        explanation: "Sales Returns (Expense/Income reduction) တိုးလာ၍ Debit သွင်းပြီး ဖောက်သည်ထံမှ ရရန်ရှိငွေ (Receivables Asset) လျော့သွား၍ Credit သွင်းရပါသည်။"
      },
      {
        id: "ch2-q3",
        question: "DEAD CLIC စည်းမျဉ်းအရ အောက်ပါတို့အနက် မည်သည့်အရာ တိုးလာလျှင် Credit (Cr) ဘက်တွင် စာရင်းသွင်းရသနည်း?",
        options: ["Assets (ပိုင်ဆိုင်မှု)", "Expenses (ကုန်ကျစရိတ်)", "Liabilities (ပေးရန်တာဝန်)", "Drawings (ထုတ်သုံးငွေ)"],
        correctAnswer: 2,
        explanation: "CLIC (Capital, Liabilities, Income) တို့သည် တိုးလာပါက Credit (Cr) ဘက်တွင် စာရင်းသွင်းရပါသည်။"
      }
    ]
  },
  {
    id: "chapter-3",
    chapterNumber: 3,
    title: "Chapter 3: Cash Book & Discounts",
    subtitle: "ငွေသားစာအုပ်၊ Trade & Cash Discounts၊ ငွေပေးချေမှုနည်းလမ်းများနှင့် Contra Entry (Pages 19–28)",
    sections: [
      {
        heading: "3.1 Cash Book နှင့် Trade Discount vs Cash Discount",
        content: "Cash Book သည် လုပ်ငန်း၏ ငွေသား (Cash) နှင့် ဘဏ်အကောင့် (Bank) အဝင်အထွက်များကို မှတ်တမ်းတင်သော Book of Prime Entry ဖြစ်သလို General Ledger အဖြစ်လည်း တစ်ပါတည်း လုပ်ဆောင်ပါသည်။",
        bullets: [
          "Trade Discount (ကုန်သွယ်မှု လျှော့ဈေး): ပမာဏများများ ဝယ်ယူ၍ သို့မဟုတ် ဖောက်သည်ဖြစ်၍ မူလရောင်းဈေး (List Price) မှ တိုက်ရိုက်လျှော့ပေးခြင်း။ Ledger ထဲတွင် လုံးဝ စာရင်းမသွင်းရပါ။",
          "Cash / Settlement Discount (ငွေသား လျှော့ဈေး): သတ်မှတ်ရက်အတွင်း အကြွေးမြန်မြန် ပေးချေသည့်အတွက် လျှော့ပေးခြင်း။ Ledger ထဲတွင် မဖြစ်မနေ စာရင်းသွင်းရပါသည်။",
          "Discount Allowed (လျှော့ပေးငွေ): မိမိဖောက်သည် (Customer) ထံ လျှော့ပေးလိုက်ရသော ငွေ → လုပ်ငန်း၏ Expense (Dr) ဖြစ်သည်။",
          "Discount Received (လျှော့ရငွေ): မိမိအား Supplier မှ လျှော့ပေးလိုက်သော ငွေ → လုပ်ငန်း၏ Income (Cr) ဖြစ်သည်။"
        ],
        example: "ဥပမာ (Page 24 Q4) - List price $22,000 တန် ပစ္စည်းကို 10% Trade Discount နှင့် ရက် ၂၀ အတွင်း ဆပ်လျှင် 2% Cash Discount ပေးမည်ဆိုပါက: (က) ရက် ၂၀ ကျော်မှ ဆပ်လျှင် Trade Discount 10% သာ ရမည်ဖြစ်၍ $22,000 − $2,200 = $19,800 ပေးရပါမည်။ (ခ) ရက် ၂၀ အတွင်း ဆပ်လျှင် $19,800 အပေါ် 2% Cash Discount ($396) ထပ်ရမည်ဖြစ်၍ $19,800 − $396 = $19,404 သာ ပေးချေရပါမည်။"
      },
      {
        heading: "3.2 Methods of Payment (ငွေပေးချေမှု နည်းလမ်းများ - Page 20)",
        content: "လုပ်ငန်းများတွင် ငွေပေးချေရာ၌ အောက်ပါနည်းလမ်းများကို အသုံးပြုကြသည်-",
        bullets: [
          "Cash: ငွေစက္ကူနှင့် အကြွေစေ့များ (Notes and coins)",
          "Cheques: Bearer Cheque၊ Order Cheque၊ Crossed Cheque နှင့် Account Payee's Cheque (A/C Payee Only)",
          "Credit Card: ဘဏ်မှ ခွင့်ပြုထားသော အကြွေးပမာဏဖြင့် ဝယ်ယူပြီး လကုန်မှ ဘဏ်သို့ ပြန်ဆပ်ရသော ကတ်။",
          "Debit Card: မိမိဘဏ်အကောင့်ထဲရှိ လက်ကျန်ငွေထဲမှ ချက်ချင်း ဖြတ်တောက်ပေးချေသော ကတ်။",
          "Cheque Guarantee Card: ချက်လက်မှတ်တစ်စောင်အတွက် သတ်မှတ်ပမာဏအထိ ဘဏ်မှ ငွေပေးချေရန် အာမခံပေးထားသော ကတ်။",
          "Charge Card: Credit Card နှင့် တူသော်လည်း လစဉ် ကျသင့်ငွေအားလုံးကို အပြည့်အဝ (Full Balance) မဖြစ်မနေ ပြန်ဆပ်ရသော ကတ်။"
        ]
      },
      {
        heading: "3.3 Two-Column, Three-Column Cash Book နှင့် Contra Entry (C)",
        content: "Two-Column Cash Book တွင် Cash နှင့် Bank ကော်လံ ၂ ခုပါဝင်ပြီး၊ Three-Column Cash Book တွင် Discount Allowed (Dr ဘက်) နှင့် Discount Received (Cr ဘက်) ကော်လံများပါ ထပ်ပေါင်းပါဝင်ပါသည်။",
        bullets: [
          "Contra Entry (C): ဆိုင်ငွေသားကို ဘဏ်ထဲ သွင်းခြင်း (Dr. Bank / Cr. Cash) သို့မဟုတ် ဘဏ်ထဲမှ ငွေထုတ်၍ ဆိုင်သုံးငွေသား ထားခြင်း (Dr. Cash / Cr. Bank) ဖြစ်သည်။ Cash Book ၏ နှစ်ဖက်စလုံးတွင် သွင်းရပြီး Folio ကော်လံတွင် 'C' ဟု ရေးမှတ်ရသည်။",
          "Bank Overdraft: ဘဏ်လက်ကျန်ငွေထက် ပိုထုတ်သုံးထားပါက Credit (Cr) ဘက်တွင် Balance b/d အဖြစ် စတင်ရေးသွင်းရသည်။",
          "Cash Receipts & Cash Payments Books (Pages 26–28): Sales Tax (20%) ပါဝင်သော Gross Amount မှ Tax ခွဲထုတ်လိုပါက Gross × (20 / 120) ဖြင့် တွက်ချက်ရသည်။"
        ],
        example: "ဥပမာ (Page 27 Q8) - 20% Sales Tax အပါအဝင် Cash Sales $1,200 ရရှိပါက Net Sales = $1,200 × (100/120) = $1,000 ဖြစ်ပြီး Output Sales Tax = $1,200 × (20/120) = $200 ဖြစ်ပါသည်။"
      }
    ],
    panels: [
      { id: "ch3-comic-1", type: "comic", title: "ကာတွန်း - Trade Discount vs Cash Discount", caption: "Trade Discount ကို Ledger ထဲ မသွင်းရပါ၊ Cash Discount ကိုသာ သွင်းရပါမည်။" },
      { id: "ch3-meme-1", type: "meme", title: "Meme - Contra Entry (C)", caption: "ဘယ်ဘက်အိတ်ကပ်ထဲက ပိုက်ဆံ ညာဘက်အိတ်ကပ် ပြောင်းထည့်သလို Cash နဲ့ Bank ကြား ရွှေ့တာ Contra Entry ပါ!" }
    ],
    tasks: [
      {
        id: "ch3-q1",
        question: "List price $22,000 တန် ပစ္စည်းကို 10% Trade Discount နှင့် ရက် ၂၀ အတွင်း ဆပ်လျှင် 2% Cash Discount ပေးပါသည်။ ရက် ၂၀ အတွင်း ငွေချေပါက မည်မျှ ပေးရမည်နည်း?",
        options: ["$19,800", "$19,404", "$19,360"],
        correctAnswer: 1,
        explanation: "ဦးစွာ 10% Trade Discount နှုတ်လျှင် $19,800 ရပြီး၊ ထို $19,800 အပေါ် 2% Cash Discount ($396) ထပ်နှုတ်ပါက $19,404 ဖြစ်ပါသည်။"
      },
      {
        id: "ch3-q2",
        question: "ဆိုင်ငွေသား (Office Cash) ထဲမှ $120 ကို ဘဏ်အကောင့်ထဲသို့ သွားသွင်းလိုက်ပါက Three-Column Cash Book တွင် မည်သို့ သွင်းရမည်နည်း?",
        options: ["Dr. Bank $120 / Cr. Cash $120 (Contra Entry)", "Dr. Cash $120 / Cr. Bank $120 (Contra Entry)", "Dr. Capital $120 / Cr. Cash $120"],
        correctAnswer: 0,
        explanation: "ဘဏ်လက်ကျန် တိုးလာ၍ Dr. Bank $120 နှင့် ဆိုင်ငွေသား လျော့သွား၍ Cr. Cash $120 ကို Contra Entry (C) အဖြစ် သွင်းရပါသည်။"
      },
      {
        id: "ch3-q3",
        question: "လစဉ် ကျသင့်ငွေအားလုံးကို မဖြစ်မနေ အပြည့်အဝ (Full Balance) ပြန်လည်ပေးဆပ်ရသော ကတ်အမျိုးအစားမှာ မည်သည်နည်း?",
        options: ["Debit Card", "Credit Card", "Charge Card", "Cheque Guarantee Card"],
        correctAnswer: 2,
        explanation: "Charge Card သည် Credit Card နှင့် ဆင်တူသော်လည်း လစဉ် လက်ကျန်ငွေအားလုံးကို အပြည့်အဝ ပြန်ဆပ်ရပါသည်။"
      },
      {
        id: "ch3-q4",
        question: "20% Sales Tax အပါအဝင် (Tax Inclusive) လက်ငင်းအရောင်း $1,200 တွင် Sales Tax ပမာဏ မည်မျှ ပါဝင်သနည်း?",
        options: ["$240", "$200", "$1,000"],
        correctAnswer: 1,
        explanation: "$1,200 × (20 / 120) = $200 ဖြစ်ပြီး အသားတင် အရောင်းတန်ဖိုး (Net Sales) မှာ $1,000 ဖြစ်ပါသည်။"
      }
    ]
  }
];
