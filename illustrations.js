// Custom SVG Comic Panels & Memes for U Mg & Sa-yay-ma
function getIllustrationSVG(id) {
  const wrap = (bg, content) => `
    <svg viewBox="0 0 600 320" class="w-full h-auto rounded-2xl border border-pink-100 shadow-inner" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="320" fill="${bg}"/>
      ${content}
    </svg>`;

  switch (id) {
    case "ch1-comic-1":
      return wrap("#FFF7FA", `
        <rect x="20" y="20" width="270" height="280" rx="16" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2"/>
        <rect x="310" y="20" width="270" height="280" rx="16" fill="#FFFFFF" stroke="#A5F3FC" stroke-width="2"/>
        <circle cx="110" cy="130" r="34" fill="#FDE68A"/>
        <text x="110" y="136" font-size="14" font-weight="bold" text-anchor="middle" fill="#92400E">ဦးမောင်</text>
        <rect x="55" y="175" width="110" height="75" rx="14" fill="#00C4CC"/>
        <rect x="40" y="38" width="230" height="54" rx="12" fill="#FEF3C7"/>
        <text x="155" y="61" font-size="12" font-weight="bold" text-anchor="middle" fill="#78350F">စီးပွားရေးလုပ်တာ အမြတ်ရဖို့ကွ!</text>
        <text x="155" y="79" font-size="11" text-anchor="middle" fill="#92400E">Profit = Income - Expenses</text>
        <circle cx="445" cy="130" r="34" fill="#FBCFE8"/>
        <text x="445" y="136" font-size="14" font-weight="bold" text-anchor="middle" fill="#9D174D">စာရေးမ</text>
        <rect x="390" y="175" width="110" height="75" rx="14" fill="#F472B6"/>
        <rect x="330" y="38" width="230" height="54" rx="12" fill="#FCE7F3"/>
        <text x="445" y="61" font-size="12" font-weight="bold" text-anchor="middle" fill="#831843">ဟုတ်ကဲ့ ဆရာ! Sole Trader</text>
        <text x="445" y="79" font-size="11" text-anchor="middle" fill="#9D174D">စာရင်းတွေ စမှတ်ပါပြီရှင့်!</text>
      `);
    case "ch1-comic-2":
      return wrap("#F0FDFA", `
        <rect x="25" y="25" width="550" height="270" rx="18" fill="#FFFFFF" stroke="#99F6E4" stroke-width="2"/>
        <circle cx="150" cy="145" r="38" fill="#FDE68A"/>
        <text x="150" y="151" font-size="15" font-weight="bold" text-anchor="middle" fill="#92400E">ဦးမောင်</text>
        <rect x="65" y="45" width="210" height="52" rx="12" fill="#FEF3C7"/>
        <text x="170" y="67" font-size="12" font-weight="bold" text-anchor="middle" fill="#78350F">ဆိုင်ပိုက်ဆံနဲ့ မိန်းမဖို့</text>
        <text x="170" y="84" font-size="12" text-anchor="middle" fill="#92400E">ရွှေဆွဲကြိုးဝယ်မလို့ Expense ထည့်!</text>
        <circle cx="430" cy="145" r="38" fill="#FBCFE8"/>
        <text x="430" y="151" font-size="15" font-weight="bold" text-anchor="middle" fill="#9D174D">စာရေးမ</text>
        <rect x="315" y="45" width="235" height="52" rx="12" fill="#FFE4E6"/>
        <text x="432" y="67" font-size="12" font-weight="bold" text-anchor="middle" fill="#BE123C">မရပါဘူး ဆရာ! Personal ကို</text>
        <text x="432" y="84" font-size="12" text-anchor="middle" fill="#9F1239">Drawings လို့ပဲ သီးသန့်မှတ်ရပါတယ်!</text>
        <rect x="160" y="215" width="280" height="44" rx="12" fill="#00C4CC"/>
        <text x="300" y="242" font-size="14" font-weight="bold" text-anchor="middle" fill="#FFFFFF">Business Entity Concept Rule</text>
      `);
    case "ch1-meme-1":
      return wrap("#FDF2F8", `
        <rect x="20" y="20" width="270" height="280" rx="16" fill="#FFE4E6" stroke="#FDA4AF" stroke-width="2"/>
        <text x="155" y="60" font-size="18" font-weight="bold" text-anchor="middle" fill="#BE123C">❌ မလုပ်ရ (NO)</text>
        <text x="155" y="135" font-size="14" font-weight="bold" text-anchor="middle" fill="#881337">ကိုယ်စားတဲ့ မုန့်ဖိုးနဲ့</text>
        <text x="155" y="160" font-size="14" font-weight="bold" text-anchor="middle" fill="#881337">မိသားစု ခရီးစရိတ်ကို</text>
        <text x="155" y="185" font-size="14" font-weight="bold" text-anchor="middle" fill="#881337">ဆိုင် Expense ထဲ ထည့်ခြင်း</text>
        <rect x="310" y="20" width="270" height="280" rx="16" fill="#CCFBF1" stroke="#5EEAD4" stroke-width="2"/>
        <text x="445" y="60" font-size="18" font-weight="bold" text-anchor="middle" fill="#0F766E">✅ လုပ်ရမည် (YES)</text>
        <text x="445" y="135" font-size="14" font-weight="bold" text-anchor="middle" fill="#115E59">ပိုင်ရှင် ထုတ်သုံးသမျှ</text>
        <text x="445" y="160" font-size="14" font-weight="bold" text-anchor="middle" fill="#115E59">ငွေနှင့် ကုန်ပစ္စည်းတိုင်းကို</text>
        <text x="445" y="185" font-size="15" font-weight="bold" text-anchor="middle" fill="#0D9488">DRAWINGS ဟု ခွဲမှတ်ခြင်း</text>
      `);
    case "ch1-meme-2":
      return wrap("#F5F3FF", `
        <rect x="30" y="30" width="540" height="260" rx="18" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="2"/>
        <text x="300" y="65" font-size="16" font-weight="bold" text-anchor="middle" fill="#5B21B6">Spider-Man Pointing Meme: Debit Note vs Credit Note</text>
        <rect x="55" y="95" width="215" height="160" rx="14" fill="#FEF3C7"/>
        <text x="162" y="128" font-size="14" font-weight="bold" text-anchor="middle" fill="#92400E">🕷️ Customer (ဝယ်သူ)</text>
        <text x="162" y="158" font-size="12" text-anchor="middle" fill="#78350F">ပစ္စည်းပျက်လို့ ဈေးလျှော့ပေးဖို့</text>
        <text x="162" y="182" font-size="14" font-weight="bold" text-anchor="middle" fill="#B45309">DEBIT NOTE ပို့သူ</text>
        <text x="300" y="175" font-size="22" font-weight="bold" text-anchor="middle" fill="#7C3AED">⇄</text>
        <rect x="330" y="95" width="215" height="160" rx="14" fill="#E0F2FE"/>
        <text x="437" y="128" font-size="14" font-weight="bold" text-anchor="middle" fill="#075985">🕷️ Supplier (ရောင်းသူ)</text>
        <text x="437" y="158" font-size="12" text-anchor="middle" fill="#0369A1">လျှော့ပေးကြောင်း အတည်ပြုပြီး</text>
        <text x="437" y="182" font-size="14" font-weight="bold" text-anchor="middle" fill="#0284C7">CREDIT NOTE ပြန်ပေးသူ</text>
      `);
    case "ch2-comic-1":
      return wrap("#FFF7FA", `
        <rect x="25" y="25" width="550" height="270" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2"/>
        <text x="300" y="60" font-size="16" font-weight="bold" text-anchor="middle" fill="#BE185D">Double Entry: တစ်ခုဝင်ရင် တစ်ခုထွက် (Dual Effect)</text>
        <rect x="55" y="88" width="225" height="165" rx="14" fill="#E0F2FE"/>
        <text x="167" y="122" font-size="14" font-weight="bold" text-anchor="middle" fill="#0369A1">1. ကားအသစ် ဝင်လာ (Asset +)</text>
        <text x="167" y="155" font-size="16" font-weight="bold" text-anchor="middle" fill="#0284C7">Dr. Motor Vehicle</text>
        <text x="167" y="185" font-size="12" text-anchor="middle" fill="#075985">ပိုင်ဆိုင်မှု တိုးလာလို့ Debit</text>
        <rect x="320" y="88" width="225" height="165" rx="14" fill="#FFE4E6"/>
        <text x="432" y="122" font-size="14" font-weight="bold" text-anchor="middle" fill="#BE123C">2. ငွေသား ထွက်သွား (Asset -)</text>
        <text x="432" y="155" font-size="16" font-weight="bold" text-anchor="middle" fill="#E11D48">Cr. Cash / Bank</text>
        <text x="432" y="185" font-size="12" text-anchor="middle" fill="#9F1239">ငွေသား လျော့သွားလို့ Credit</text>
      `);
    case "ch2-meme-1":
      return wrap("#F0FDFA", `
        <rect x="25" y="25" width="550" height="270" rx="18" fill="#FFFFFF" stroke="#5EEAD4" stroke-width="2"/>
        <text x="300" y="62" font-size="18" font-weight="bold" text-anchor="middle" fill="#0F766E">🧙‍♂️ DEAD CLIC မှော်ဂါထာ (တိုးလာရင် ဘယ်ဘက်သွင်းမလဲ?)</text>
        <rect x="50" y="88" width="235" height="175" rx="14" fill="#CCFBF1"/>
        <text x="167" y="118" font-size="16" font-weight="bold" text-anchor="middle" fill="#0F766E">DEAD = DEBIT (Dr)</text>
        <text x="167" y="148" font-size="13" text-anchor="middle" fill="#115E59">D - Drawings (ထုတ်သုံးငွေ)</text>
        <text x="167" y="172" font-size="13" text-anchor="middle" fill="#115E59">E - Expenses (ကုန်ကျစရိတ်)</text>
        <text x="167" y="196" font-size="13" text-anchor="middle" fill="#115E59">A - Assets (ပိုင်ဆိုင်မှု)</text>
        <text x="167" y="220" font-size="13" text-anchor="middle" fill="#115E59">D - Debtors (ရရန်ရှိသူ)</text>
        <rect x="315" y="88" width="235" height="175" rx="14" fill="#FCE7F3"/>
        <text x="432" y="118" font-size="16" font-weight="bold" text-anchor="middle" fill="#9D174D">CLIC = CREDIT (Cr)</text>
        <text x="432" y="148" font-size="13" text-anchor="middle" fill="#831843">C - Capital (အရင်းအနှီး)</text>
        <text x="432" y="172" font-size="13" text-anchor="middle" fill="#831843">L - Liabilities (ပေးရန်တာဝန်)</text>
        <text x="432" y="196" font-size="13" text-anchor="middle" fill="#831843">I - Income (ဝင်ငွေ/အရောင်း)</text>
        <text x="432" y="220" font-size="13" text-anchor="middle" fill="#831843">C - Creditors (ပေးရန်ရှိသူ)</text>
      `);
    case "ch3-comic-1":
      return wrap("#FFF7FA", `
        <rect x="25" y="25" width="550" height="270" rx="18" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2"/>
        <text x="300" y="60" font-size="16" font-weight="bold" text-anchor="middle" fill="#BE185D">Trade Discount vs Cash Discount</text>
        <rect x="50" y="88" width="235" height="170" rx="14" fill="#FEF3C7"/>
        <text x="167" y="120" font-size="15" font-weight="bold" text-anchor="middle" fill="#92400E">1. Trade Discount</text>
        <text x="167" y="148" font-size="12" text-anchor="middle" fill="#78350F">လက်ကား/ဖောက်သည် လျှော့ဈေး</text>
        <text x="167" y="175" font-size="13" font-weight="bold" text-anchor="middle" fill="#B45309">Ledger ထဲ လုံးဝ မသွင်းရ!</text>
        <text x="167" y="200" font-size="11" text-anchor="middle" fill="#92400E">(နှုတ်ပြီးသား အသားတင်ဈေးပဲ သွင်း)</text>
        <rect x="315" y="88" width="235" height="170" rx="14" fill="#DCFCE7"/>
        <text x="432" y="120" font-size="15" font-weight="bold" text-anchor="middle" fill="#166534">2. Cash Discount</text>
        <text x="432" y="148" font-size="12" text-anchor="middle" fill="#14532D">အကြွေးမြန်မြန်ဆပ်လို့ လျှော့ပေးခြင်း</text>
        <text x="432" y="175" font-size="13" font-weight="bold" text-anchor="middle" fill="#15803D">Ledger ထဲ မဖြစ်မနေ သွင်းရ!</text>
        <text x="432" y="200" font-size="11" text-anchor="middle" fill="#166534">(Discount Allowed / Received)</text>
      `);
    case "ch3-meme-1":
      return wrap("#F5F3FF", `
        <rect x="25" y="25" width="550" height="270" rx="18" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="2"/>
        <text x="300" y="62" font-size="16" font-weight="bold" text-anchor="middle" fill="#5B21B6">Contra Entry (C) - ဘယ်အိတ်ကနေ ညာအိတ် ပြောင်းထည့်ခြင်း</text>
        <rect x="60" y="95" width="200" height="150" rx="14" fill="#E0F2FE"/>
        <text x="160" y="130" font-size="15" font-weight="bold" text-anchor="middle" fill="#0369A1">💵 Office Cash</text>
        <text x="160" y="160" font-size="12" text-anchor="middle" fill="#075985">ဆိုင်ငွေသား ဘဏ်ထဲသွင်းရင်</text>
        <text x="160" y="185" font-size="13" font-weight="bold" text-anchor="middle" fill="#0284C7">Dr. Bank / Cr. Cash (C)</text>
        <text x="300" y="175" font-size="24" font-weight="bold" text-anchor="middle" fill="#7C3AED">⇄</text>
        <rect x="340" y="95" width="200" height="150" rx="14" fill="#FCE7F3"/>
        <text x="440" y="130" font-size="15" font-weight="bold" text-anchor="middle" fill="#9D174D">🏦 Business Bank</text>
        <text x="440" y="160" font-size="12" text-anchor="middle" fill="#831843">ဘဏ်ထဲက ဆိုင်သုံးဖို့ ထုတ်ရင်</text>
        <text x="440" y="185" font-size="13" font-weight="bold" text-anchor="middle" fill="#BE185D">Dr. Cash / Cr. Bank (C)</text>
      `);
    default:
      return wrap("#FFF5F8", `
        <rect x="40" y="40" width="520" height="240" rx="20" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2"/>
        <text x="300" y="145" font-size="18" font-weight="bold" text-anchor="middle" fill="#008B91">ACCA & LCCI Visual Learning Card</text>
        <text x="300" y="178" font-size="13" text-anchor="middle" fill="#64748B">ဦးမောင်နှင့် စာရေးမ စာရင်းကိုင်သင်ခန်းစာ</text>
      `);
  }
}
