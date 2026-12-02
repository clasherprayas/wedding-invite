// सर्व निमंत्रण तपशील येथे बदला. बदल केल्यानंतर फाइल सेव्ह करा.
const INVITATION = {
  groom: "आदित्य",
  bride: "सायली",
  groomPrefix: "चि.",
  bridePrefix: "चि. सौ. कां.",
  groomParents: "सौ. व श्री. [वराच्या आई-वडिलांची नावे]",
  brideParents: "सौ. व श्री. [वधूच्या आई-वडिलांची नावे]",
  dateISO: "2026-12-20T11:00:00+05:30", // YYYY-MM-DDTHH:MM:SS+05:30
  dateText: "२० डिसेंबर २०२६",
  timeText: "सकाळी ११:०० वाजता",
  venue: "[मंगल कार्यालयाचे नाव]",
  address: "[संपूर्ण पत्ता, परिसर, शहर]",
  mapUrl: "https://maps.google.com/?q=Pune",
  familySignature: "आदित्य व सायली यांचे परिवार",
  schedule: [
    ["सकाळी १०:३०", "आगमन व स्वागत"],
    ["सकाळी ११:००", "विवाह सोहळा"],
    ["दुपारी १२:३०", "स्नेहभोजन"]
  ]
};

const $ = id => document.getElementById(id);
$("groomHero").textContent = `${INVITATION.groomPrefix} ${INVITATION.groom}`;
$("brideHero").textContent = `${INVITATION.bridePrefix} ${INVITATION.bride}`;
$("groomName").textContent = INVITATION.groom;
$("brideName").textContent = INVITATION.bride;
$("groomFamily").textContent = INVITATION.groomParents;
$("brideFamily").textContent = INVITATION.brideParents;
$("heroDate").textContent = INVITATION.dateText;
$("fullDate").textContent = INVITATION.dateText;
$("eventTime").textContent = INVITATION.timeText;
$("venueShort").textContent = INVITATION.venue;
$("venueName").textContent = INVITATION.venue;
$("venueAddress").textContent = INVITATION.address;
$("mapLink").href = INVITATION.mapUrl;
$("familySignature").textContent = INVITATION.familySignature;

const date = new Date(INVITATION.dateISO);
const months = ["जानेवारी","फेब्रुवारी","मार्च","एप्रिल","मे","जून","जुलै","ऑगस्ट","सप्टेंबर","ऑक्टोबर","नोव्हेंबर","डिसेंबर"];
const weekdays = ["रविवार","सोमवार","मंगळवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];
const marathiDigits = n => String(n).replace(/\d/g, d => "०१२३४५६७८९"[Number(d)]);
$("month").textContent = months[date.getMonth()];
$("day").textContent = marathiDigits(date.getDate());
$("weekday").textContent = weekdays[date.getDay()];

$("schedule").innerHTML = INVITATION.schedule.map(item =>
  `<div class="timeline-item"><span>${item[0]}</span><p>${item[1]}</p></div>`
).join("");

function updateCountdown() {
  const diff = date.getTime() - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "००");
    return;
  }
  const values = [
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  ];
  ["days","hours","minutes","seconds"].forEach((id, i) => $(id).textContent = marathiDigits(String(values[i]).padStart(2,"0")));
}
updateCountdown();
setInterval(updateCountdown, 1000);

const WEBSITE_URL = "https://clasherprayas.github.io/wedding-invite/";
function shareText() {
  return `॥ नमो बुद्धाय ॥\n${INVITATION.groom} आणि ${INVITATION.bride} यांच्या शुभविवाहाचे सस्नेह निमंत्रण (${INVITATION.dateText}).\nनिमंत्रण पाहण्यासाठी खालील लिंक उघडा:\n${WEBSITE_URL}`;
}
$("shareBtn").addEventListener("click", async () => {
  const text = shareText();
  if (navigator.share) {
    try { await navigator.share({title:"सस्नेह निमंत्रण", text}); }
    catch (e) { if (e.name !== "AbortError") window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank"); }
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }
});
$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(WEBSITE_URL);
    $("shareStatus").textContent = "लिंक कॉपी झाली आहे.";
  } catch {
    $("shareStatus").textContent = "लिंक कॉपी करण्यासाठी ब्राउझरमधील पत्ता निवडा.";
  }
});
