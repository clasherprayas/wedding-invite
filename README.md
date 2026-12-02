# मराठी बौद्ध विवाह निमंत्रण — मोफत वेबसाइट

## फाइल्स
- `index.html` — वेबसाइटचा मजकूर आणि विभाग
- `style.css` — डिझाइन
- `script.js` — नाव, तारीख, वेळ, स्थळ, कार्यक्रम आणि WhatsApp शेअरिंग

## तपशील कसे बदलायचे?
`script.js` उघडा. सुरुवातीला `INVITATION` नावाचा भाग आहे. त्यातील नमुना माहिती बदला:
- `groom`, `bride`
- `groomParents`, `brideParents`
- `dateISO`, `dateText`, `timeText`
- `venue`, `address`, `mapUrl`
- `familySignature`
- `schedule`

`dateISO` चे स्वरूप: `YYYY-MM-DDTHH:MM:SS+05:30`

## GitHub Pages वर मोफत प्रकाशित करा
1. GitHub वर लॉग इन करून नवीन Public repository तयार करा.
2. या ZIP मधील तीन वेबसाइट फाइल्स (`index.html`, `style.css`, `script.js`) repository च्या root मध्ये upload करा.
3. Repository → Settings → Pages उघडा.
4. “Deploy from a branch” निवडा.
5. Branch `main` आणि folder `/ (root)` निवडून Save करा.
6. काही मिनिटांनी GitHub Pages ची वेबसाइट लिंक तयार होईल. ती WhatsApp वर पाठवा.

टीप: ही नमुना पत्रिका आहे. प्रकाशित करण्यापूर्वी सर्व चौकोनी कंसातील मजकूर आणि नमुना माहिती बदला.


## WhatsApp वर सुंदर लिंक Preview कसा दिसेल?
1. `index.html` मधील `og:image` आणि `og:url` मध्ये तुमची खरी GitHub Pages लिंक टाका.
   - उदाहरण: `https://username.github.io/wedding-invite/preview.png`
   - `og:url` मध्ये: `https://username.github.io/wedding-invite/`
2. `preview.png` ही फाइलसुद्धा repository च्या root मध्ये upload करा.
3. GitHub Pages publish झाल्यावर ती वेबसाइट लिंक WhatsApp वर पाठवा.
4. WhatsApp कधी कधी जुना preview cache करतो. बदल दिसत नसल्यास थोडा वेळ थांबा किंवा URL मध्ये `?v=2` जोडून share करा.

महत्त्वाचे: WhatsApp preview दाखवण्यासाठी वेबसाइट सार्वजनिक आणि HTTPS वर उपलब्ध असणे आवश्यक आहे. Preview image मध्ये सध्या नमुना नावे आहेत; खरी नावे टाकल्यानंतर `preview.png` देखील अपडेट करा.
