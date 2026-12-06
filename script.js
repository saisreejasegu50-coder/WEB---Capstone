const codeInput = document.querySelector("#code-input");
const outputPanel = document.querySelector("#output-panel");
const outputState = document.querySelector("#output-state");
const outputMessage = document.querySelector("#output-message");
const conversation = document.querySelector("#conversation");
const chatInput = document.querySelector("#chat-input");
let typingIndicator = document.querySelector("#typing-indicator");
const toast = document.querySelector("#toast");
const appDialog = document.querySelector("#app-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogActions = document.querySelector("#dialog-actions");
const initialConversation = [...conversation.childNodes].map((node) => node.cloneNode(true));
const storageKey = "loop-learning-state";
const languageStorageKey = "loop-language";
const defaultCompleted = [1, 2, 3, 4, 5, 6, 7];
const translations = {
  hi: {
    "Choose language": "भाषा चुनें",
    LEARN: "सीखें",
    Dashboard: "डैशबोर्ड",
    Practice: "अभ्यास",
    "My courses": "मेरे पाठ्यक्रम",
    "My progress": "मेरी प्रगति",
    "YOUR LEARNING PATH": "आपका सीखने का रास्ता",
    "Python basics": "पायथन की मूल बातें",
    "JavaScript course, coming soon": "जावास्क्रिप्ट पाठ्यक्रम, जल्द आ रहा है",
    "Web development course, coming soon": "वेब डेवलपमेंट पाठ्यक्रम, जल्द आ रहा है",
    "Up next": "आगे",
    "You're building a great habit. Keep it going!": "आप अच्छी आदत बना रहे हैं। इसे जारी रखें!",
    "5 day streak": "5 दिन की लगातार सीख",
    "View weekly learning activity": "साप्ताहिक सीखने की गतिविधि देखें",
    "Weekly activity": "साप्ताहिक गतिविधि",
    "Free plan": "मुफ़्त योजना",
    Free: "मुफ़्त",
    "Sam Taylor account": "Sam Taylor का खाता",
    "Account settings": "खाता सेटिंग",
    "Lists & loops": "सूचियाँ और लूप",
    "Open menu": "मेनू खोलें",
    "Close menu": "मेनू बंद करें",
    Help: "मदद",
    "Upgrade plan": "योजना अपग्रेड करें",
    "Manage Plus preview": "Plus प्रीव्यू प्रबंधित करें",
    "LESSON 08": "पाठ 08",
    "Loops that make sense": "आसानी से समझें लूप",
    "Let's teach your code to do the heavy lifting.": "आइए आपका कोड कठिन काम करे।",
    "Let’s teach your code to do the heavy lifting.": "आइए आपका कोड कठिन काम करे।",
    "YOUR PROGRESS": "आपकी प्रगति",
    "QUICK CHALLENGE": "त्वरित चुनौती",
    Beginner: "शुरुआती",
    "Find the total": "कुल जोड़ें",
    "You have a list of prices. Use a for loop to add them all up and return the total.": "आपके पास कीमतों की एक सूची है। उन्हें जोड़ने और कुल लौटाने के लिए for लूप का उपयोग करें।",
    EXAMPLE: "उदाहरण",
    "Think about what value you need to keep track of as you loop.": "सोचें कि लूप के दौरान आपको किस मान का हिसाब रखना है।",
    "solution.py": "solution.py",
    "Python 3": "Python 3",
    "Ready to run": "चलाने के लिए तैयार",
    "Draft saved": "ड्राफ़्ट सहेजा गया",
    "Code reset": "कोड रीसेट हुआ",
    "Challenge complete": "चुनौती पूरी हुई",
    "Check your solution": "अपना समाधान जाँचें",
    OUTPUT: "आउटपुट",
    "Waiting for your code…": "आपके कोड की प्रतीक्षा…",
    "Run your solution to see what happens.": "क्या होता है देखने के लिए अपना समाधान चलाएँ।",
    "Run code": "कोड चलाएँ",
    "Skip for now": "अभी छोड़ें",
    "Previous lesson": "पिछला पाठ",
    "Next lesson": "अगला पाठ",
    "Your AI tutor": "आपका AI ट्यूटर",
    "Here to help": "मदद के लिए उपलब्ध",
    "TODAY, 10:42 AM": "आज, सुबह 10:42",
    "Hey Sam! 👋 Ready to make loops click?": "नमस्ते Sam! 👋 लूप सीखने के लिए तैयार हैं?",
    "Hey Sam! Lists are all about keeping values organized.": "नमस्ते Sam! सूचियाँ मानों को व्यवस्थित रखने में मदद करती हैं।",
    "What index should you use to get the first price?": "पहली कीमत पाने के लिए कौन-सा index उपयोग करेंगे?",
    "Index 0?": "Index 0?",
    "Exactly. Python starts list indexes at 0, so prices[0] gives the first item.": "बिल्कुल। Python में सूची का index 0 से शुरू होता है, इसलिए prices[0] पहला आइटम देता है।",
    "Try returning prices[0] from your function.": "अपने फ़ंक्शन से prices[0] लौटाने का प्रयास करें।",
    "We’re adding up a list of prices today. What do you think we should start our total at?": "आज हम कीमतों की सूची जोड़ेंगे। आपको क्या लगता है, हमें total किससे शुरू करना चाहिए?",
    "Exactly! Starting at 0 gives us a clean slate. Then each price can add to it as we go.": "बिल्कुल। 0 से शुरू करने पर हिसाब साफ़ रहता है। फिर हर कीमत इसमें जुड़ती जाती है।",
    "Try replacing pass with total += price inside the loop.": "लूप के अंदर pass को total += price से बदलने का प्रयास करें।",
    "Ready to count items with a loop?": "लूप से आइटम गिनने के लिए तैयार हैं?",
    "How can we keep track of how many prices we've visited?": "हम कैसे गिनें कि कितनी कीमतों को देखा है?",
    "We can use a counter?": "क्या हम काउंटर उपयोग कर सकते हैं?",
    "Exactly. Start count at 0, then add 1 each time the loop sees a price.": "बिल्कुल। count को 0 से शुरू करें और हर कीमत के लिए 1 जोड़ें।",
    "Try increasing count by 1 inside the loop.": "लूप के अंदर count को 1 बढ़ाने का प्रयास करें।",
    "We’re adding up a list of prices today. What do you think we should start our": "आज हम कीमतों की सूची जोड़ेंगे। आपको क्या लगता है, हमें अपना",
    "at?": "किससे शुरू करना चाहिए?",
    "I think it should start at 0?": "मुझे लगता है इसे 0 से शुरू करना चाहिए?",
    "Exactly! Starting at": "बिल्कुल! शुरुआत",
    "gives us a clean slate. Then each price can add to it as we go.": "से करने पर हिसाब साफ़ रहता है। फिर हर कीमत इसमें जुड़ती जाती है।",
    "Try replacing": "इसे बदलकर",
    "with the line that adds each price to": "वह पंक्ति लिखें जो हर कीमत को इसमें जोड़ती है",
    "Give me a hint": "एक संकेत दें",
    "Can I get a hint?": "क्या मुझे एक संकेत मिल सकता है?",
    "Explain this": "इसे समझाएँ",
    "Can you explain how the loop works?": "क्या आप समझा सकते हैं कि लूप कैसे काम करता है?",
    "Ask your tutor a question": "अपने ट्यूटर से प्रश्न पूछें",
    "Ask me anything...": "कुछ भी पूछें...",
    "Send message": "संदेश भेजें",
    "Your tutor helps you learn, not just get answers.": "आपका ट्यूटर आपको सीखने में मदद करता है, केवल उत्तर नहीं देता।",
    "Tutor options": "ट्यूटर विकल्प",
    "Close dialog": "डायलॉग बंद करें",
    "Reset code": "कोड रीसेट करें",
    "More editor options": "और एडिटर विकल्प",
    "Open Python basics course": "पायथन की मूल बातें खोलें",
    "JavaScript": "जावास्क्रिप्ट",
    "Web development": "वेब डेवलपमेंट",
    "LESSON 07": "पाठ 07",
    "LESSON 09": "पाठ 09",
    "Lists that keep things tidy": "सूचियों को व्यवस्थित रखें",
    "When loops meet lists": "जब लूप और सूचियाँ मिलें",
    "Grab the first price": "पहली कीमत पाएँ",
    "Count the prices": "कीमतें गिनें",
    "Return the first item from prices. Remember, Python lists start counting at index 0.": "prices में से पहला आइटम लौटाएँ। Python सूचियों में गिनती index 0 से शुरू होती है।",
    "Use a for loop to count how many prices are in the list, then return the count.": "सूची में कीमतों की संख्या गिनने और लौटाने के लिए for लूप का उपयोग करें।",
    "The first item in a list is at index 0.": "सूची का पहला आइटम index 0 पर होता है।",
    "Start a counter at 0, then increase it once for every price.": "काउंटर को 0 से शुरू करें और हर कीमत के लिए एक बार बढ़ाएँ।",
    "Not quite yet": "अभी सही नहीं",
    "Check your loop": "अपना लूप जाँचें",
    "All tests passed": "सभी परीक्षण सफल",
    "Nice work!": "बहुत बढ़िया!",
    "Challenge complete — you nailed it!": "चुनौती पूरी — आपने कर दिखाया!",
    "Finish the challenge first": "पहले चुनौती पूरी करें",
    "Run a correct solution to save this lesson and unlock the next one.": "इस पाठ को सहेजने और अगला खोलने के लिए सही समाधान चलाएँ।",
    "Back to code": "कोड पर लौटें",
    "Skip this challenge?": "यह चुनौती छोड़ें?",
    "Your current code will be saved. You can return to this lesson later.": "आपका मौजूदा कोड सहेजा जाएगा। आप बाद में इस पाठ पर लौट सकते हैं।",
    "Keep practicing": "अभ्यास जारी रखें",
    "Skip lesson": "पाठ छोड़ें",
    "Skipped ahead. You can return to this lesson anytime.": "आगे बढ़ गए। आप कभी भी इस पाठ पर लौट सकते हैं।",
    "Your account": "आपका खाता",
    "Current plan: Free": "वर्तमान योजना: मुफ़्त",
    "Reset progress": "प्रगति रीसेट करें",
    "Reset your progress?": "अपनी प्रगति रीसेट करें?",
    "This restores the starting lesson and removes saved code and lesson completions from this browser.": "इससे शुरुआती पाठ वापस आएगा और इस ब्राउज़र से सहेजा गया कोड तथा पूरी हुई पाठ-प्रगति हट जाएगी।",
    Cancel: "रद्द करें",
    "Done": "हो गया",
    "Learning progress reset.": "सीखने की प्रगति रीसेट हुई।",
    "Try Loop Plus": "Loop Plus आज़माएँ",
    "Preview extra practice challenges, saved learning paths, and deeper progress insights.": "अतिरिक्त अभ्यास चुनौतियाँ, सहेजे गए सीखने के रास्ते और विस्तृत प्रगति देखें।",
    "This is a demo preview only; no payment is collected.": "यह केवल डेमो प्रीव्यू है; कोई भुगतान नहीं लिया जाएगा।",
    "Not now": "अभी नहीं",
    "Preview Plus": "Plus प्रीव्यू",
    "Plus preview enabled. No payment was made.": "Plus प्रीव्यू चालू हुआ। कोई भुगतान नहीं किया गया।",
    "Manage your plan": "अपनी योजना प्रबंधित करें",
    "Loop Plus preview is active in this demo.": "इस डेमो में Loop Plus प्रीव्यू चालू है।",
    "No payment is collected, and you can switch back to Free anytime.": "कोई भुगतान नहीं लिया जाता; आप कभी भी मुफ़्त योजना पर लौट सकते हैं।",
    "Switch to Free": "मुफ़्त योजना पर लौटें",
    "Switched back to the Free plan.": "मुफ़्त योजना पर लौट आए।",
    "Your weekly activity": "आपकी साप्ताहिक गतिविधि",
    "You've practiced 5 days in a row.": "आपने लगातार 5 दिन अभ्यास किया है।",
    "Keep the streak going by completing a coding challenge today.": "आज कोडिंग चुनौती पूरी करके अपनी लय बनाए रखें।",
    "Go to practice": "अभ्यास पर जाएँ",
    "Editor options": "एडिटर विकल्प",
    "Copy your current code or download it as a Python file.": "अपना मौजूदा कोड कॉपी करें या Python फ़ाइल के रूप में डाउनलोड करें।",
    "Copy code": "कोड कॉपी करें",
    "Code copied to clipboard.": "कोड क्लिपबोर्ड पर कॉपी हुआ।",
    "Clipboard unavailable": "क्लिपबोर्ड उपलब्ध नहीं",
    "The browser blocked clipboard access. Select the code in the editor and copy it manually.": "ब्राउज़र ने क्लिपबोर्ड की अनुमति नहीं दी। एडिटर में कोड चुनकर उसे स्वयं कॉपी करें।",
    "Download .py": ".py डाउनलोड करें",
    "Python solution downloaded.": "Python समाधान डाउनलोड हुआ।",
    "Tutor conversation": "ट्यूटर बातचीत",
    "Clear the current messages or restore the original lesson conversation.": "मौजूदा संदेश साफ़ करें या पाठ की मूल बातचीत लौटाएँ।",
    "Clear chat": "चैट साफ़ करें",
    "Reset chat": "चैट रीसेट करें",
    "Chat cleared. Ask me anything about the challenge.": "चैट साफ़ हुई। चुनौती के बारे में कुछ भी पूछें।",
    "I couldn't find a for loop over prices yet.": "prices पर for लूप नहीं मिला।",
    "Expected 13. Hint: add each price to total inside the loop.": "13 अपेक्षित था। संकेत: लूप के अंदर हर कीमत को total में जोड़ें।",
    "Expected 4. Hint: return prices[0].": "4 अपेक्षित था। संकेत: prices[0] लौटाएँ।",
    "Expected 3. Hint: increase count by 1 inside the loop.": "3 अपेक्षित था। संकेत: लूप के अंदर count को 1 बढ़ाएँ।",
    "Inside the loop, combine the running total with the current price. The operator you need is +=.": "लूप में मौजूदा कीमत को कुल में जोड़ें। इसके लिए += ऑपरेटर का उपयोग करें।",
    "Python lists start at index 0, so prices[0] gives you the first item.": "Python सूचियाँ index 0 से शुरू होती हैं, इसलिए prices[0] पहला आइटम देता है।",
    "A for loop visits each price in turn. Add each one to total; when the loop ends, total contains the sum.": "for लूप हर कीमत पर चलता है। हर कीमत को total में जोड़ें; लूप के बाद total में योग होगा।",
    "A for loop visits each price once. Increase count on every pass, then return count after the loop.": "for लूप हर कीमत पर एक बार चलता है। हर चक्र में count बढ़ाएँ और अंत में उसे लौटाएँ।",
    "Try returning prices[0] to get the first item.": "पहला आइटम पाने के लिए prices[0] लौटाएँ।",
    "Try writing total += price inside the loop.": "लूप के अंदर total += price लिखें।",
    "Try writing count += 1 inside the loop.": "लूप के अंदर count += 1 लिखें।",
    "Good question! What should your function keep track of while it works through this list?": "अच्छा प्रश्न! सूची पर काम करते समय आपके फ़ंक्शन को किसका हिसाब रखना चाहिए?",
    "One more step": "एक और कदम",
    "You're on": "आप इस पर हैं",
    "Welcome back, Sam.": "वापस स्वागत है, Sam।",
    "Continue your Python practice from your last lesson.": "अपने पिछले पाठ से Python अभ्यास जारी रखें।",
    "Continue lesson": "पाठ जारी रखें",
    "Continue Python": "Python जारी रखें",
    "Start course": "पाठ्यक्रम शुरू करें",
    "Start learning": "सीखना शुरू करें",
    "Open JavaScript course": "जावास्क्रिप्ट पाठ्यक्रम खोलें",
    "Open Web development course": "वेब डेवलपमेंट पाठ्यक्रम खोलें",
    "JavaScript code editor": "JavaScript कोड एडिटर",
    "HTML code editor": "HTML कोड एडिटर",
    "CSS code editor": "CSS कोड एडिटर",
    "Build useful JavaScript skills one small step at a time.": "छोटे-छोटे चरणों में उपयोगी JavaScript कौशल बनाएँ।",
    "Create web pages with HTML and CSS, one step at a time.": "एक-एक चरण में HTML और CSS से वेब पेज बनाएँ।",
    "View progress": "प्रगति देखें",
    "Explore courses": "पाठ्यक्रम देखें",
    "Choose a course or jump to a lesson.": "कोई पाठ्यक्रम चुनें या सीधे किसी पाठ पर जाएँ।",
    "Lessons completed": "पूरे किए गए पाठ",
    "Available practice lessons": "उपलब्ध अभ्यास पाठ",
    "Your practice lessons update as you complete each challenge.": "हर चुनौती पूरी करने पर आपके अभ्यास पाठ अपडेट होंगे।",
    "Open lesson": "पाठ खोलें",
    Completed: "पूरा",
    "In progress": "जारी",
    "Not started": "शुरू नहीं हुआ",
    "Values and variables": "मान और वेरिएबल",
    "Save a greeting": "अभिवादन सहेजें",
    "Create a constant named greeting and set it to \"Hello, world!\".": "greeting नाम का स्थिर वेरिएबल बनाएँ और उसका मान \"Hello, world!\" रखें।",
    "Use const to create a variable that should not be reassigned.": "ऐसा वेरिएबल बनाने के लिए const उपयोग करें जिसे फिर से मान न देना हो।",
    "Let's write your first JavaScript value.": "आइए अपना पहला JavaScript मान लिखें।",
    "Which keyword can store a value that should stay the same?": "कौन-सा keyword ऐसा मान रखता है जो बदलना नहीं चाहिए?",
    "Exactly. const names a value that you do not plan to reassign.": "बिल्कुल। const ऐसे मान को नाम देता है जिसे आप फिर से बदलना नहीं चाहते।",
    "Set greeting to \"Hello, world!\".": "greeting का मान \"Hello, world!\" रखें।",
    "A const declaration gives a readable name to a value. Here, greeting stores a string.": "const घोषणा किसी मान को पढ़ने योग्य नाम देती है। यहाँ greeting एक string रखता है।",
    "Set greeting to \"Hello, world!\" with const.": "const के साथ greeting का मान \"Hello, world!\" रखें।",
    "Functions with parameters": "पैरामीटर वाले फ़ंक्शन",
    "Double the number": "संख्या को दोगुना करें",
    "Write a function named double that returns its number parameter multiplied by 2.": "double नाम का फ़ंक्शन लिखें जो number पैरामीटर को 2 से गुणा करके लौटाए।",
    "Return number * 2 from inside the function.": "फ़ंक्शन के अंदर number * 2 लौटाएँ।",
    "Now let's give JavaScript a reusable instruction.": "अब JavaScript में दोबारा उपयोग होने वाला निर्देश बनाएँ।",
    "What should the double function return?": "double फ़ंक्शन को क्या लौटाना चाहिए?",
    "Right. A function can accept a parameter and return a calculated value.": "सही। फ़ंक्शन पैरामीटर लेकर गणना किया हुआ मान लौटा सकता है।",
    "Return number * 2 inside double.": "double के अंदर number * 2 लौटाएँ।",
    "The parameter is the input. Returning number * 2 sends the doubled value back to the caller.": "पैरामीटर इनपुट है। number * 2 लौटाने से दोगुना मान वापस मिलता है।",
    "Return number * 2 from inside double.": "double के अंदर number * 2 लौटाएँ।",
    "Check your function": "अपने फ़ंक्शन की जाँच करें",
    "Read from an array": "ऐरे से मान पढ़ें",
    "Get the first color": "पहला रंग पाएँ",
    "Return the first item from colors. JavaScript arrays start at index 0.": "colors का पहला मान लौटाएँ। JavaScript ऐरे का index 0 से शुरू होता है।",
    "Use colors[0] to read the first item.": "पहला मान पढ़ने के लिए colors[0] उपयोग करें।",
    "Let's retrieve a value from a JavaScript array.": "आइए JavaScript ऐरे से मान पाएँ।",
    "Which index points to the first array item?": "ऐरे के पहले मान का index कौन-सा है?",
    "Exactly. Array indexes start at 0, so colors[0] is the first value.": "बिल्कुल। ऐरे का index 0 से शुरू होता है, इसलिए colors[0] पहला मान है।",
    "Return colors[0] from firstColor.": "firstColor से colors[0] लौटाएँ।",
    "Array indexes begin at zero. Reading colors[0] returns the first item.": "ऐरे का index शून्य से शुरू होता है। colors[0] पढ़ने पर पहला मान मिलता है।",
    "Check the array index": "ऐरे का index जाँचें",
    "Write your first heading": "अपनी पहली हेडिंग लिखें",
    "Add a page heading": "पेज हेडिंग जोड़ें",
    "Create an h1 heading that says \"My first page\".": "\"My first page\" लिखने वाली h1 हेडिंग बनाएँ।",
    "Put the heading text between an opening and closing h1 tag.": "हेडिंग टेक्स्ट को h1 के खुलने और बंद होने वाले टैग के बीच रखें।",
    "Let's start building a web page with HTML.": "आइए HTML से वेब पेज बनाना शुरू करें।",
    "Which HTML tag represents the main page heading?": "मुख्य पेज हेडिंग के लिए कौन-सा HTML टैग है?",
    "Yes. An h1 is the main heading, and its text goes between the tags.": "हाँ। h1 मुख्य हेडिंग है और उसका टेक्स्ट टैग के बीच आता है।",
    "Write <h1>My first page</h1>.": "<h1>My first page</h1> लिखें।",
    "HTML elements use an opening tag, content, and a closing tag. h1 marks the main heading.": "HTML तत्व में खुलने वाला टैग, सामग्री और बंद होने वाला टैग होता है। h1 मुख्य हेडिंग दिखाता है।",
    "Check your heading": "अपनी हेडिंग जाँचें",
    "Add an h1 element containing \"My first page\".": "\"My first page\" वाला h1 तत्व जोड़ें।",
    "Link to another page": "दूसरे पेज से लिंक करें",
    "Add a useful link": "उपयोगी लिंक जोड़ें",
    "Create a link to https://example.com with the text \"Visit example\".": "\"Visit example\" टेक्स्ट के साथ https://example.com का लिंक बनाएँ।",
    "Put the destination in href and the clickable words between the a tags.": "लिंक का पता href में और क्लिक करने वाले शब्द a टैग के बीच रखें।",
    "Now let's connect your page to another place.": "अब अपने पेज को दूसरी जगह से जोड़ें।",
    "Which attribute tells a link where to go?": "लिंक को गंतव्य बताने वाला attribute कौन-सा है?",
    "Right. The href attribute stores a link's destination.": "सही। href attribute लिंक का गंतव्य रखता है।",
    "Use href=\"https://example.com\" and the text \"Visit example\".": "href=\"https://example.com\" और \"Visit example\" टेक्स्ट उपयोग करें।",
    "The a element creates a link. Its href attribute holds the destination URL.": "a तत्व लिंक बनाता है। उसका href attribute गंतव्य URL रखता है।",
    "Check your link": "अपना लिंक जाँचें",
    "Add an a element linking to https://example.com with the text \"Visit example\".": "https://example.com से जुड़ा a तत्व बनाएँ और उसमें \"Visit example\" टेक्स्ट रखें।",
    "Style a card": "कार्ड को स्टाइल करें",
    "Change the card color": "कार्ड का रंग बदलें",
    "Write a .card CSS rule that sets its color to rebeccapurple.": ".card CSS नियम में रंग rebeccapurple रखें।",
    "Start with .card, then set color inside the braces.": ".card से शुरू करें और braces के अंदर color सेट करें।",
    "Let's add a visual style with CSS.": "आइए CSS से दृश्य शैली जोड़ें।",
    "Which CSS property changes the text color?": "टेक्स्ट का रंग बदलने वाली CSS property कौन-सी है?",
    "Exactly. Put the color declaration inside the .card rule.": "बिल्कुल। रंग की घोषणा .card नियम के अंदर रखें।",
    "Set color: rebeccapurple inside .card.": ".card के अंदर color: rebeccapurple सेट करें।",
    "A CSS rule starts with a selector. Declarations inside its braces style matching elements.": "CSS नियम selector से शुरू होता है। उसके braces में घोषणाएँ मेल खाते तत्वों को स्टाइल करती हैं।",
    "Check your CSS rule": "अपना CSS नियम जाँचें",
    "Set color: rebeccapurple inside the .card rule.": ".card नियम के अंदर color: rebeccapurple सेट करें।",
    "Copy your current code or download the current file.": "अपना कोड कॉपी करें या मौजूदा फ़ाइल डाउनलोड करें।",
    "Download file": "फ़ाइल डाउनलोड करें",
    "Code file downloaded.": "कोड फ़ाइल डाउनलोड हुई।",
    'greeting → "Hello, world!" · Nice work!': 'greeting → "Hello, world!" · बहुत बढ़िया!',
    "double(4) → 8 · Nice work!": "double(4) → 8 · बहुत बढ़िया!",
    'firstColor(["red", "blue"]) → "red" · Nice work!': 'firstColor(["red", "blue"]) → "red" · बहुत बढ़िया!',
    "Heading found · Nice work!": "हेडिंग मिल गई · बहुत बढ़िया!",
    "Link found · Nice work!": "लिंक मिल गया · बहुत बढ़िया!",
    ".card text is now rebeccapurple · Nice work!": ".card का टेक्स्ट अब rebeccapurple है · बहुत बढ़िया!",
    "Your learning path": "आपका सीखने का रास्ता",
    "This course is coming soon. Your Python lessons are ready to continue.": "यह पाठ्यक्रम जल्द आ रहा है। आप Python के पाठ जारी रख सकते हैं।",
    "JavaScript is coming soon.": "जावास्क्रिप्ट पाठ्यक्रम जल्द आ रहा है।",
    "Web development is coming soon.": "वेब डेवलपमेंट पाठ्यक्रम जल्द आ रहा है।",
    "Keep going with Python basics while we build this course.": "जब तक यह पाठ्यक्रम तैयार हो, Python की मूल बातें सीखते रहें।",
    "Your progress": "आपकी प्रगति",
    "Continue learning": "सीखना जारी रखें",
    "The next lesson is coming soon.": "अगला पाठ जल्द आ रहा है।",
    "This is the earliest available lesson.": "यह उपलब्ध सबसे पहला पाठ है।",
    "Plus preview active": "Plus प्रीव्यू चालू",
    "Plus (Demo)": "Plus (डेमो)",
    "Current plan: Plus (Demo)": "वर्तमान योजना: Plus (डेमो)",
    "Browser storage is unavailable; progress may not be saved.": "ब्राउज़र स्टोरेज उपलब्ध नहीं है; प्रगति सहेजी नहीं जा सकती।",
    "Language could not be saved.": "भाषा सहेजी नहीं जा सकी।",
    "Your progress and code drafts are saved in this browser.": "आपकी प्रगति और कोड ड्राफ़्ट इस ब्राउज़र में सहेजे गए हैं।",
    "JavaScript and Web development are coming up next.": "जावास्क्रिप्ट और वेब डेवलपमेंट आगे उपलब्ध होंगे।",
    "Python basics: 7 of 12 lessons complete.": "पायथन की मूल बातें: 12 में से 7 पाठ पूरे।",
    "first_price([4, 7, 2]) → 4  ·  Nice work!": "first_price([4, 7, 2]) → 4  ·  बहुत बढ़िया!",
    "sum_prices([4, 7, 2]) → 13  ·  Nice work!": "sum_prices([4, 7, 2]) → 13  ·  बहुत बढ़िया!",
    "count_prices([4, 7, 2]) → 3  ·  Nice work!": "count_prices([4, 7, 2]) → 3  ·  बहुत बढ़िया!",
    "/ 12 lessons": "/ 12 पाठ",
    "Main navigation": "मुख्य नेविगेशन",
    "Loop home": "Loop होम",
    "Loop — Learn to code by doing": "Loop — कोड करके सीखें",
    "Lesson and code editor": "पाठ और कोड एडिटर",
    "Code editor": "कोड एडिटर",
    "Python code editor": "Python कोड एडिटर",
    "AI tutor": "AI ट्यूटर",
    Locked: "लॉक है",
    "Unsaved changes": "बिना सहेजे बदलाव",
    "Language could not be saved.": "भाषा सहेजी नहीं जा सकी।"
  },
  te: {
    "Choose language": "భాషను ఎంచుకోండి",
    LEARN: "నేర్చుకోండి",
    Dashboard: "డాష్‌బోర్డ్",
    Practice: "ప్రాక్టీస్",
    "My courses": "నా కోర్సులు",
    "My progress": "నా ప్రగతి",
    "YOUR LEARNING PATH": "మీ అభ్యాస మార్గం",
    "Python basics": "పైథాన్ ప్రాథమికాలు",
    "JavaScript course, coming soon": "జావాస్క్రిప్ట్ కోర్సు త్వరలో",
    "Web development course, coming soon": "వెబ్ డెవలప్‌మెంట్ కోర్సు త్వరలో",
    "Up next": "తదుపరి",
    "You're building a great habit. Keep it going!": "మీరు మంచి అలవాటు ఏర్పరుచుకుంటున్నారు. కొనసాగించండి!",
    "5 day streak": "5 రోజుల అభ్యాస పరంపర",
    "View weekly learning activity": "వారపు అభ్యాసాన్ని చూడండి",
    "Weekly activity": "వారపు కార్యకలాపం",
    "Free plan": "ఉచిత ప్లాన్",
    Free: "ఉచితం",
    "Sam Taylor account": "Sam Taylor ఖాతా",
    "Account settings": "ఖాతా సెట్టింగ్‌లు",
    "Lists & loops": "జాబితాలు మరియు లూపులు",
    "Open menu": "మెనూను తెరవండి",
    "Close menu": "మెనూను మూసివేయండి",
    Help: "సహాయం",
    "Upgrade plan": "ప్లాన్‌ను అప్‌గ్రేడ్ చేయండి",
    "Manage Plus preview": "Plus ప్రివ్యూను నిర్వహించండి",
    "LESSON 08": "పాఠం 08",
    "Loops that make sense": "లూపులను సులభంగా అర్థం చేసుకోండి",
    "Let's teach your code to do the heavy lifting.": "కష్టమైన పనిని మీ కోడ్‌తో చేయిద్దాం.",
    "Let’s teach your code to do the heavy lifting.": "కష్టమైన పనిని మీ కోడ్‌తో చేయిద్దాం.",
    "YOUR PROGRESS": "మీ ప్రగతి",
    "QUICK CHALLENGE": "త్వరిత ఛాలెంజ్",
    Beginner: "ప్రారంభ స్థాయి",
    "Find the total": "మొత్తాన్ని కనుగొనండి",
    "You have a list of prices. Use a for loop to add them all up and return the total.": "మీ వద్ద ధరల జాబితా ఉంది. వాటిని కలిపి మొత్తం ఇవ్వడానికి for లూప్ ఉపయోగించండి.",
    EXAMPLE: "ఉదాహరణ",
    "Think about what value you need to keep track of as you loop.": "లూప్‌లో ఏ విలువను గమనిస్తూ ఉండాలో ఆలోచించండి.",
    "solution.py": "solution.py",
    "Python 3": "Python 3",
    "Ready to run": "రన్ చేయడానికి సిద్ధం",
    "Draft saved": "డ్రాఫ్ట్ సేవ్ అయింది",
    "Code reset": "కోడ్ రీసెట్ అయింది",
    "Challenge complete": "ఛాలెంజ్ పూర్తయింది",
    "Check your solution": "మీ పరిష్కారాన్ని తనిఖీ చేయండి",
    OUTPUT: "అవుట్‌పుట్",
    "Waiting for your code…": "మీ కోడ్ కోసం వేచి ఉంది…",
    "Run your solution to see what happens.": "ఏమి జరుగుతుందో చూడటానికి మీ పరిష్కారాన్ని రన్ చేయండి.",
    "Run code": "కోడ్‌ను రన్ చేయండి",
    "Skip for now": "ప్రస్తుతం దాటవేయండి",
    "Previous lesson": "మునుపటి పాఠం",
    "Next lesson": "తదుపరి పాఠం",
    "Your AI tutor": "మీ AI ట్యూటర్",
    "Here to help": "సహాయం చేయడానికి సిద్ధం",
    "TODAY, 10:42 AM": "ఈ రోజు, ఉదయం 10:42",
    "Hey Sam! 👋 Ready to make loops click?": "హాయ్ Sam! 👋 లూపులు నేర్చుకోవడానికి సిద్ధంగా ఉన్నారా?",
    "Hey Sam! Lists are all about keeping values organized.": "హాయ్ Sam! విలువలను క్రమంగా ఉంచడానికి జాబితాలు ఉపయోగపడతాయి.",
    "What index should you use to get the first price?": "మొదటి ధర కోసం ఏ index ఉపయోగించాలి?",
    "Index 0?": "Index 0?",
    "Exactly. Python starts list indexes at 0, so prices[0] gives the first item.": "ఖచ్చితంగా. Python జాబితాలు index 0తో మొదలవుతాయి; prices[0] మొదటి అంశాన్ని ఇస్తుంది.",
    "Try returning prices[0] from your function.": "మీ ఫంక్షన్‌లో prices[0]ను ఇవ్వండి.",
    "We’re adding up a list of prices today. What do you think we should start our total at?": "ఈ రోజు ధరల జాబితాను కలుపుదాం. totalను దేనితో ప్రారంభించాలి?",
    "Exactly! Starting at 0 gives us a clean slate. Then each price can add to it as we go.": "ఖచ్చితంగా. 0తో ప్రారంభిస్తే లెక్క సులభంగా ఉంటుంది. ప్రతి ధరను దానికి కలుపుకుంటూ వెళ్తాం.",
    "Try replacing pass with total += price inside the loop.": "లూప్‌లో pass స్థానంలో total += price రాయండి.",
    "Ready to count items with a loop?": "లూప్‌తో అంశాలను లెక్కించడానికి సిద్ధంగా ఉన్నారా?",
    "How can we keep track of how many prices we've visited?": "ఎన్ని ధరలను చూశామో ఎలా గమనించాలి?",
    "We can use a counter?": "కౌంటర్‌ను ఉపయోగించవచ్చా?",
    "Exactly. Start count at 0, then add 1 each time the loop sees a price.": "ఖచ్చితంగా. countను 0తో ప్రారంభించి, ప్రతి ధరకు 1 కలపండి.",
    "Try increasing count by 1 inside the loop.": "లూప్‌లో countను 1 పెంచండి.",
    "We’re adding up a list of prices today. What do you think we should start our": "ఈ రోజు ధరల జాబితాను కలుపుదాం. మన",
    "at?": "దేనితో ప్రారంభించాలి?",
    "I think it should start at 0?": "దీన్ని 0తో ప్రారంభించాలనుకుంటున్నాను?",
    "Exactly! Starting at": "ఖచ్చితంగా! దీనిని",
    "gives us a clean slate. Then each price can add to it as we go.": "తో ప్రారంభిస్తే లెక్క సులభంగా ఉంటుంది. ప్రతి ధరను దానికి కలుపుకుంటూ వెళ్తాం.",
    "Try replacing": "దీనిని మార్చి",
    "with the line that adds each price to": "ప్రతి ధరను దీనికి కలిపే పంక్తిని రాయండి",
    "Give me a hint": "ఒక సూచన ఇవ్వండి",
    "Can I get a hint?": "నాకు ఒక సూచన ఇవ్వగలరా?",
    "Explain this": "దీన్ని వివరించండి",
    "Can you explain how the loop works?": "లూప్ ఎలా పనిచేస్తుందో వివరించగలరా?",
    "Ask your tutor a question": "మీ ట్యూటర్‌ను ప్రశ్న అడగండి",
    "Ask me anything...": "ఏదైనా అడగండి...",
    "Send message": "సందేశం పంపండి",
    "Your tutor helps you learn, not just get answers.": "మీ ట్యూటర్ సమాధానాలే కాకుండా నేర్చుకోవడంలో సహాయపడుతుంది.",
    "Tutor options": "ట్యూటర్ ఎంపికలు",
    "Close dialog": "డైలాగ్‌ను మూసివేయండి",
    "Reset code": "కోడ్‌ను రీసెట్ చేయండి",
    "More editor options": "మరిన్ని ఎడిటర్ ఎంపికలు",
    "Open Python basics course": "పైథాన్ ప్రాథమిక కోర్సును తెరవండి",
    "JavaScript": "జావాస్క్రిప్ట్",
    "Web development": "వెబ్ డెవలప్‌మెంట్",
    "LESSON 07": "పాఠం 07",
    "LESSON 09": "పాఠం 09",
    "Lists that keep things tidy": "జాబితాలను క్రమబద్ధంగా ఉంచండి",
    "When loops meet lists": "లూపులు మరియు జాబితాలు",
    "Grab the first price": "మొదటి ధరను తీసుకోండి",
    "Count the prices": "ధరలను లెక్కించండి",
    "Return the first item from prices. Remember, Python lists start counting at index 0.": "pricesలోని మొదటి అంశాన్ని ఇవ్వండి. Python జాబితాల్లో లెక్కింపు index 0తో ప్రారంభమవుతుంది.",
    "Use a for loop to count how many prices are in the list, then return the count.": "జాబితాలోని ధరలను లెక్కించి, ఆ సంఖ్యను ఇవ్వడానికి for లూప్ ఉపయోగించండి.",
    "The first item in a list is at index 0.": "జాబితాలోని మొదటి అంశం index 0లో ఉంటుంది.",
    "Start a counter at 0, then increase it once for every price.": "కౌంటర్‌ను 0తో ప్రారంభించి, ప్రతి ధరకు ఒకసారి పెంచండి.",
    "Not quite yet": "ఇంకా సరైనది కాదు",
    "Check your loop": "మీ లూప్‌ను తనిఖీ చేయండి",
    "All tests passed": "అన్ని పరీక్షలు విజయవంతం",
    "Nice work!": "చాలా బాగా చేశారు!",
    "Challenge complete — you nailed it!": "ఛాలెంజ్ పూర్తయింది — అద్భుతం!",
    "Finish the challenge first": "ముందుగా ఛాలెంజ్‌ను పూర్తి చేయండి",
    "Run a correct solution to save this lesson and unlock the next one.": "ఈ పాఠాన్ని సేవ్ చేసి తదుపరిది తెరవడానికి సరైన పరిష్కారాన్ని రన్ చేయండి.",
    "Back to code": "కోడ్‌కు తిరిగి వెళ్లండి",
    "Skip this challenge?": "ఈ ఛాలెంజ్‌ను దాటవేయాలా?",
    "Your current code will be saved. You can return to this lesson later.": "మీ ప్రస్తుత కోడ్ సేవ్ అవుతుంది. తర్వాత ఈ పాఠానికి తిరిగి రావచ్చు.",
    "Keep practicing": "ప్రాక్టీస్ కొనసాగించండి",
    "Skip lesson": "పాఠాన్ని దాటవేయండి",
    "Skipped ahead. You can return to this lesson anytime.": "తదుపరి పాఠానికి వెళ్లారు. ఎప్పుడైనా తిరిగి రావచ్చు.",
    "Your account": "మీ ఖాతా",
    "Current plan: Free": "ప్రస్తుత ప్లాన్: ఉచితం",
    "Reset progress": "ప్రగతిని రీసెట్ చేయండి",
    "Reset your progress?": "మీ ప్రగతిని రీసెట్ చేయాలా?",
    "This restores the starting lesson and removes saved code and lesson completions from this browser.": "ఇది ప్రారంభ పాఠాన్ని తిరిగి తెచ్చి, ఈ బ్రౌజర్‌లోని సేవ్ చేసిన కోడ్ మరియు పూర్తయిన పాఠాలను తొలగిస్తుంది.",
    Cancel: "రద్దు చేయండి",
    Done: "పూర్తయింది",
    "Learning progress reset.": "అభ్యాస ప్రగతి రీసెట్ అయింది.",
    "Try Loop Plus": "Loop Plus ప్రయత్నించండి",
    "Preview extra practice challenges, saved learning paths, and deeper progress insights.": "అదనపు ఛాలెంజ్‌లు, సేవ్ చేసిన అభ్యాస మార్గాలు, మరింత ప్రగతిని చూడండి.",
    "This is a demo preview only; no payment is collected.": "ఇది డెమో ప్రివ్యూ మాత్రమే; చెల్లింపు తీసుకోబడదు.",
    "Not now": "ఇప్పుడు వద్దు",
    "Preview Plus": "Plus ప్రివ్యూ",
    "Plus preview enabled. No payment was made.": "Plus ప్రివ్యూ ప్రారంభమైంది. చెల్లింపు చేయలేదు.",
    "Manage your plan": "మీ ప్లాన్‌ను నిర్వహించండి",
    "Loop Plus preview is active in this demo.": "ఈ డెమోలో Loop Plus ప్రివ్యూ యాక్టివ్‌గా ఉంది.",
    "No payment is collected, and you can switch back to Free anytime.": "చెల్లింపు తీసుకోబడదు; ఎప్పుడైనా ఉచిత ప్లాన్‌కు మారవచ్చు.",
    "Switch to Free": "ఉచిత ప్లాన్‌కు మారండి",
    "Switched back to the Free plan.": "ఉచిత ప్లాన్‌కు తిరిగి మారారు.",
    "Your weekly activity": "మీ వారపు కార్యకలాపం",
    "You've practiced 5 days in a row.": "మీరు వరుసగా 5 రోజులు ప్రాక్టీస్ చేశారు.",
    "Keep the streak going by completing a coding challenge today.": "ఈ రోజు కోడింగ్ ఛాలెంజ్ పూర్తి చేసి మీ పరంపరను కొనసాగించండి.",
    "Go to practice": "ప్రాక్టీస్‌కు వెళ్లండి",
    "Editor options": "ఎడిటర్ ఎంపికలు",
    "Copy your current code or download it as a Python file.": "మీ ప్రస్తుత కోడ్‌ను కాపీ చేయండి లేదా Python ఫైల్‌గా డౌన్‌లోడ్ చేయండి.",
    "Copy code": "కోడ్‌ను కాపీ చేయండి",
    "Code copied to clipboard.": "కోడ్ క్లిప్‌బోర్డ్‌కు కాపీ అయింది.",
    "Clipboard unavailable": "క్లిప్‌బోర్డ్ అందుబాటులో లేదు",
    "The browser blocked clipboard access. Select the code in the editor and copy it manually.": "బ్రౌజర్ క్లిప్‌బోర్డ్ అనుమతిని నిరోధించింది. ఎడిటర్‌లో కోడ్‌ను ఎంచుకుని కాపీ చేయండి.",
    "Download .py": ".py డౌన్‌లోడ్ చేయండి",
    "Python solution downloaded.": "Python పరిష్కారం డౌన్‌లోడ్ అయింది.",
    "Tutor conversation": "ట్యూటర్ సంభాషణ",
    "Clear the current messages or restore the original lesson conversation.": "ప్రస్తుత సందేశాలను తొలగించండి లేదా పాఠం ప్రారంభ సంభాషణను తిరిగి పొందండి.",
    "Clear chat": "చాట్‌ను క్లియర్ చేయండి",
    "Reset chat": "చాట్‌ను రీసెట్ చేయండి",
    "Chat cleared. Ask me anything about the challenge.": "చాట్ క్లియర్ అయింది. ఛాలెంజ్ గురించి ఏదైనా అడగండి.",
    "I couldn't find a for loop over prices yet.": "pricesపై for లూప్ కనిపించలేదు.",
    "Expected 13. Hint: add each price to total inside the loop.": "13 రావాలి. సూచన: లూప్‌లో ప్రతి ధరను totalకు కలపండి.",
    "Expected 4. Hint: return prices[0].": "4 రావాలి. సూచన: prices[0]ను ఇవ్వండి.",
    "Expected 3. Hint: increase count by 1 inside the loop.": "3 రావాలి. సూచన: లూప్‌లో countను 1 పెంచండి.",
    "Inside the loop, combine the running total with the current price. The operator you need is +=.": "లూప్‌లో ప్రస్తుత ధరను మొత్తానికి కలపండి. ఇందుకు += ఆపరేటర్ ఉపయోగించండి.",
    "Python lists start at index 0, so prices[0] gives you the first item.": "Python జాబితాలు index 0తో మొదలవుతాయి; prices[0] మొదటి అంశాన్ని ఇస్తుంది.",
    "A for loop visits each price in turn. Add each one to total; when the loop ends, total contains the sum.": "for లూప్ ప్రతి ధరను ఒక్కొక్కటిగా చూస్తుంది. వాటిని totalకు కలపండి; లూప్ ముగిసినప్పుడు మొత్తం అందులో ఉంటుంది.",
    "A for loop visits each price once. Increase count on every pass, then return count after the loop.": "for లూప్ ప్రతి ధరను ఒక్కసారి చూస్తుంది. ప్రతి చక్రంలో count పెంచి, చివరలో ఇవ్వండి.",
    "Try returning prices[0] to get the first item.": "మొదటి అంశం కోసం prices[0]ను ఇవ్వండి.",
    "Try writing total += price inside the loop.": "లూప్‌లో total += price అని రాయండి.",
    "Try writing count += 1 inside the loop.": "లూప్‌లో count += 1 అని రాయండి.",
    "Good question! What should your function keep track of while it works through this list?": "మంచి ప్రశ్న! ఈ జాబితాపై పని చేస్తున్నప్పుడు మీ ఫంక్షన్ ఏ విలువను గమనించాలి?",
    "One more step": "మరో అడుగు",
    "Welcome back, Sam.": "తిరిగి స్వాగతం, Sam.",
    "Continue your Python practice from your last lesson.": "మీ చివరి పాఠం నుంచి Python అభ్యాసాన్ని కొనసాగించండి.",
    "Continue lesson": "పాఠాన్ని కొనసాగించండి",
    "Continue Python": "Python కొనసాగించండి",
    "View progress": "ప్రగతిని చూడండి",
    "Explore courses": "కోర్సులను చూడండి",
    "Choose a course or jump to a lesson.": "కోర్సును ఎంచుకోండి లేదా నేరుగా పాఠానికి వెళ్లండి.",
    "Lessons completed": "పూర్తి చేసిన పాఠాలు",
    "Available practice lessons": "అందుబాటులో ఉన్న అభ్యాస పాఠాలు",
    "Your practice lessons update as you complete each challenge.": "ప్రతి ఛాలెంజ్‌ను పూర్తి చేసినప్పుడు మీ అభ్యాస పాఠాలు నవీకరించబడతాయి.",
    "Open lesson": "పాఠాన్ని తెరవండి",
    Completed: "పూర్తయింది",
    "In progress": "కొనసాగుతోంది",
    "Not started": "ప్రారంభం కాలేదు",
    "Start course": "కోర్సును ప్రారంభించండి",
    "Start learning": "అభ్యాసాన్ని ప్రారంభించండి",
    "Open JavaScript course": "JavaScript కోర్సును తెరవండి",
    "Open Web development course": "వెబ్ డెవలప్‌మెంట్ కోర్సును తెరవండి",
    "JavaScript code editor": "JavaScript కోడ్ ఎడిటర్",
    "HTML code editor": "HTML కోడ్ ఎడిటర్",
    "CSS code editor": "CSS కోడ్ ఎడిటర్",
    "Build useful JavaScript skills one small step at a time.": "చిన్నచిన్న దశల్లో ఉపయోగకరమైన JavaScript నైపుణ్యాలను పెంచుకోండి.",
    "Create web pages with HTML and CSS, one step at a time.": "ఒక్కో దశలో HTML, CSSతో వెబ్ పేజీలను నిర్మించండి.",
    "Values and variables": "విలువలు మరియు వేరియబుల్స్",
    "Save a greeting": "శుభాకాంక్షను సేవ్ చేయండి",
    "Create a constant named greeting and set it to \"Hello, world!\".": "greeting పేరుతో const సృష్టించి, దానికి \"Hello, world!\" విలువ ఇవ్వండి.",
    "Use const to create a variable that should not be reassigned.": "మళ్లీ మార్చకూడని వేరియబుల్ కోసం const ఉపయోగించండి.",
    "Let's write your first JavaScript value.": "మీ మొదటి JavaScript విలువను రాయండి.",
    "Which keyword can store a value that should stay the same?": "మారకుండా ఉండే విలువను ఏ keywordలో నిల్వ చేయవచ్చు?",
    "Exactly. const names a value that you do not plan to reassign.": "సరిగ్గా. మళ్లీ మార్చనక్కర్లేని విలువకు const పేరు ఇస్తుంది.",
    "Set greeting to \"Hello, world!\".": "greeting విలువను \"Hello, world!\"గా పెట్టండి.",
    "A const declaration gives a readable name to a value. Here, greeting stores a string.": "const ప్రకటన విలువకు గుర్తుంచుకోగల పేరు ఇస్తుంది. ఇక్కడ greeting ఒక stringను నిల్వ చేస్తుంది.",
    "Set greeting to \"Hello, world!\" with const.": "constతో greeting విలువను \"Hello, world!\"గా పెట్టండి.",
    "Functions with parameters": "పారామీటర్లతో ఫంక్షన్‌లు",
    "Double the number": "సంఖ్యను రెట్టింపు చేయండి",
    "Write a function named double that returns its number parameter multiplied by 2.": "number పారామీటర్‌ను 2తో గుణించి ఇచ్చే double ఫంక్షన్ రాయండి.",
    "Return number * 2 from inside the function.": "ఫంక్షన్‌లో number * 2ను return చేయండి.",
    "Now let's give JavaScript a reusable instruction.": "ఇప్పుడు మళ్లీ ఉపయోగించగల JavaScript సూచనను రాయండి.",
    "What should the double function return?": "double ఫంక్షన్ ఏమి ఇవ్వాలి?",
    "Right. A function can accept a parameter and return a calculated value.": "అవును. ఫంక్షన్ పారామీటర్ తీసుకుని లెక్కించిన విలువను ఇవ్వగలదు.",
    "Return number * 2 inside double.": "doubleలో number * 2ను return చేయండి.",
    "The parameter is the input. Returning number * 2 sends the doubled value back to the caller.": "పారామీటర్ ఇన్‌పుట్. number * 2ను return చేస్తే రెట్టింపు విలువ తిరిగి వస్తుంది.",
    "Return number * 2 from inside double.": "doubleలో number * 2ను return చేయండి.",
    "Check your function": "మీ ఫంక్షన్‌ను తనిఖీ చేయండి",
    "Read from an array": "అర్రే నుంచి చదవండి",
    "Get the first color": "మొదటి రంగును పొందండి",
    "Return the first item from colors. JavaScript arrays start at index 0.": "colorsలోని మొదటి అంశాన్ని ఇవ్వండి. JavaScript అర్రేలు index 0తో మొదలవుతాయి.",
    "Use colors[0] to read the first item.": "మొదటి అంశాన్ని చదవడానికి colors[0] ఉపయోగించండి.",
    "Let's retrieve a value from a JavaScript array.": "JavaScript అర్రే నుంచి విలువను పొందండి.",
    "Which index points to the first array item?": "అర్రేలోని మొదటి అంశం ఏ indexలో ఉంటుంది?",
    "Exactly. Array indexes start at 0, so colors[0] is the first value.": "సరిగ్గా. అర్రే indexలు 0తో మొదలవుతాయి, కాబట్టి colors[0] మొదటి విలువ.",
    "Return colors[0] from firstColor.": "firstColor నుంచి colors[0]ను return చేయండి.",
    "Array indexes begin at zero. Reading colors[0] returns the first item.": "అర్రే indexలు సున్నాతో మొదలవుతాయి. colors[0] చదివితే మొదటి అంశం వస్తుంది.",
    "Check the array index": "అర్రే indexను తనిఖీ చేయండి",
    "Write your first heading": "మీ మొదటి శీర్షికను రాయండి",
    "Add a page heading": "పేజీ శీర్షికను జోడించండి",
    "Create an h1 heading that says \"My first page\".": "\"My first page\" అనే h1 శీర్షికను సృష్టించండి.",
    "Put the heading text between an opening and closing h1 tag.": "శీర్షికను తెరిచే, మూసే h1 ట్యాగ్‌ల మధ్య ఉంచండి.",
    "Let's start building a web page with HTML.": "HTMLతో వెబ్ పేజీని నిర్మించడం ప్రారంభిద్దాం.",
    "Which HTML tag represents the main page heading?": "ప్రధాన పేజీ శీర్షికకు ఏ HTML ట్యాగ్ ఉపయోగిస్తారు?",
    "Yes. An h1 is the main heading, and its text goes between the tags.": "అవును. h1 ప్రధాన శీర్షిక; దాని వచనం ట్యాగ్‌ల మధ్య ఉంటుంది.",
    "Write <h1>My first page</h1>.": "<h1>My first page</h1> అని రాయండి.",
    "HTML elements use an opening tag, content, and a closing tag. h1 marks the main heading.": "HTML మూలకంలో ప్రారంభ ట్యాగ్, విషయం, ముగింపు ట్యాగ్ ఉంటాయి. h1 ప్రధాన శీర్షికను సూచిస్తుంది.",
    "Check your heading": "మీ శీర్షికను తనిఖీ చేయండి",
    "Add an h1 element containing \"My first page\".": "\"My first page\" ఉన్న h1 మూలకాన్ని జోడించండి.",
    "Link to another page": "మరొక పేజీకి లింక్ చేయండి",
    "Add a useful link": "ఉపయోగకరమైన లింక్‌ను జోడించండి",
    "Create a link to https://example.com with the text \"Visit example\".": "\"Visit example\" అనే వచనంతో https://example.comకు లింక్ సృష్టించండి.",
    "Put the destination in href and the clickable words between the a tags.": "గమ్యాన్ని hrefలో, క్లిక్ చేసే పదాలను a ట్యాగ్‌ల మధ్య ఉంచండి.",
    "Now let's connect your page to another place.": "ఇప్పుడు మీ పేజీని మరో చోటుకు కలుపుదాం.",
    "Which attribute tells a link where to go?": "లింక్ ఎక్కడికి వెళ్లాలో తెలిపే attribute ఏది?",
    "Right. The href attribute stores a link's destination.": "అవును. href attribute లింక్ గమ్యాన్ని నిల్వ చేస్తుంది.",
    "Use href=\"https://example.com\" and the text \"Visit example\".": "href=\"https://example.com\" మరియు \"Visit example\" వచనాన్ని ఉపయోగించండి.",
    "The a element creates a link. Its href attribute holds the destination URL.": "a మూలకం లింక్‌ను సృష్టిస్తుంది. దాని href attribute గమ్య URLను కలిగి ఉంటుంది.",
    "Check your link": "మీ లింక్‌ను తనిఖీ చేయండి",
    "Add an a element linking to https://example.com with the text \"Visit example\".": "\"Visit example\" వచనంతో https://example.comకు a మూలకాన్ని జోడించండి.",
    "Style a card": "కార్డ్‌కు శైలి ఇవ్వండి",
    "Change the card color": "కార్డ్ రంగును మార్చండి",
    "Write a .card CSS rule that sets its color to rebeccapurple.": "రంగును rebeccapurpleగా చేసే .card CSS నియమాన్ని రాయండి.",
    "Start with .card, then set color inside the braces.": ".cardతో ప్రారంభించి, కర్లీ బ్రేస్‌లలో colorను సెట్ చేయండి.",
    "Let's add a visual style with CSS.": "CSSతో దృశ్య శైలిని జోడిద్దాం.",
    "Which CSS property changes the text color?": "వచన రంగును మార్చే CSS property ఏది?",
    "Exactly. Put the color declaration inside the .card rule.": "సరిగ్గా. రంగు ప్రకటనను .card నియమంలో ఉంచండి.",
    "Set color: rebeccapurple inside .card.": ".cardలో color: rebeccapurple సెట్ చేయండి.",
    "A CSS rule starts with a selector. Declarations inside its braces style matching elements.": "CSS నియమం selectorతో మొదలవుతుంది. దాని బ్రేస్‌లలోని ప్రకటనలు సరిపోయే మూలకాలకు శైలి ఇస్తాయి.",
    "Check your CSS rule": "మీ CSS నియమాన్ని తనిఖీ చేయండి",
    "Set color: rebeccapurple inside the .card rule.": ".card నియమంలో color: rebeccapurple సెట్ చేయండి.",
    "Copy your current code or download the current file.": "మీ కోడ్‌ను కాపీ చేయండి లేదా ప్రస్తుత ఫైల్‌ను డౌన్‌లోడ్ చేయండి.",
    "Download file": "ఫైల్‌ను డౌన్‌లోడ్ చేయండి",
    "Code file downloaded.": "కోడ్ ఫైల్ డౌన్‌లోడ్ అయింది.",
    'greeting → "Hello, world!" · Nice work!': 'greeting → "Hello, world!" · చాలా బాగా చేశారు!',
    "double(4) → 8 · Nice work!": "double(4) → 8 · చాలా బాగా చేశారు!",
    'firstColor(["red", "blue"]) → "red" · Nice work!': 'firstColor(["red", "blue"]) → "red" · చాలా బాగా చేశారు!',
    "Heading found · Nice work!": "శీర్షిక దొరికింది · చాలా బాగా చేశారు!",
    "Link found · Nice work!": "లింక్ దొరికింది · చాలా బాగా చేశారు!",
    ".card text is now rebeccapurple · Nice work!": ".card వచనం ఇప్పుడు rebeccapurple · చాలా బాగా చేశారు!",
    "Your learning path": "మీ అభ్యాస మార్గం",
    "This course is coming soon. Your Python lessons are ready to continue.": "ఈ కోర్సు త్వరలో వస్తుంది. మీరు Python పాఠాలను కొనసాగించవచ్చు.",
    "JavaScript is coming soon.": "జావాస్క్రిప్ట్ కోర్సు త్వరలో వస్తుంది.",
    "Web development is coming soon.": "వెబ్ డెవలప్‌మెంట్ కోర్సు త్వరలో వస్తుంది.",
    "Keep going with Python basics while we build this course.": "ఈ కోర్సును సిద్ధం చేసేలోపు Python ప్రాథమికాలను కొనసాగించండి.",
    "Your progress": "మీ ప్రగతి",
    "Continue learning": "నేర్చుకోవడం కొనసాగించండి",
    "The next lesson is coming soon.": "తదుపరి పాఠం త్వరలో వస్తుంది.",
    "This is the earliest available lesson.": "ఇది అందుబాటులో ఉన్న మొదటి పాఠం.",
    "Plus preview active": "Plus ప్రివ్యూ యాక్టివ్",
    "Plus (Demo)": "Plus (డెమో)",
    "Current plan: Plus (Demo)": "ప్రస్తుత ప్లాన్: Plus (డెమో)",
    "Browser storage is unavailable; progress may not be saved.": "బ్రౌజర్ స్టోరేజ్ అందుబాటులో లేదు; ప్రగతి సేవ్ కాకపోవచ్చు.",
    "Language could not be saved.": "భాషను సేవ్ చేయలేకపోయాం.",
    "Your progress and code drafts are saved in this browser.": "మీ ప్రగతి మరియు కోడ్ డ్రాఫ్ట్‌లు ఈ బ్రౌజర్‌లో సేవ్ అయ్యాయి.",
    "JavaScript and Web development are coming up next.": "జావాస్క్రిప్ట్ మరియు వెబ్ డెవలప్‌మెంట్ తదుపరి వస్తాయి.",
    "Python basics: 7 of 12 lessons complete.": "పైథాన్ ప్రాథమికాలు: 12లో 7 పాఠాలు పూర్తయ్యాయి.",
    "first_price([4, 7, 2]) → 4  ·  Nice work!": "first_price([4, 7, 2]) → 4  ·  చాలా బాగా చేశారు!",
    "sum_prices([4, 7, 2]) → 13  ·  Nice work!": "sum_prices([4, 7, 2]) → 13  ·  చాలా బాగా చేశారు!",
    "count_prices([4, 7, 2]) → 3  ·  Nice work!": "count_prices([4, 7, 2]) → 3  ·  చాలా బాగా చేశారు!",
    "/ 12 lessons": "/ 12 పాఠాలు",
    "Main navigation": "ప్రధాన నావిగేషన్",
    "Loop home": "Loop హోమ్",
    "Loop — Learn to code by doing": "Loop — కోడ్ చేస్తూ నేర్చుకోండి",
    "Lesson and code editor": "పాఠం మరియు కోడ్ ఎడిటర్",
    "Code editor": "కోడ్ ఎడిటర్",
    "Python code editor": "Python కోడ్ ఎడిటర్",
    "AI tutor": "AI ట్యూటర్",
    Locked: "లాక్ చేయబడింది",
    "Unsaved changes": "సేవ్ చేయని మార్పులు",
    "Language could not be saved.": "భాషను సేవ్ చేయలేకపోయాం."
  }
};

const lessons = {
  7: {
    title: "Lists that keep things tidy",
    duration: "10 MIN",
    challenge: "Grab the first price",
    description: "Return the first item from prices. Remember, Python lists start counting at index 0.",
    exampleInput: "prices = [4, 7, 2]",
    exampleOutput: "4",
    hint: "The first item in a list is at index 0.",
    tutorGreeting: "Hey Sam! Lists are all about keeping values organized.",
    tutorPrompt: "What index should you use to get the first price?",
    tutorStarter: "Index 0?",
    tutorResponse: "Exactly. Python starts list indexes at 0, so prices[0] gives the first item.",
    tutorTip: "Try returning prices[0] from your function.",
    initialCode: `def first_price(prices):
    # Return the first price
    pass`,
    check(source) {
      const correct = /return\s+prices\s*\[\s*0\s*\]/.test(source);
      return correct
        ? { success: true, output: "first_price([4, 7, 2]) → 4  ·  Nice work!" }
        : { success: false, state: "Not quite yet", output: "Expected 4. Hint: return prices[0]." };
    }
  },
  8: {
    title: "Loops that make sense",
    duration: "12 MIN",
    challenge: "Find the total",
    description: "You have a list of prices. Use a for loop to add them all up and return the total.",
    exampleInput: "prices = [4, 7, 2]",
    exampleOutput: "13",
    hint: "Think about what value you need to keep track of as you loop.",
    tutorGreeting: "Hey Sam! 👋 Ready to make loops click?",
    tutorPrompt: "We’re adding up a list of prices today. What do you think we should start our total at?",
    tutorStarter: "I think it should start at 0?",
    tutorResponse: "Exactly! Starting at 0 gives us a clean slate. Then each price can add to it as we go.",
    tutorTip: "Try replacing pass with total += price inside the loop.",
    initialCode: `def sum_prices(prices):
    total = 0

    for price in prices:
        # Add each price to the total
        pass

    return total`,
    check(source) {
      const hasLoop = /for\s+\w+\s+in\s+prices\s*:/.test(source);
      const addsPrice = /total\s*\+=\s*price/.test(source);
      const hasReturn = /return\s+total/.test(source);
      const stillPasses = /^\s*pass\s*$/m.test(source);
      if (!hasLoop) {
        return { success: false, state: "Check your loop", output: "I couldn't find a for loop over prices yet." };
      }
      return addsPrice && hasReturn && !stillPasses
        ? { success: true, output: "sum_prices([4, 7, 2]) → 13  ·  Nice work!" }
        : { success: false, state: "Not quite yet", output: "Expected 13. Hint: add each price to total inside the loop." };
    }
  },
  9: {
    title: "When loops meet lists",
    duration: "14 MIN",
    challenge: "Count the prices",
    description: "Use a for loop to count how many prices are in the list, then return the count.",
    exampleInput: "prices = [4, 7, 2]",
    exampleOutput: "3",
    hint: "Start a counter at 0, then increase it once for every price.",
    tutorGreeting: "Ready to count items with a loop?",
    tutorPrompt: "How can we keep track of how many prices we've visited?",
    tutorStarter: "We can use a counter?",
    tutorResponse: "Exactly. Start count at 0, then add 1 each time the loop sees a price.",
    tutorTip: "Try increasing count by 1 inside the loop.",
    initialCode: `def count_prices(prices):
    count = 0

    for price in prices:
        # Count each price
        pass

    return count`,
    check(source) {
      const hasLoop = /for\s+\w+\s+in\s+prices\s*:/.test(source);
      const incrementsCount = /count\s*\+=\s*1/.test(source) || /count\s*=\s*count\s*\+\s*1/.test(source);
      const hasReturn = /return\s+count/.test(source);
      const stillPasses = /^\s*pass\s*$/m.test(source);
      if (!hasLoop) {
        return { success: false, state: "Check your loop", output: "I couldn't find a for loop over prices yet." };
      }
      return incrementsCount && hasReturn && !stillPasses
        ? { success: true, output: "count_prices([4, 7, 2]) → 3  ·  Nice work!" }
        : { success: false, state: "Not quite yet", output: "Expected 3. Hint: increase count by 1 inside the loop." };
    }
  }
};

const javascriptLessons = {
  1: {
    title: "Values and variables",
    duration: "8 MIN",
    challenge: "Save a greeting",
    description: "Create a constant named greeting and set it to \"Hello, world!\".",
    exampleInput: 'const greeting = "Hello, world!";',
    exampleOutput: "Hello, world!",
    hint: "Use const to create a variable that should not be reassigned.",
    tutorGreeting: "Let's write your first JavaScript value.",
    tutorPrompt: "Which keyword can store a value that should stay the same?",
    tutorStarter: "const?",
    tutorResponse: "Exactly. const names a value that you do not plan to reassign.",
    tutorTip: 'Set greeting to "Hello, world!".',
    explanation: "A const declaration gives a readable name to a value. Here, greeting stores a string.",
    editorLanguage: "JavaScript",
    fileName: "solution.js",
    fileIcon: "JS",
    initialCode: 'const greeting = "";',
    check(source) {
      const correct = /const\s+greeting\s*=\s*["']Hello,\s*world!["']\s*;?/.test(source);
      return correct
        ? { success: true, output: 'greeting → "Hello, world!" · Nice work!' }
        : { success: false, state: "Not quite yet", output: 'Set greeting to "Hello, world!" with const.' };
    }
  },
  2: {
    title: "Functions with parameters",
    duration: "10 MIN",
    challenge: "Double the number",
    description: "Write a function named double that returns its number parameter multiplied by 2.",
    exampleInput: "double(4)",
    exampleOutput: "8",
    hint: "Return number * 2 from inside the function.",
    tutorGreeting: "Now let's give JavaScript a reusable instruction.",
    tutorPrompt: "What should the double function return?",
    tutorStarter: "The number times two?",
    tutorResponse: "Right. A function can accept a parameter and return a calculated value.",
    tutorTip: "Return number * 2 inside double.",
    explanation: "The parameter is the input. Returning number * 2 sends the doubled value back to the caller.",
    editorLanguage: "JavaScript",
    fileName: "solution.js",
    fileIcon: "JS",
    initialCode: "function double(number) {\n  // Return the number times two\n}",
    check(source) {
      const correct = /function\s+double\s*\(\s*number\s*\)\s*\{[\s\S]*return\s+number\s*\*\s*2\s*;?[\s\S]*\}/.test(source);
      return correct
        ? { success: true, output: "double(4) → 8 · Nice work!" }
        : { success: false, state: "Check your function", output: "Return number * 2 from inside double." };
    }
  },
  3: {
    title: "Read from an array",
    duration: "10 MIN",
    challenge: "Get the first color",
    description: "Return the first item from colors. JavaScript arrays start at index 0.",
    exampleInput: 'colors = ["red", "blue"]',
    exampleOutput: "red",
    hint: "Use colors[0] to read the first item.",
    tutorGreeting: "Let's retrieve a value from a JavaScript array.",
    tutorPrompt: "Which index points to the first array item?",
    tutorStarter: "Index 0?",
    tutorResponse: "Exactly. Array indexes start at 0, so colors[0] is the first value.",
    tutorTip: "Return colors[0] from firstColor.",
    explanation: "Array indexes begin at zero. Reading colors[0] returns the first item.",
    editorLanguage: "JavaScript",
    fileName: "solution.js",
    fileIcon: "JS",
    initialCode: "function firstColor(colors) {\n  // Return the first color\n}",
    check(source) {
      const correct = /function\s+firstColor\s*\(\s*colors\s*\)\s*\{[\s\S]*return\s+colors\s*\[\s*0\s*\]\s*;?[\s\S]*\}/.test(source);
      return correct
        ? { success: true, output: 'firstColor(["red", "blue"]) → "red" · Nice work!' }
        : { success: false, state: "Check the array index", output: "Return colors[0] from firstColor." };
    }
  }
};

const webLessons = {
  1: {
    title: "Write your first heading",
    duration: "8 MIN",
    challenge: "Add a page heading",
    description: "Create an h1 heading that says \"My first page\".",
    exampleInput: "<h1>My first page</h1>",
    exampleOutput: "A large page heading",
    hint: "Put the heading text between an opening and closing h1 tag.",
    tutorGreeting: "Let's start building a web page with HTML.",
    tutorPrompt: "Which HTML tag represents the main page heading?",
    tutorStarter: "h1?",
    tutorResponse: "Yes. An h1 is the main heading, and its text goes between the tags.",
    tutorTip: "Write <h1>My first page</h1>.",
    explanation: "HTML elements use an opening tag, content, and a closing tag. h1 marks the main heading.",
    editorLanguage: "HTML",
    fileName: "index.html",
    fileIcon: "</>",
    initialCode: "<h1></h1>",
    check(source) {
      const correct = /<h1(?:\s[^>]*)?>\s*My first page\s*<\/h1>/i.test(source);
      return correct
        ? { success: true, output: "Heading found · Nice work!" }
        : { success: false, state: "Check your heading", output: 'Add an h1 element containing "My first page".' };
    }
  },
  2: {
    title: "Link to another page",
    duration: "10 MIN",
    challenge: "Add a useful link",
    description: "Create a link to https://example.com with the text \"Visit example\".",
    exampleInput: '<a href="https://example.com">Visit example</a>',
    exampleOutput: "A clickable link",
    hint: "Put the destination in href and the clickable words between the a tags.",
    tutorGreeting: "Now let's connect your page to another place.",
    tutorPrompt: "Which attribute tells a link where to go?",
    tutorStarter: "href?",
    tutorResponse: "Right. The href attribute stores a link's destination.",
    tutorTip: 'Use href="https://example.com" and the text "Visit example".',
    explanation: "The a element creates a link. Its href attribute holds the destination URL.",
    editorLanguage: "HTML",
    fileName: "index.html",
    fileIcon: "</>",
    initialCode: '<a href="">Visit example</a>',
    check(source) {
      const hasHref = /<a\b[^>]*href\s*=\s*["']https:\/\/example\.com["'][^>]*>/i.test(source);
      const hasText = /<a\b[^>]*>[\s\S]*Visit example[\s\S]*<\/a>/i.test(source);
      return hasHref && hasText
        ? { success: true, output: "Link found · Nice work!" }
        : { success: false, state: "Check your link", output: 'Add an a element linking to https://example.com with the text "Visit example".' };
    }
  },
  3: {
    title: "Style a card",
    duration: "10 MIN",
    challenge: "Change the card color",
    description: "Write a .card CSS rule that sets its color to rebeccapurple.",
    exampleInput: ".card { color: rebeccapurple; }",
    exampleOutput: "Purple card text",
    hint: "Start with .card, then set color inside the braces.",
    tutorGreeting: "Let's add a visual style with CSS.",
    tutorPrompt: "Which CSS property changes the text color?",
    tutorStarter: "color?",
    tutorResponse: "Exactly. Put the color declaration inside the .card rule.",
    tutorTip: "Set color: rebeccapurple inside .card.",
    explanation: "A CSS rule starts with a selector. Declarations inside its braces style matching elements.",
    editorLanguage: "CSS",
    fileName: "styles.css",
    fileIcon: "</>",
    initialCode: ".card {\n  color: ;\n}",
    check(source) {
      const correct = /\.card\s*\{[^}]*\bcolor\s*:\s*rebeccapurple\s*;?[^}]*\}/i.test(source);
      return correct
        ? { success: true, output: ".card text is now rebeccapurple · Nice work!" }
        : { success: false, state: "Check your CSS rule", output: "Set color: rebeccapurple inside the .card rule." };
    }
  }
};

const courseLessons = {
  python: lessons,
  javascript: javascriptLessons,
  web: webLessons
};
const courseNames = {
  python: "Python basics",
  javascript: "JavaScript",
  web: "Web development"
};
const courseSubtitles = {
  python: "Let’s teach your code to do the heavy lifting.",
  javascript: "Build useful JavaScript skills one small step at a time.",
  web: "Create web pages with HTML and CSS, one step at a time."
};
const courseTotals = {
  python: 12,
  javascript: Object.keys(javascriptLessons).length,
  web: Object.keys(webLessons).length
};

function loadState() {
  const defaultState = () => ({
    course: "python",
    lessonByCourse: { python: 8, javascript: 1, web: 1 },
    completed: new Set(defaultCompleted),
    courseCompleted: { javascript: new Set(), web: new Set() },
    codeByLesson: {},
    plan: "Free"
  });
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object") {
      return defaultState();
    }
    const lessonByCourse = { python: 8, javascript: 1, web: 1 };
    if (saved.lessonByCourse && typeof saved.lessonByCourse === "object") {
      Object.keys(courseLessons).forEach((course) => {
        const lesson = Number(saved.lessonByCourse[course]);
        if (courseLessons[course][lesson]) lessonByCourse[course] = lesson;
      });
    } else if (saved.course && courseLessons[saved.course] && courseLessons[saved.course][saved.lesson]) {
      lessonByCourse[saved.course] = saved.lesson;
    } else if (lessons[saved.lesson]) {
      lessonByCourse.python = saved.lesson;
    }
    const course = courseLessons[saved.course] ? saved.course : "python";
    const completed = Array.isArray(saved.completed)
      ? new Set(saved.completed.filter((number) => Number.isInteger(number) && number >= 1 && number <= 12))
      : new Set(defaultCompleted);
    const courseCompleted = { javascript: new Set(), web: new Set() };
    Object.keys(courseCompleted).forEach((courseId) => {
      const savedCompleted = saved.courseCompleted && saved.courseCompleted[courseId];
      if (Array.isArray(savedCompleted)) {
        courseCompleted[courseId] = new Set(
          savedCompleted.filter((number) => Number.isInteger(number) && courseLessons[courseId][number])
        );
      }
    });
    const codeByLesson = saved.codeByLesson && typeof saved.codeByLesson === "object"
      ? saved.codeByLesson
      : {};
    const plan = saved.plan === "Plus (Demo)" ? saved.plan : "Free";
    return { course, lessonByCourse, completed, courseCompleted, codeByLesson, plan };
  } catch {
    return defaultState();
  }
}

