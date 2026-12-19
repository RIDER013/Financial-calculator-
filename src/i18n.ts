export type AppLanguage = 'en' | 'hi' | 'mr';

const translations: Record<AppLanguage, Record<string, string>> = {
  en: {},
  hi: {
    'Home':'होम','History':'इतिहास','Settings':'सेटिंग्स','Assistant':'सहायक','Customize your app preferences':'ऐप की प्राथमिकताएँ बदलें',
    'Language':'भाषा','Choose your preferred language':'अपनी पसंदीदा भाषा चुनें','English':'अंग्रेज़ी','Hindi':'हिंदी','Marathi':'मराठी',
    'Theme Appearance':'थीम का रूप','Light':'लाइट','Dark':'डार्क','System':'सिस्टम','Currency Symbol':'मुद्रा चिन्ह',
    'Number Formatting':'संख्या प्रारूप','Data Management':'डेटा प्रबंधन','Clear All Calculation History':'गणना इतिहास साफ़ करें',
    'About & Privacy':'ऐप के बारे में और गोपनीयता','100% Private & Offline':'100% निजी और ऑफ़लाइन',
    'This app requires no camera, location, contacts, or login permissions. All calculations run locally on your device and your data stays private.':'इस ऐप को कैमरा, लोकेशन, संपर्क या लॉगिन की अनुमति नहीं चाहिए। सभी गणनाएँ आपके डिवाइस पर होती हैं और आपका डेटा निजी रहता है।',
    'Smart financial calculators for your pocket':'आपकी जेब में स्मार्ट वित्तीय कैलकुलेटर','Saved History':'सहेजा गया इतिहास','Access your previous calculations':'अपनी पिछली गणनाएँ देखें',
    'Clear All':'सब साफ़ करें','No saved calculations yet':'अभी कोई गणना सहेजी नहीं गई','Tap "Save Result" on any calculator screen to store it here.':'इसे यहाँ सहेजने के लिए किसी भी कैलकुलेटर पर "परिणाम सहेजें" दबाएँ।',
    'Delete':'हटाएँ','Calculator not found':'कैलकुलेटर नहीं मिला','Saved!':'सहेजा गया!','Save Result':'परिणाम सहेजें','Export PDF':'PDF निर्यात करें',
    'Breakdown Visual':'विवरण चार्ट','Amortization / Growth Schedule':'भुगतान / वृद्धि तालिका','Cannot be negative':'मान ऋणात्मक नहीं हो सकता','Rate must be 0-100%':'दर 0-100% होनी चाहिए',
    'Loan Amount':'ऋण राशि','Interest Rate (% p.a.)':'ब्याज दर (% वार्षिक)','Tenure (Years)':'अवधि (वर्ष)','Extra Monthly Payment (Optional)':'अतिरिक्त मासिक भुगतान (वैकल्पिक)',
    'Monthly Investment':'मासिक निवेश','Expected Return Rate (% p.a.)':'अपेक्षित रिटर्न दर (% वार्षिक)','Yearly Step-Up % (Optional)':'वार्षिक वृद्धि % (वैकल्पिक)',
    'Initial Corpus':'प्रारंभिक निधि','Monthly Withdrawal':'मासिक निकासी','Estimate assumes the monthly return is applied first, then the withdrawal is taken at month-end.':'अनुमान में पहले मासिक रिटर्न जोड़ा जाता है, फिर महीने के अंत में निकासी होती है।',
    'Total Investment':'कुल निवेश','Compounding Frequency':'चक्रवृद्धि आवृत्ति','Yearly':'वार्षिक','Half-Yearly':'छमाही','Quarterly':'तिमाही','Monthly':'मासिक','Daily':'दैनिक',
    'Deposit Amount':'जमा राशि','Years':'वर्ष','Months':'महीने','Days':'दिन','Monthly Deposit':'मासिक जमा','Tenure (Months)':'अवधि (महीने)',
    'Yearly Deposit (₹500–₹1.5L)':'वार्षिक जमा (₹500–₹1.5 लाख)','Estimate assumes the yearly deposit is made by 5 April and the entered interest rate stays unchanged for the full tenure.':'अनुमान मानता है कि वार्षिक जमा 5 अप्रैल तक किया गया है और ब्याज दर पूरी अवधि में समान रहती है।',
    'Amount':'राशि','GST Rate':'GST दर','Custom Rate (%)':'कस्टम दर (%)','Calculation Mode':'गणना मोड','Add GST':'GST जोड़ें','Remove GST':'GST हटाएँ',
    'Principal Amount':'मूलधन','Interest Type':'ब्याज का प्रकार','Compound':'चक्रवृद्धि','Simple':'साधारण',
    'Monthly Income':'मासिक आय','Monthly Expenses (excluding EMIs)':'मासिक खर्च (EMI छोड़कर)','Existing Monthly EMIs':'मौजूदा मासिक EMI',
    'Expected Loan Interest Rate (% p.a.)':'अपेक्षित ऋण ब्याज दर (% वार्षिक)','Loan Tenure (Years)':'ऋण अवधि (वर्ष)',
    'Estimate uses a 40% income-based EMI ceiling and your remaining monthly cash flow. Actual lender eligibility may differ.':'अनुमान आय के 40% EMI सीमा और शेष मासिक नकदी पर आधारित है। वास्तविक ऋण पात्रता अलग हो सकती है।',
    'Loan 1':'ऋण 1','Loan 2':'ऋण 2','Principal':'मूलधन','Interest Rate (%)':'ब्याज दर (%)','Enter amount...':'राशि दर्ज करें...',
    'Customize your app preferences':'ऐप की प्राथमिकताएँ बदलें','Indian (12,34,567)':'भारतीय (12,34,567)','Lakhs & Crores':'लाख और करोड़','International (1,234,567)':'अंतरराष्ट्रीय (1,234,567)','Millions & Billions':'मिलियन और बिलियन',
    'Are you sure you want to clear all saved calculations?':'क्या आप सभी सहेजी गई गणनाएँ साफ़ करना चाहते हैं?','Clear all calculation history?':'क्या गणना इतिहास साफ़ करें?','History cleared successfully.':'इतिहास सफलतापूर्वक साफ़ किया गया।',
    'Offline assistant · No API':'ऑफ़लाइन सहायक · कोई API नहीं','SUGGESTED QUESTIONS':'सुझाए गए प्रश्न','What is EMI?':'EMI क्या है?','Explain SIP and FD':'SIP और FD समझाएँ','How do I use the PPF calculator?':'PPF कैलकुलेटर कैसे उपयोग करें?','Which calculators are available?':'कौन से कैलकुलेटर उपलब्ध हैं?',
    'Open EMI':'EMI खोलें','Open SIP':'SIP खोलें','Ask Assistant...':'सहायक से पूछें...','Local smart engine · Built-in app knowledge':'स्थानीय स्मार्ट इंजन · ऐप में उपलब्ध जानकारी',
    'Clear chat history?':'चैट इतिहास साफ़ करें?','Your calculator history and settings will stay safe.':'आपका कैलकुलेटर इतिहास और सेटिंग्स सुरक्षित रहेंगी।','Cancel':'रद्द करें','Clear chat':'चैट साफ़ करें',
    'Calculation Report:':'गणना रिपोर्ट:','Date:':'दिनांक:','Inputs Summary':'इनपुट सारांश','Results':'परिणाम','Breakdown Schedule':'विवरण तालिका'
  },
  mr: {
    'Home':'मुख्यपृष्ठ','History':'इतिहास','Settings':'सेटिंग्ज','Assistant':'सहाय्यक','Customize your app preferences':'अॅपच्या पसंती बदला',
    'Language':'भाषा','Choose your preferred language':'तुमची आवडती भाषा निवडा','English':'इंग्रजी','Hindi':'हिंदी','Marathi':'मराठी',
    'Theme Appearance':'थीमचे स्वरूप','Light':'लाईट','Dark':'डार्क','System':'सिस्टम','Currency Symbol':'चलन चिन्ह',
    'Number Formatting':'संख्या स्वरूप','Data Management':'डेटा व्यवस्थापन','Clear All Calculation History':'सर्व गणनांचा इतिहास साफ करा',
    'About & Privacy':'अॅपबद्दल आणि गोपनीयता','100% Private & Offline':'100% खाजगी आणि ऑफलाइन',
    'This app requires no camera, location, contacts, or login permissions. All calculations run locally on your device and your data stays private.':'या अॅपला कॅमेरा, लोकेशन, कॉन्टॅक्ट्स किंवा लॉगिन परवानगी लागत नाही. सर्व गणना तुमच्या डिव्हाइसवर होतात आणि तुमचा डेटा खाजगी राहतो.',
    'Smart financial calculators for your pocket':'तुमच्या खिशातील स्मार्ट आर्थिक कॅल्क्युलेटर','Saved History':'जतन केलेला इतिहास','Access your previous calculations':'तुमच्या आधीच्या गणना पाहा',
    'Clear All':'सर्व साफ करा','No saved calculations yet':'अजून कोणतीही गणना जतन केलेली नाही','Tap "Save Result" on any calculator screen to store it here.':'येथे जतन करण्यासाठी कोणत्याही कॅल्क्युलेटरवर "निकाल जतन करा" दाबा.',
    'Delete':'हटवा','Calculator not found':'कॅल्क्युलेटर सापडला नाही','Saved!':'जतन झाले!','Save Result':'निकाल जतन करा','Export PDF':'PDF एक्सपोर्ट करा',
    'Breakdown Visual':'तपशील चार्ट','Amortization / Growth Schedule':'परतफेड / वाढ तक्ता','Cannot be negative':'ऋण मूल्य असू शकत नाही','Rate must be 0-100%':'दर 0-100% असणे आवश्यक आहे',
    'Loan Amount':'कर्जाची रक्कम','Interest Rate (% p.a.)':'व्याजदर (% वार्षिक)','Tenure (Years)':'कालावधी (वर्षे)','Extra Monthly Payment (Optional)':'अतिरिक्त मासिक भरणा (ऐच्छिक)',
    'Monthly Investment':'मासिक गुंतवणूक','Expected Return Rate (% p.a.)':'अपेक्षित परतावा दर (% वार्षिक)','Yearly Step-Up % (Optional)':'वार्षिक वाढ % (ऐच्छिक)',
    'Initial Corpus':'प्रारंभिक निधी','Monthly Withdrawal':'मासिक पैसे काढणे','Estimate assumes the monthly return is applied first, then the withdrawal is taken at month-end.':'अंदाजात आधी मासिक परतावा जोडला जातो आणि महिन्याच्या शेवटी पैसे काढले जातात.',
    'Total Investment':'एकूण गुंतवणूक','Compounding Frequency':'चक्रवाढ वारंवारता','Yearly':'वार्षिक','Half-Yearly':'सहामाही','Quarterly':'तिमाही','Monthly':'मासिक','Daily':'दररोज',
    'Deposit Amount':'ठेव रक्कम','Years':'वर्षे','Months':'महिने','Days':'दिवस','Monthly Deposit':'मासिक ठेव','Tenure (Months)':'कालावधी (महिने)',
    'Yearly Deposit (₹500–₹1.5L)':'वार्षिक ठेव (₹500–₹1.5 लाख)','Estimate assumes the yearly deposit is made by 5 April and the entered interest rate stays unchanged for the full tenure.':'अंदाजानुसार वार्षिक ठेव 5 एप्रिलपर्यंत केली जाते आणि व्याजदर संपूर्ण कालावधीत समान राहतो.',
    'Amount':'रक्कम','GST Rate':'GST दर','Custom Rate (%)':'कस्टम दर (%)','Calculation Mode':'गणना पद्धत','Add GST':'GST जोडा','Remove GST':'GST काढा',
    'Principal Amount':'मूळ रक्कम','Interest Type':'व्याजाचा प्रकार','Compound':'चक्रवाढ','Simple':'साधे',
    'Monthly Income':'मासिक उत्पन्न','Monthly Expenses (excluding EMIs)':'मासिक खर्च (EMI वगळून)','Existing Monthly EMIs':'सध्याचे मासिक EMI',
    'Expected Loan Interest Rate (% p.a.)':'अपेक्षित कर्ज व्याजदर (% वार्षिक)','Loan Tenure (Years)':'कर्जाचा कालावधी (वर्षे)',
    'Estimate uses a 40% income-based EMI ceiling and your remaining monthly cash flow. Actual lender eligibility may differ.':'हा अंदाज उत्पन्नाच्या 40% EMI मर्यादा आणि उरलेल्या मासिक शिल्लकीवर आधारित आहे. प्रत्यक्ष कर्ज पात्रता वेगळी असू शकते.',
    'Loan 1':'कर्ज 1','Loan 2':'कर्ज 2','Principal':'मूळ रक्कम','Interest Rate (%)':'व्याजदर (%)','Enter amount...':'रक्कम टाका...',
    'Indian (12,34,567)':'भारतीय (12,34,567)','Lakhs & Crores':'लाख आणि कोटी','International (1,234,567)':'आंतरराष्ट्रीय (1,234,567)','Millions & Billions':'मिलियन आणि बिलियन',
    'Are you sure you want to clear all saved calculations?':'तुम्हाला सर्व जतन केलेल्या गणना साफ करायच्या आहेत का?','Clear all calculation history?':'सर्व गणनांचा इतिहास साफ करायचा का?','History cleared successfully.':'इतिहास यशस्वीरीत्या साफ झाला.',
    'Offline assistant · No API':'ऑफलाइन सहाय्यक · API नाही','SUGGESTED QUESTIONS':'सुचवलेले प्रश्न','What is EMI?':'EMI म्हणजे काय?','Explain SIP and FD':'SIP आणि FD समजावून सांगा','How do I use the PPF calculator?':'PPF कॅल्क्युलेटर कसा वापरायचा?','Which calculators are available?':'कोणते कॅल्क्युलेटर उपलब्ध आहेत?',
    'Open EMI':'EMI उघडा','Open SIP':'SIP उघडा','Ask Assistant...':'सहाय्यकाला विचारा...','Local smart engine · Built-in app knowledge':'स्थानिक स्मार्ट इंजिन · अॅपमधील माहिती',
    'Clear chat history?':'चॅट इतिहास साफ करायचा?','Your calculator history and settings will stay safe.':'तुमचा कॅल्क्युलेटर इतिहास आणि सेटिंग्ज सुरक्षित राहतील.','Cancel':'रद्द करा','Clear chat':'चॅट साफ करा',
    'Calculation Report:':'गणना अहवाल:','Date:':'दिनांक:','Inputs Summary':'इनपुट सारांश','Results':'निकाल','Breakdown Schedule':'तपशील तक्ता'
  }
};

export function translate(text: string, language: AppLanguage = 'en'): string {
  return translations[language]?.[text] ?? text;
}