const state = loadState();
let activeCourse = state.course;
let activeLesson = state.lessonByCourse[activeCourse];
let toastTimer;
let tutorReplyTimer;
let storageWarningShown = false;
let currentLanguage = loadLanguage();

function loadLanguage() {
  try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    return savedLanguage === "hi" || savedLanguage === "te" ? savedLanguage : "en";
  } catch {
    return "en";
  }
}

function englishPhrase(value) {
  for (const language of Object.keys(translations)) {
    const match = Object.entries(translations[language]).find(([, translated]) => translated === value);
    if (match) return match[0];
  }
  const dynamicPatterns = [
    [/^पाठ (\d+)$/, "LESSON"],
    [/^పాఠం (\d+)$/, "LESSON"],
    [/^(\d+) मिनट$/, "MIN"],
    [/^(\d+) నిమిషాలు$/, "MIN"],
    [/^(\d+) में से (\d+) पाठ$/, "lesson count"],
    [/^(\d+)లో (\d+) పాఠాలు$/, "lesson count"],
    [/^\/ (\d+) पाठ$/, "lesson total"],
    [/^\/ (\d+) పాఠాలు$/, "lesson total"],
    [/^(\d+) दिन की लगातार सीख$/, "day streak"],
    [/^(\d+) రోజుల అభ్యాస పరంపర$/, "day streak"],
    [/^12 में से (\d+) पाठ$/, "lessons"],
    [/^12లో (\d+) పాఠాలు$/, "lessons"],
    [/^12 में से (\d+) पाठ पूरे।$/, "lessons complete"],
    [/^12లో (\d+) పాఠాలు పూర్తయ్యాయి\.$/, "lessons complete"],
    [/^(\d+) में से (\d+) पाठ पूरे।$/, "lesson count complete"],
    [/^(\d+)లో (\d+) పాఠాలు పూర్తయ్యాయి\.$/, "lesson count complete"],
    [/^पायथन की मूल बातें: 12 में से (\d+) पाठ पूरे।$/, "Python progress"],
    [/^పైథాన్ ప్రాథమికాలు: 12లో (\d+) పాఠాలు పూర్తయ్యాయి\.$/, "Python progress"],
    [/^उपलब्ध अभ्यास पाठों में से (\d+) पूरे हुए।$/, "available lessons"],
    [/^అందుబాటులో ఉన్న ప్రాక్టీస్ పాఠాల్లో (\d+) పూర్తయ్యాయి\.$/, "available lessons"],
    [/^12 में से (\d+) पाठ पूरे। आपकी प्रगति इस ब्राउज़र में सहेजी गई है।$/, "saved progress"],
    [/^12లో (\d+) పాఠాలు పూర్తయ్యాయి\. మీ ప్రగతి ఈ బ్రౌజర్‌లో సేవ్ అయింది\.$/, "saved progress"],
    [/^12 में से (\d+) पाठ पूरे। आगे बढ़ने के लिए वहीं से जारी रखें।$/, "dashboard progress"],
    [/^12లో (\d+) పాఠాలు పూర్తయ్యాయి\. మీరు వదిలిన చోటు నుంచి కొనసాగించండి\.$/, "dashboard progress"]
  ];
  for (const [pattern, type] of dynamicPatterns) {
    const match = value.match(pattern);
    if (!match) continue;
    if (type === "LESSON") return `LESSON ${match[1]}`;
    if (type === "MIN") return `${match[1]} MIN`;
    if (type === "day streak") return `${match[1]} day streak`;
    if (type === "lessons") return `${match[1]} of 12 lessons`;
    if (type === "lesson count") return `${match[2]} of ${match[1]} lessons`;
    if (type === "lesson total") return `/ ${match[1]} lessons`;
    if (type === "lessons complete") return `${match[1]} of 12 lessons complete.`;
    if (type === "lesson count complete") return `${match[2]} of ${match[1]} lessons complete.`;
    if (type === "/ 12 lessons") return "/ 12 lessons";
    if (type === "Python progress") return `Python basics: ${match[1]} of 12 lessons complete.`;
    if (type === "available lessons") return `${match[1]} of the available practice lessons completed.`;
    if (type === "saved progress") return `${match[1]} of 12 lessons complete. Your progress is saved in this browser.`;
    if (type === "dashboard progress") return `${match[1]} of 12 lessons complete. Continue where you left off.`;
  }
  return value;
}

function translatePhrase(value) {
  const phrase = englishPhrase(value);
  if (currentLanguage === "en") return phrase;
  const dictionary = translations[currentLanguage];
  if (dictionary[phrase]) return dictionary[phrase];

  let match = phrase.match(/^(\d+) of 12 lessons$/);
  if (match) {
    return currentLanguage === "hi"
      ? `12 में से ${match[1]} पाठ`
      : `12లో ${match[1]} పాఠాలు`;
  }
  match = phrase.match(/^(\d+) of 12 lessons complete\.$/);
  if (match) {
    return currentLanguage === "hi"
      ? `12 में से ${match[1]} पाठ पूरे।`
      : `12లో ${match[1]} పాఠాలు పూర్తయ్యాయి.`;
  }
  match = phrase.match(/^(\d+) of (\d+) lessons complete\.$/);
  if (match) {
    return currentLanguage === "hi"
      ? `${match[2]} में से ${match[1]} पाठ पूरे।`
      : `${match[2]}లో ${match[1]} పాఠాలు పూర్తయ్యాయి.`;
  }
  match = phrase.match(/^(\d+) of (\d+) lessons$/);
  if (match) {
    return currentLanguage === "hi"
      ? `${match[2]} में से ${match[1]} पाठ`
      : `${match[2]}లో ${match[1]} పాఠాలు`;
  }
  match = phrase.match(/^\/ (\d+) lessons$/);
  if (match) {
    return currentLanguage === "hi" ? `/ ${match[1]} पाठ` : `/ ${match[1]} పాఠాలు`;
  }
  match = phrase.match(/^LESSON (\d+)$/);
  if (match) return currentLanguage === "hi" ? `पाठ ${match[1]}` : `పాఠం ${match[1]}`;
  match = phrase.match(/^(\d+) MIN$/);
  if (match) return currentLanguage === "hi" ? `${match[1]} मिनट` : `${match[1]} నిమిషాలు`;
  match = phrase.match(/^(\d+) day streak$/);
  if (match) return currentLanguage === "hi" ? `${match[1]} दिन की लगातार सीख` : `${match[1]} రోజుల అభ్యాస పరంపర`;
  match = phrase.match(/^(\d+) of the available practice lessons completed\.$/);
  if (match) {
    return currentLanguage === "hi"
      ? `उपलब्ध अभ्यास पाठों में से ${match[1]} पूरे हुए।`
      : `అందుబాటులో ఉన్న ప్రాక్టీస్ పాఠాల్లో ${match[1]} పూర్తయ్యాయి.`;
  }
  match = phrase.match(/^(\d+) of 12 lessons complete\. Continue where you left off\.$/);
  if (match) {
    return currentLanguage === "hi"
      ? `12 में से ${match[1]} पाठ पूरे
