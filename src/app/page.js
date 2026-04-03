"use client";
import { useState, useRef, useEffect } from "react";

const WA = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>;

// ══════════════════════════════════════
// DATA
// ══════════════════════════════════════
const SEED = [
  { id: "s1", name: "صلاح أنصار الواوان", phone: "99112233", pass: "1234", role: "client" },
  { id: "s2", name: "أحمد محمد المطيري", phone: "99445566", pass: "1234", role: "client" },
  { id: "s3", name: "شركة الأساسات المتحدة", phone: "25730001", pass: "1234", role: "office", license: "KW-ENG-4521" },
  { id: "s4", name: "مكتب الاستشارات العالمية", phone: "22630002", pass: "1234", role: "office", license: "KW-ENG-2847" },
  { id: "s5", name: "مؤسسة البناء الذهبي للمقاولات", phone: "66770001", pass: "1234", role: "contractor", reg: "KW-CON-8834" },
  { id: "s6", name: "عواصف للاستشارات الهندسية والمقاولات", phone: "24710003", pass: "1234", role: "contractor", reg: "KW-CON-6103" },
];

const OFFICES = [
  { id: 1, name: "مكتب الاستشارات العالمية", specialization: "تصميم معماري + إشراف هندسي", logo: "🌐", rating: 4.8, completedProjects: 340, experience: "17 سنة", location: "حولي", license: "KW-ENG-2847", desc: "من أكبر المكاتب الهندسية في الكويت — متخصص في الفلل السكنية الفاخرة والمشاريع متعددة الأدوار. نمتلك فريق من 12 مهندس معتمد في مختلف التخصصات.", services: ["تصميم معماري", "تصميم إنشائي", "إشراف هندسي", "جدول كميات (BOQ)", "رخص البلدية"],
    team: [{ name: "م. فهد العنزي", role: "مدير المكتب", exp: "22 سنة" }, { name: "م. سارة الخالدي", role: "رئيسة التصميم", exp: "15 سنة" }, { name: "م. عبدالله الشمري", role: "مهندس إنشائي", exp: "12 سنة" }],
    stats: { avgDuration: "8 أشهر", avgBudget: "95,000 د.ك", satisfaction: "97%", onTime: "92%" },
    portfolio: [
      { name: "فيلا الشهداء — بناء سكني", area: "520 م²", floors: "3 أدوار + سرداب", value: "145,000 د.ك", duration: "11 شهر", year: "2025", status: "مكتمل", type: "بناء" },
      { name: "فيلا صباح الأحمد", area: "380 م²", floors: "دورين", value: "88,000 د.ك", duration: "7 أشهر", year: "2024", status: "مكتمل", type: "بناء" },
      { name: "عمارة الجابرية — استثمارية", area: "1,200 م²", floors: "5 أدوار", value: "320,000 د.ك", duration: "14 شهر", year: "2024", status: "مكتمل", type: "تجاري" },
      { name: "ترميم فيلا السالمية", area: "290 م²", floors: "دورين", value: "42,000 د.ك", duration: "4 أشهر", year: "2025", status: "مكتمل", type: "ترميم" },
    ]},
  { id: 2, name: "شركة الأساسات المتحدة", specialization: "إشراف هندسي + تصاميم إنشائية", logo: "🏢", rating: 4.6, completedProjects: 215, experience: "13 سنة", location: "السالمية", license: "KW-ENG-4521", desc: "متخصصون في التصاميم الإنشائية والإشراف على مشاريع البناء السكني والتجاري. فريق من 8 مهندسين ذوي خبرة عالية.", services: ["تصميم إنشائي", "إشراف هندسي", "جدول كميات (BOQ)", "فحص التربة"],
    team: [{ name: "م. عبدالمجيد الهندال", role: "مدير المشاريع", exp: "18 سنة" }, { name: "م. نورة الفضلي", role: "مهندسة إنشائية", exp: "10 سنوات" }],
    stats: { avgDuration: "7 أشهر", avgBudget: "78,000 د.ك", satisfaction: "94%", onTime: "89%" },
    portfolio: [
      { name: "فيلا العارضية — بناء سكني", area: "400 م²", floors: "دورين", value: "125,000 د.ك", duration: "10 أشهر", year: "2026", status: "مكتمل", type: "بناء" },
      { name: "فيلا الأحمدي", area: "350 م²", floors: "دورين + سرداب", value: "110,000 د.ك", duration: "9 أشهر", year: "2025", status: "مكتمل", type: "بناء" },
      { name: "توسعة منزل الفحيحيل", area: "180 م²", floors: "إضافة دور", value: "35,000 د.ك", duration: "3 أشهر", year: "2025", status: "مكتمل", type: "ترميم" },
    ]},
  { id: 3, name: "عواصف للاستشارات الهندسية", specialization: "تصميم + إشراف + ترميم", logo: "⚡", rating: 4.5, completedProjects: 165, experience: "10 سنوات", location: "الفروانية", license: "KW-ENG-6103", desc: "مكتب شامل يقدّم خدمات التصميم والإشراف والترميم — حلول متكاملة من البداية للنهاية. فريق من 6 مهندسين متخصصين.", services: ["تصميم معماري", "تصميم إنشائي", "إشراف هندسي", "ترميم", "جدول كميات (BOQ)"],
    team: [{ name: "م. محمد خاجة", role: "المدير الفني", exp: "14 سنة" }, { name: "م. أحمد الرشيدي", role: "مهندس معماري", exp: "8 سنوات" }],
    stats: { avgDuration: "5 أشهر", avgBudget: "55,000 د.ك", satisfaction: "93%", onTime: "90%" },
    portfolio: [
      { name: "ترميم فيلا العارضية", area: "320 م²", floors: "دورين", value: "18,500 د.ك", duration: "4 أشهر", year: "2026", status: "جاري", type: "ترميم" },
      { name: "فيلا خيطان — بناء جديد", area: "300 م²", floors: "دورين", value: "72,000 د.ك", duration: "6 أشهر", year: "2025", status: "مكتمل", type: "بناء" },
      { name: "ترميم شقة حولي", area: "150 م²", floors: "شقة", value: "12,000 د.ك", duration: "2 شهرين", year: "2025", status: "مكتمل", type: "ترميم" },
    ]},
];

const NOTIFS = [
  { id: 1, type: "proposal", icon: "ع", color: "#085041", bg: "#E1F5EE", text: "وصل عرض جديد من شركة البناء المتحد — 42,500 د.ك / 90 يوم", time: "منذ 5 دقائق", project: "ترميم بيت سالم", unread: true, action: "مقارنة العروض", target: "proposalCompare" },
  { id: 2, type: "progress", icon: "م", color: "#0C447C", bg: "#E6F1FB", text: "تقرير تقدم من المقاول — مرحلة الهيكل الإنشائي (75%)", time: "منذ 30 دقيقة", project: "بناء فيلا العبدالله", unread: true, action: "مراجعة التقرير", target: "activeDetail" },
  { id: 3, type: "approval", icon: "هـ", color: "#3C3489", bg: "#EEEDFE", text: "المكتب اعتمد مرحلة البناء الخارجي — طلب دفع 12,500 د.ك صدر", time: "منذ ساعة", project: "بناء فيلا العبدالله", unread: true, action: "تسجيل الدفع" },
  { id: 4, type: "change", icon: "!", color: "#791F1F", bg: "#FCEBEB", text: "أمر تغيير #003 — المقاول يحتاج موافقتك: +5,175 د.ك", time: "منذ ساعتين", project: "بناء فيلا العبدالله", unread: true, action: "مراجعة أمر التغيير", target: "changeOrder" },
  { id: 5, type: "tender", icon: "$", color: "#633806", bg: "#FAEEDA", text: "مقاولات الخليج قبلت الدعوة لمشروع فيلا العبدالله", time: "أمس 4:30 م", project: "فيلا العبدالله", unread: false },
  { id: 6, type: "proposal", icon: "ع", color: "#085041", bg: "#E1F5EE", text: "وصل عرض من أبو محمد للمقاولات — 35,200 د.ك / 75 يوم", time: "أمس 2:15 م", project: "ترميم بيت سالم", unread: false },
];

const BOQ_ITEMS = [
  { n: "1", desc: "هدم وتكسير", unit: "م²", qty: 250 },
  { n: "2", desc: "هيكل خرساني", unit: "م³", qty: 45 },
  { n: "3", desc: "بلوك وجدران", unit: "م²", qty: 380 },
  { n: "4", desc: "كهرباء", unit: "نقطة", qty: 85 },
  { n: "5", desc: "سباكة", unit: "نقطة", qty: 42 },
  { n: "6", desc: "بلاط أرضيات", unit: "م²", qty: 250 },
  { n: "7", desc: "دهان داخلي", unit: "م²", qty: 600 },
  { n: "8", desc: "أبواب خشب", unit: "عدد", qty: 12 },
  { n: "9", desc: "نوافذ ألمنيوم", unit: "م²", qty: 35 },
  { n: "10", desc: "أدوات صحية", unit: "طقم", qty: 6 },
];

const CONTRACTORS_PROPOSALS = [
  { id: 1, name: "شركة البناء المتحد", type: "بناء كامل", exp: 12, price: 42500, sqm: 170, dur: 90, exc: "أعمال الحديقة الخارجية", excN: 1, guar: "سنة شاملة", guarM: 12, adv: "10%", advN: 4250, meth: "فريقين يعملون بالتوازي — فريق الهيكل والبناء وفريق الكهرباء والسباكة", sched: "10% مقدم / 25% هيكل / 25% بناء / 25% تشطيب / 15% تسليم", notes: "نبدأ خلال أسبوع. فريق ثابت طوال المشروع.", startDate: "خلال أسبوع",
    boq: [8, 55, 6.5, 18, 25, 12, 3.5, 120, 48, 380] },
  { id: 2, name: "مقاولات الخليج", type: "بناء كامل", exp: 8, price: 38900, sqm: 156, dur: 120, exc: "تكييف + حديقة + غاز", excN: 3, guar: "سنة هيكل / 6 أشهر تشطيب", guarM: 12, adv: "20%", advN: 7780, meth: "تنفيذ مرحلي تقليدي — كل مرحلة تنتهي قبل بدء التالية", sched: "20% مقدم / 30% هيكل / 30% تشطيب / 20% تسليم", notes: "السعر ساري 30 يوم. التأخر بسبب المواد على المالك.", startDate: "خلال أسبوعين",
    boq: [7, 48, 5.8, 16, 22, 10.5, 3.2, 105, 42, 350] },
  { id: 3, name: "أبو محمد للمقاولات", type: "ترميم", exp: 5, price: 35200, sqm: 141, dur: 75, exc: "تكييف + حديقة + مصعد + خزان", excN: 4, guar: "6 أشهر تشطيبات فقط", guarM: 6, adv: "30%", advN: 10560, meth: "فريق واحد سريع — يبدأ بالهيكل ثم التشطيبات مباشرة", sched: "30% مقدم / 40% منتصف / 30% تسليم", notes: "يمكن البدء فوراً. السعر قابل للتفاوض إذا أُزيلت بعض البنود.", startDate: "فوراً",
    boq: [6.5, 42, 5.2, 14, 20, 9, 2.8, 95, 38, 320] },
  { id: 4, name: "شركة الديار الحديثة", type: "بناء كامل", exp: 15, price: 48000, sqm: 192, dur: 100, exc: "لا استثناءات", excN: 0, guar: "سنتين شاملة", guarM: 24, adv: "10%", advN: 4800, meth: "3 فرق متخصصة بالتوازي — إدارة مشروع متكاملة بمدير مشروع مخصص", sched: "10% مقدم / 20% هيكل / 20% بناء / 20% كهرباء / 20% تشطيب / 10% تسليم", notes: "ضمان شامل سنتين. نوعية مواد ممتازة.", startDate: "خلال 10 أيام",
    boq: [9, 62, 7.5, 20, 28, 14, 4, 140, 55, 420] },
  { id: 5, name: "مؤسسة الصرح", type: "شامل", exp: 10, price: 41000, sqm: 164, dur: 85, exc: "حديقة + سور خارجي", excN: 2, guar: "سنة كاملة", guarM: 12, adv: "15%", advN: 6150, meth: "فريقين متخصصين — هيكل وتشطيبات بالتوازي حيث أمكن", sched: "15% مقدم / 25% هيكل / 25% بناء / 20% تشطيب / 15% تسليم", notes: "خبرة في فلل المنطقة. مشاريع سابقة في نفس الحي.", startDate: "خلال أسبوع",
    boq: [7.5, 52, 6, 17, 24, 11, 3.3, 115, 45, 360] },
];

const FLOOR_OPTS = [
  { value: "دور أرضي فقط", floors: ["الدور الأرضي"] },
  { value: "دور أرضي + أول", floors: ["الدور الأرضي", "الدور الأول"] },
  { value: "أرضي + أول + ثاني", floors: ["الدور الأرضي", "الدور الأول", "الدور الثاني"] },
  { value: "أرضي + أول + ثاني + ثالث", floors: ["الدور الأرضي", "الدور الأول", "الدور الثاني", "الدور الثالث"] },
  { value: "أرضي + أول + ثاني + ثالث + رابع", floors: ["الدور الأرضي", "الدور الأول", "الدور الثاني", "الدور الثالث", "الدور الرابع"] },
  { value: "سرداب + أرضي", floors: ["السرداب", "الدور الأرضي"] },
  { value: "سرداب + أرضي + أول", floors: ["السرداب", "الدور الأرضي", "الدور الأول"] },
  { value: "سرداب + أرضي + أول + ثاني", floors: ["السرداب", "الدور الأرضي", "الدور الأول", "الدور الثاني"] },
  { value: "سرداب + أرضي + أول + ثاني + ثالث", floors: ["السرداب", "الدور الأرضي", "الدور الأول", "الدور الثاني", "الدور الثالث"] },
  { value: "سرداب + أرضي + أول + ثاني + ثالث + رابع", floors: ["السرداب", "الدور الأرضي", "الدور الأول", "الدور الثاني", "الدور الثالث", "الدور الرابع"] },
  { value: "ملحق فقط", floors: ["الملحق"] },
  { value: "أخرى", floors: [] },
];

const FLOOR_PH = { "السرداب": "مخزن / غرفة خدم / موقف داخلي...", "الدور الأرضي": "مجلس رجال / مطبخ / صالة...", "الدور الأول": "غرف نوم / ماستر / حمامات...", "الدور الثاني": "صالة عائلية / غرفة ألعاب...", "الدور الثالث": "سينما / مكتب / غرفة إضافية...", "الدور الرابع": "سطح مفتوح / مسبح / جلسة خارجية...", "الملحق": "غرفة سائق / مخزن / غرفة غسيل..." };
const FLOOR_CLR = { "السرداب": "#78716c", "الدور الأرضي": "#2563eb", "الدور الأول": "#0891b2", "الدور الثاني": "#7c3aed", "الدور الثالث": "#be185d", "الدور الرابع": "#ea580c", "الملحق": "#65a30d" };

const CSS = `
  *{margin:0;padding:0;box-sizing:border-box}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  input:focus,textarea:focus,select:focus{outline:none;border-color:#3b82f6!important;box-shadow:0 0 0 3px rgba(59,130,246,.12)!important}
  ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#f1f5f9;border-radius:3px}::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}
`;

// ══════════════════════════════════════
// STYLES
// ══════════════════════════════════════
const s = {
  app: { direction: "rtl", fontFamily: "'Segoe UI',Tahoma,sans-serif", minHeight: "100vh", background: "#f8f9fb" },
  header: { background: "linear-gradient(135deg,#0f172a,#1e3a5f)", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 20px rgba(0,0,0,.15)" },
  headerInner: { maxWidth: 1100, margin: "0 auto", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  container: { maxWidth: 1100, margin: "0 auto", padding: "28px 32px" },
  card: { background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #e8ecf1", marginBottom: 20 },
  label: { display: "block", fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 6 },
  input: { width: "100%", padding: "12px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", background: "#f8fafc", fontSize: 14, fontFamily: "inherit", color: "#0f172a", transition: "all .2s" },
  primaryBtn: { width: "100%", padding: "14px 24px", background: "linear-gradient(135deg,#1e3a5f,#0f172a)", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all .2s" },
  goldBtn: { padding: "10px 24px", background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#0f172a", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  backLink: { fontSize: 13, color: "#3b82f6", cursor: "pointer", marginBottom: 20, fontWeight: 600 },
  badge: (bg, c) => ({ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: bg, color: c }),
  statusBadge: (st) => ({ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: st === "جاري" ? "#eff6ff" : st === "مكتمل" ? "#ecfdf5" : st === "مستحقة" ? "#fffbeb" : "#f8fafc", color: st === "جاري" ? "#1e40af" : st === "مكتمل" ? "#065f46" : st === "مستحقة" ? "#92400e" : "#94a3b8" }),
  chip: { padding: "4px 12px", background: "rgba(255,255,255,.12)", borderRadius: 8, fontSize: 12, color: "rgba(255,255,255,.9)", border: "1px solid rgba(255,255,255,.15)" },
  detailHeader: { borderRadius: 16, padding: "28px 32px", color: "#fff", marginBottom: 24 },
  detailGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 },
  infoCard: { background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #e8ecf1" },
  infoTitle: { fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 },
  infoItem: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9", fontSize: 13 },
};

// ══════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════
export default function App() {
  // Auth
  const [accounts, setAccounts] = useState(SEED);
  const [activeId, setActiveId] = useState(null);
  const [authStep, setAuthStep] = useState("landing"); // landing|phone|wa|otp|role|regForm|app
  const [authMode, setAuthMode] = useState("register"); // register|login|forgot
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("client");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [otp, setOtp] = useState(["","","",""]);
  const [userName, setUserName] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [waMessages, setWaMessages] = useState([]);

  // Project
  const [selectedOffice, setSelectedOffice] = useState(null);
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [projectCancelled, setProjectCancelled] = useState(false);
  const [officeAccepted, setOfficeAccepted] = useState(false);
  const [docsApproved, setDocsApproved] = useState(false);
  const [contractOfficeUploaded, setContractOfficeUploaded] = useState(false);
  const [contractClientUploaded, setContractClientUploaded] = useState(false);
  const [chosenContractor, setChosenContractor] = useState(null);
  const [projectForm, setProjectForm] = useState({ name: "", area: "", floors: "", block: "", street: "", avenue: "", house: "", district: "", description: "", floorDescriptions: {}, customFloors: "" });
  const [messages, setMessages] = useState([]);
  const [msgInput, setMsgInput] = useState("");

  // Settings
  const [profile, setProfile] = useState({ email: "", civilId: "", propertyAddress: "", officeLicense: "", officeType: "", commercialReg: "", classification: "", insuranceExpiry: "", avatar: "👤" });
  const [showNotif, setShowNotif] = useState(false);
  const [notifFilter, setNotifFilter] = useState("all");
  const [supervisionChoice, setSupervisionChoice] = useState(null); // null, "yes", "no"
  const [proposalStep, setProposalStep] = useState(1);
  const [selectedContractors, setSelectedContractors] = useState(new Set());
  const [compPhase, setCompPhase] = useState(1);
  const [compSort, setCompSort] = useState("price");
  const [projectType, setProjectType] = useState("");
  const [milestoneApproved, setMilestoneApproved] = useState(false);
  const [boqPrices, setBoqPrices] = useState({});
  const [contractorProposalSubmitted, setContractorProposalSubmitted] = useState(false);
  const [contractorAwarded, setContractorAwarded] = useState(false);
  const [execContractUploaded, setExecContractUploaded] = useState({ office: false, client: false, contractor: false });
  // Direct contractor path
  const [selectedPath, setSelectedPath] = useState(""); // "office" or "direct"
  const [directDisclaimer, setDirectDisclaimer] = useState(false);
  const [directStep, setDirectStep] = useState(1); // 1=disclaimer, 2=project, 3=BOQ sent, 4=BOQ approved, 5=priced, 6=price approved, 7=contract, 8=verified, 9=execution
  const [directBOQApproved, setDirectBOQApproved] = useState(false);
  const [directPriceApproved, setDirectPriceApproved] = useState(false);
  const [directContractUploaded, setDirectContractUploaded] = useState({ client: false, contractor: false });
  const [contractorSearch, setContractorSearch] = useState("");
  const [directProjectScope, setDirectProjectScope] = useState("");
  const [directChat, setDirectChat] = useState([
    { sender: "system", text: "تم إنشاء المحادثة — يمكنكم التواصل هنا بخصوص المشروع", time: "الآن" }
  ]);
  const [directMsgInput, setDirectMsgInput] = useState("");
  const [directContractorAccepted, setDirectContractorAccepted] = useState(false);
  const [contractorBOQ, setContractorBOQ] = useState([
    { id: 1, desc: "", unit: "م²", qty: "" },
    { id: 2, desc: "", unit: "م²", qty: "" },
    { id: 3, desc: "", unit: "م²", qty: "" },
  ]);
  const addBOQRow = () => setContractorBOQ(prev => [...prev, { id: prev.length + 1, desc: "", unit: "م²", qty: "" }]);
  const updateBOQRow = (id, field, value) => setContractorBOQ(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  const removeBOQRow = (id) => setContractorBOQ(prev => prev.filter(r => r.id !== id));
  const [contractorPrices, setContractorPrices] = useState({});
  // Execution tracking
  const [execMilestones, setExecMilestones] = useState([
    { id: 1, name: "دفعة مقدّمة", pct: 10, status: "مدفوعة", report: null },
    { id: 2, name: "التجهيز والهدم", pct: 15, status: "جاري", report: null },
    { id: 3, name: "الأعمال الأساسية", pct: 25, status: "لم تبدأ", report: null },
    { id: 4, name: "التشطيبات", pct: 35, status: "لم تبدأ", report: null },
    { id: 5, name: "التسليم النهائي", pct: 15, status: "لم تبدأ", report: null },
  ]);
  const [execReportText, setExecReportText] = useState("");
  const [projectRating, setProjectRating] = useState(0);
  const [projectReview, setProjectReview] = useState("");
  const [projectDelivered, setProjectDelivered] = useState(false);
  const [boqModNotes, setBoqModNotes] = useState("");
  const [showModForm, setShowModForm] = useState(false); // 1=cards, 2=detail

  const otpRefs = [useRef(), useRef(), useRef(), useRef()];
  const sim = (cb, ms = 1200) => { setLoading(true); setTimeout(() => { setLoading(false); cb(); }, ms); };
  const showToast = (m) => setToast(m);

  // Auto-hide toast
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); } }, [toast]);

  // WhatsApp animated messages
  useEffect(() => {
    if (authStep !== "wa") return;
    let alive = true; setWaMessages([]);
    const msgs = [
      { d: 500, text: "مرحباً! 👋\nأنت تسجل في منصة إدارة مشاريع البناء" },
      { d: 1800, text: "رمز التحقق الخاص بك:" },
      { d: 2600, text: "🔐  ٧ ٣ ٩ ١", big: true },
      { d: 3800, text: "⚠️ لا تشارك هذا الرمز\nصالح لمدة ٥ دقائق" },
    ];
    msgs.forEach(m => setTimeout(() => alive && setWaMessages(p => [...p, m]), m.d));
    const nav = setTimeout(() => alive && setAuthStep("otp"), 5200);
    return () => { alive = false; clearTimeout(nav); };
  }, [authStep]);
  const curAccount = accounts.find(a => a.id === activeId);
  const updateForm = (f, v) => { if (f === "floors") setProjectForm(p => ({ ...p, floors: v, floorDescriptions: {} })); else setProjectForm(p => ({ ...p, [f]: v })); };
  const updateFloorDesc = (fn, v) => setProjectForm(p => ({ ...p, floorDescriptions: { ...p.floorDescriptions, [fn]: v } }));
  const getFloors = () => (FLOOR_OPTS.find(f => f.value === projectForm.floors)?.floors || []);
  const stars = (r) => "★".repeat(Math.floor(r)) + (r % 1 >= 0.5 ? "½" : "") + ` (${r})`;
  const sendMsg = (sender, senderRole) => { if (!msgInput.trim()) return; const t = new Date(); setMessages(p => [...p, { sender, senderRole, text: msgInput.trim(), time: t.getHours().toString().padStart(2,"0") + ":" + t.getMinutes().toString().padStart(2,"0"), date: "اليوم" }]); setMsgInput(""); };
  const updProfile = (f, v) => setProfile(p => ({ ...p, [f]: v }));
  const switchTo = (acc) => { setActiveId(acc.id); setUserName(acc.name); setPhone(acc.phone); setRole(acc.role); setPage("dashboard"); setAuthStep("app"); };

  const Toast = () => toast ? <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "#0f172a", color: "#fff", padding: "14px 28px", borderRadius: 12, fontSize: 13, fontWeight: 600, zIndex: 999, boxShadow: "0 8px 32px rgba(0,0,0,.2)", animation: "fadeUp .3s" }}>{toast}</div> : null;

  // ══════════════════════════════════════
  // AUTH: LANDING
  // ══════════════════════════════════════
  if (authStep === "landing") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}>
          <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div>
          <div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div><div style={{ fontSize: 11, color: "#94a3b8" }}>إدارة مشاريع البناء والترميم</div></div>
        </div>
      </div></header>
      <div style={{ textAlign: "center", padding: "50px 20px 40px", animation: "fadeUp .5s" }}>
        <h1 style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", marginBottom: 10, lineHeight: 1.3 }}>منصة إدارة مشاريع البناء والترميم</h1>
        <p style={{ fontSize: 15, color: "#64748b", maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7 }}>أداة رقمية تُنظّم رحلة البناء والترميم السكني — من التصميم إلى التسليم</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, maxWidth: 680, margin: "0 auto 36px" }}>
          {[
            { icon: "👤", name: "العميل (المالك)", desc: "إدارة مشاريع البناء والترميم", bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)" },
            { icon: "📐", name: "المكتب الهندسي", desc: "إدارة التصاميم والإشراف", bg: "linear-gradient(135deg,#fef3c7,#fde68a)" },
            { icon: "🏗️", name: "المقاول", desc: "استلام المناقصات وتقديم العروض", bg: "linear-gradient(135deg,#d1fae5,#a7f3d0)" },
          ].map((r, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "28px 18px", textAlign: "center", border: "1.5px solid #e2e8f0" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: r.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 12px" }}>{r.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{r.name}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>{r.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 400, margin: "0 auto" }}>
          <button style={{ width: "100%", padding: 15, background: "#25D366", color: "#fff", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}
            onClick={() => { setAuthMode("register"); setAuthStep("phone"); setLoginErr(""); }}
            onMouseEnter={e => e.currentTarget.style.opacity = ".9"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
            <WA s={20} /> إنشاء حساب جديد
          </button>
          <button style={{ width: "100%", padding: 14, background: "#fff", color: "#1e3a5f", border: "2px solid #1e3a5f", borderRadius: 14, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
            onClick={() => { setAuthMode("login"); setAuthStep("phone"); setLoginErr(""); }}
            onMouseEnter={e => e.currentTarget.style.background = "#f0f4ff"} onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
            تسجيل الدخول
          </button>
          <div style={{ marginTop: 18, fontSize: 11, color: "#94a3b8" }}>إنشاء الحساب عبر واتساب — تسجيل الدخول برقم الهاتف وكلمة المرور</div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: LOGIN (phone + password)
  // ══════════════════════════════════════
  if (authStep === "phone" && authMode === "login") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setAuthStep("landing")}>→ العودة للصفحة الرئيسية</div>
        <div style={{ ...s.card, maxWidth: 420, margin: "0 auto", padding: "44px 36px", animation: "fadeUp .4s" }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>🔑</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>تسجيل الدخول</h2>
            <p style={{ fontSize: 13, color: "#94a3b8" }}>أدخل رقم هاتفك وكلمة المرور</p>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={s.label}>رقم الهاتف</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ padding: "12px 14px", background: "#f1f5f9", borderRadius: 10, fontSize: 14, fontWeight: 700, color: "#64748b", whiteSpace: "nowrap" }}>965+</div>
              <input style={s.input} type="tel" placeholder="9XXXXXXX" value={phone} onChange={e => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 8)); setLoginErr(""); }} dir="ltr" />
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={s.label}>كلمة المرور</label>
            <input style={s.input} type="password" placeholder="أدخل كلمة المرور" value={pass} onChange={e => { setPass(e.target.value); setLoginErr(""); }} />
          </div>
          {loginErr && <div style={{ padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, fontSize: 12, color: "#dc2626", marginBottom: 16, textAlign: "center" }}>{loginErr}</div>}
          <button style={{ ...s.primaryBtn, opacity: phone.length >= 8 && pass ? 1 : .5 }} disabled={phone.length < 8 || !pass || loading}
            onClick={() => {
              const acc = accounts.find(a => a.phone === phone && a.pass === pass);
              if (acc) { sim(() => { switchTo(acc); showToast("مرحباً بعودتك، " + acc.name); }); }
              else { setLoginErr("رقم الهاتف أو كلمة المرور غير صحيحة"); }
            }}>
            {loading ? <span style={{ animation: "spin 1s linear infinite" }}>⏳</span> : "تسجيل الدخول"}
          </button>
          <div style={{ marginTop: 16, textAlign: "center", fontSize: 13, color: "#64748b" }}>
            <span onClick={() => { setAuthMode("forgot"); setPhone(""); }} style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}>نسيت كلمة المرور؟</span>
          </div>
          <div style={{ marginTop: 12, textAlign: "center", fontSize: 13, color: "#64748b" }}>
            ما عندك حساب؟ <span onClick={() => { setAuthMode("register"); setPhone(""); setPass(""); }} style={{ color: "#25D366", cursor: "pointer", fontWeight: 700 }}>أنشئ حساب جديد</span>
          </div>
          {/* Test Accounts */}
          <div style={{ marginTop: 20, background: "#f0f7ff", borderRadius: 14, border: "1px solid #dbeafe", padding: "16px 18px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1e40af", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>💡 حسابات التجربة <span style={{ fontSize: 10, fontWeight: 400, color: "#64748b" }}>(كلمة المرور: 1234)</span></div>
            {[
              { icon: "👤", name: "صلاح أنصار الواوان", phone: "99112233", role: "عميل" },
              { icon: "👤", name: "أحمد محمد المطيري", phone: "99445566", role: "عميل" },
              { icon: "📐", name: "شركة الأساسات المتحدة", phone: "25730001", role: "مكتب" },
              { icon: "📐", name: "مكتب الاستشارات العالمية", phone: "22630002", role: "مكتب" },
              { icon: "🏗️", name: "مؤسسة البناء الذهبي", phone: "66770001", role: "مقاول" },
              { icon: "🏗️", name: "عواصف للاستشارات", phone: "24710003", role: "مقاول" },
            ].map((acc, i) => (
              <div key={i} onClick={() => { setPhone(acc.phone); setPass("1234"); setLoginErr(""); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, cursor: "pointer", marginBottom: 4, transition: "all .15s", background: phone === acc.phone ? "#dbeafe" : "transparent", border: `1px solid ${phone === acc.phone ? "#93c5fd" : "transparent"}` }}
                onMouseEnter={e => { if (phone !== acc.phone) e.currentTarget.style.background = "#eff6ff"; }}
                onMouseLeave={e => { if (phone !== acc.phone) e.currentTarget.style.background = "transparent"; }}>
                <span style={{ fontSize: 14 }}>{acc.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#0f172a" }}>{acc.name}</div>
                  <div style={{ fontSize: 10, color: "#94a3b8", direction: "ltr", display: "inline-block" }}>{acc.phone}</div>
                </div>
                <div style={{ fontSize: 9, padding: "2px 8px", borderRadius: 6, background: acc.role === "عميل" ? "#dbeafe" : acc.role === "مكتب" ? "#fef3c7" : "#d1fae5", color: acc.role === "عميل" ? "#1e40af" : acc.role === "مكتب" ? "#92400e" : "#065f46", fontWeight: 600 }}>{acc.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: REGISTER / FORGOT — Phone entry
  // ══════════════════════════════════════
  if (authStep === "phone" && (authMode === "register" || authMode === "forgot")) return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setAuthStep("landing")}>→ العودة للصفحة الرئيسية</div>
        <div style={{ ...s.card, maxWidth: 420, margin: "0 auto", padding: "44px 36px", textAlign: "center", animation: "fadeUp .4s" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: authMode === "forgot" ? "#fef3c7" : "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>{authMode === "forgot" ? "🔓" : "📱"}</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>{authMode === "forgot" ? "استعادة كلمة المرور" : "إنشاء حساب جديد"}</h2>
          <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 28 }}>{authMode === "forgot" ? "أدخل رقمك المسجّل وسنرسل رمز تحقق على واتساب" : "أدخل رقم واتسابك لإنشاء حسابك"}</p>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 20 }}>
            <div style={{ padding: "12px 14px", background: "#f1f5f9", borderRadius: 10, fontSize: 14, fontWeight: 700, color: "#64748b" }}>965+</div>
            <input style={s.input} type="tel" placeholder="9XXXXXXX" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 8))} dir="ltr" />
          </div>
          <button style={{ width: "100%", padding: 14, background: "#25D366", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: phone.length >= 8 ? 1 : .5 }} disabled={phone.length < 8 || loading}
            onClick={() => sim(() => { setAuthStep("wa"); })}>
            {loading ? <span style={{ animation: "spin 1s linear infinite" }}>⏳</span> : <><WA s={18} /> إرسال رمز التحقق</>}
          </button>
          <div style={{ marginTop: 14, fontSize: 11, color: "#94a3b8" }}>مجاني — بدون رسوم SMS</div>
          <div style={{ marginTop: 14, fontSize: 13, color: "#64748b" }}>
            {authMode === "register" ? "عندك حساب؟ " : ""}
            <span onClick={() => { setAuthMode("login"); setPhone(""); setPass(""); }} style={{ color: "#1e3a5f", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}>
              {authMode === "register" ? "سجّل دخول" : "← العودة لتسجيل الدخول"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: WhatsApp simulation (auto-animated)
  // ══════════════════════════════════════
  if (authStep === "wa") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={{ ...s.card, maxWidth: 420, margin: "0 auto", padding: 0, overflow: "hidden", animation: "fadeUp .4s" }}>
          <div style={{ background: "#1F2C34", padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}><WA s={18} /></div>
            <div><div style={{ fontSize: 14, fontWeight: 600, color: "#E9EDEF" }}>منصة البناء</div><div style={{ fontSize: 10, color: "#8696A0" }}>يكتب...</div></div>
          </div>
          <div style={{ background: "#0B141A", padding: "24px 16px", minHeight: 240 }}>
            {waMessages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12, animation: "fadeUp .3s ease" }}>
                <div style={{ background: "#1F2C34", borderRadius: "4px 14px 14px 14px", padding: m.big ? "14px 24px" : "10px 16px", maxWidth: "85%", border: "1px solid #2A3942" }}>
                  <div style={{ fontSize: m.big ? 22 : 13, fontWeight: m.big ? 900 : 400, color: m.big ? "#25D366" : "#E9EDEF", lineHeight: 1.7, letterSpacing: m.big ? 4 : 0, whiteSpace: "pre-line" }}>{m.text}</div>
                  <div style={{ fontSize: 9, color: "#8696A0", textAlign: "left", marginTop: 4 }}>الآن ✓✓</div>
                </div>
              </div>
            ))}
            {waMessages.length < 4 && <div style={{ display: "flex", gap: 4, padding: "8px 12px", animation: "pulse 1s infinite" }}><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#8696A0" }} /><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#8696A0" }} /><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#8696A0" }} /></div>}
          </div>
          <div style={{ padding: "12px 20px", background: "#1F2C34", textAlign: "center", fontSize: 11, color: "#8696A0" }}>
            ⏳ سيتم التحويل تلقائياً بعد استلام الرمز...
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: OTP entry
  // ══════════════════════════════════════
  if (authStep === "otp") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={{ ...s.card, maxWidth: 420, margin: "0 auto", padding: "44px 36px", textAlign: "center", animation: "fadeUp .4s" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{authMode === "forgot" ? "رمز التحقق — استعادة الحساب" : "رمز التحقق — حساب جديد"}</h2>
          <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6 }}>أُرسل عبر واتساب إلى</p>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#25D366", direction: "ltr", marginBottom: 20 }}>+965 {phone}</p>
          <div style={{ padding: "8px 16px", background: "#1F2C34", borderRadius: 10, display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <WA s={14} /><span style={{ fontSize: 11, color: "#E9EDEF" }}>رمز التحقق:</span><span style={{ fontSize: 16, fontWeight: 900, color: "#25D366", letterSpacing: 3 }}>٧٣٩١</span>
          </div>
          <div dir="ltr" style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 24 }}>
            {otp.map((d, i) => <input key={i} ref={otpRefs[i]} type="text" inputMode="numeric" maxLength={1} value={d}
              onChange={e => { let v = e.target.value.slice(-1); if (v && !/^\d$/.test(v)) return; const n = [...otp]; n[i] = v; setOtp(n); if (v && i < 3) otpRefs[i + 1]?.current?.focus(); }}
              onKeyDown={e => { if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs[i - 1]?.current?.focus(); }}
              style={{ width: 56, height: 60, borderRadius: 12, border: `2px solid ${d ? "#25D366" : "#e2e8f0"}`, background: d ? "#dcfce7" : "#f8fafc", color: "#065f46", fontSize: 24, fontWeight: 900, textAlign: "center", outline: "none", fontFamily: "inherit" }} />)}
          </div>
          <button style={{ ...s.primaryBtn, opacity: otp.every(d => d) ? 1 : .5 }} disabled={!otp.every(d => d) || loading}
            onClick={() => sim(() => {
              if (authMode === "forgot") { setAuthStep("resetPass"); }
              else { setAuthStep("role"); }
              setOtp(["","","",""]);
            }, 800)}>
            {loading ? <span style={{ animation: "spin 1s linear infinite" }}>⏳</span> : "تأكيد ✓"}
          </button>
          <div style={{ marginTop: 14, fontSize: 12, color: "#94a3b8" }}>لم يصلك؟ <span onClick={() => { setAuthStep("wa"); setOtp(["","","",""]); }} style={{ color: "#25D366", cursor: "pointer", fontWeight: 700 }}>أعد الإرسال</span></div>
          <div style={{ marginTop: 16, padding: "8px 14px", background: "#eff6ff", borderRadius: 8, fontSize: 10, color: "#3b82f6" }}>💡 للتجربة: أدخل أي ٤ أرقام</div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: Reset Password (forgot flow)
  // ══════════════════════════════════════
  if (authStep === "resetPass") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={{ ...s.card, maxWidth: 420, margin: "0 auto", padding: "44px 36px", textAlign: "center", animation: "fadeUp .4s" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔐</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>كلمة مرور جديدة</h2>
          <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 28 }}>اختر كلمة مرور جديدة لحسابك</p>
          <div style={{ textAlign: "right", marginBottom: 16 }}>
            <label style={s.label}>كلمة المرور الجديدة *</label>
            <input style={s.input} type="password" placeholder="٦ أحرف على الأقل" value={newPass} onChange={e => setNewPass(e.target.value)} />
          </div>
          <div style={{ textAlign: "right", marginBottom: 16 }}>
            <label style={s.label}>تأكيد كلمة المرور *</label>
            <input style={s.input} type="password" placeholder="أعد الإدخال" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} />
          </div>
          {newPass && confirmPass && newPass !== confirmPass && <div style={{ fontSize: 11, color: "#dc2626", marginBottom: 12, textAlign: "right" }}>⚠️ كلمة المرور غير متطابقة</div>}
          <button style={{ ...s.primaryBtn, opacity: newPass.length >= 6 && newPass === confirmPass ? 1 : .5 }} disabled={newPass.length < 6 || newPass !== confirmPass || loading}
            onClick={() => sim(() => {
              setAccounts(prev => prev.map(a => a.phone === phone ? { ...a, pass: newPass } : a));
              showToast("تم تغيير كلمة المرور — سجّل دخولك الآن");
              setAuthMode("login"); setAuthStep("phone"); setNewPass(""); setConfirmPass(""); setPass("");
            })}>
            {loading ? <span style={{ animation: "spin 1s linear infinite" }}>⏳</span> : "حفظ كلمة المرور الجديدة"}
          </button>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: Choose Role (register flow)
  // ══════════════════════════════════════
  if (authStep === "role") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={{ maxWidth: 500, margin: "0 auto", animation: "fadeUp .4s" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>تم التحقق ✅</h2>
            <p style={{ fontSize: 14, color: "#94a3b8" }}>اختر دورك في المنصة</p>
          </div>
          {[
            { r: "client", icon: "👤", name: "عميل (مالك عقار)", desc: "أريد بناء أو ترميم عقاري", bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)" },
            { r: "office", icon: "📐", name: "مكتب هندسي", desc: "أقدّم خدمات التصميم والإشراف", bg: "linear-gradient(135deg,#fef3c7,#fde68a)" },
            { r: "contractor", icon: "🏗️", name: "مقاول", desc: "أستقبل المناقصات وأنفّذ المشاريع", bg: "linear-gradient(135deg,#d1fae5,#a7f3d0)" },
          ].map(o => (
            <div key={o.r} onClick={() => { setRole(o.r); setAuthStep("regForm"); }} style={{ ...s.card, display: "flex", alignItems: "center", gap: 18, cursor: "pointer", transition: "all .25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.08)"; e.currentTarget.style.borderColor = "#1e3a5f"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: o.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{o.icon}</div>
              <div><div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{o.name}</div><div style={{ fontSize: 12, color: "#94a3b8" }}>{o.desc}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // AUTH: Registration Form (role-specific)
  // ══════════════════════════════════════
  if (authStep === "regForm") return (
    <div style={s.app}><style>{CSS}</style><Toast />
      <header style={s.header}><div style={s.headerInner}><div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}><div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div><div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div></div></div></div></header>
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setAuthStep("role")}>→ العودة لاختيار الدور</div>
        <div style={{ maxWidth: 500, margin: "0 auto", animation: "fadeUp .4s" }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>{role === "client" ? "👤" : role === "office" ? "📐" : "🏗️"}</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
              {role === "client" ? "بيانات العميل" : role === "office" ? "بيانات المكتب الهندسي" : "بيانات المقاول"}
            </h2>
            <p style={{ fontSize: 13, color: "#94a3b8" }}>أكمل بياناتك الأساسية — يمكنك تعديلها لاحقاً من الإعدادات</p>
          </div>
          <div style={s.card}>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>{role === "client" ? "الاسم الكامل *" : role === "office" ? "اسم المكتب الهندسي *" : "اسم المؤسسة / الشركة *"}</label>
              <input style={s.input} value={userName} onChange={e => setUserName(e.target.value)} placeholder={role === "client" ? "مثال: أحمد محمد العلي" : role === "office" ? "مثال: مكتب الخليج للاستشارات" : "مثال: مؤسسة البناء الحديث"} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>رقم الهاتف</label>
              <div style={{ ...s.input, background: "#f1f5f9", color: "#94a3b8", direction: "ltr" }}>+965 {phone}</div>
            </div>
            {role === "office" && (
              <div style={{ marginBottom: 16 }}>
                <label style={s.label}>رقم رخصة المزاولة *</label>
                <input style={s.input} value={profile.officeLicense} onChange={e => updProfile("officeLicense", e.target.value)} placeholder="KW-ENG-XXXX" />
              </div>
            )}
            {role === "contractor" && (
              <div style={{ marginBottom: 16 }}>
                <label style={s.label}>رقم السجل التجاري *</label>
                <input style={s.input} value={profile.commercialReg} onChange={e => updProfile("commercialReg", e.target.value)} placeholder="KW-CON-XXXX" />
              </div>
            )}
            <div style={{ marginBottom: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>🔒 كلمة المرور</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 8 }}>
                <div><label style={s.label}>كلمة المرور *</label><input style={s.input} type="password" value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="٦ أحرف على الأقل" /></div>
                <div><label style={s.label}>تأكيد كلمة المرور *</label><input style={s.input} type="password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} placeholder="أعد الإدخال" /></div>
              </div>
              {newPass && confirmPass && newPass !== confirmPass && <div style={{ fontSize: 11, color: "#dc2626", marginBottom: 8 }}>⚠️ كلمة المرور غير متطابقة</div>}
            </div>
            {/* Upload */}
            <div onClick={() => showToast("تم رفع الملف (محاكاة)")} style={{ border: "2px dashed #d1d5db", borderRadius: 14, padding: 24, textAlign: "center", cursor: "pointer", background: "#fafbfc", marginBottom: 20 }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.background = "#f0f7ff"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#d1d5db"; e.currentTarget.style.background = "#fafbfc"; }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>📄</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>{role === "client" ? "صورة البطاقة المدنية" : role === "office" ? "صورة رخصة المزاولة" : "صورة السجل التجاري"}</div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>PDF, JPG, PNG — حد أقصى ٥ MB (اختياري)</div>
            </div>
            {(() => {
              const nameOk = !!userName;
              const regOk = role === "contractor" ? !!profile.commercialReg : role === "office" ? !!profile.officeLicense : true;
              const passOk = newPass.length >= 6 && newPass === confirmPass;
              const allOk = nameOk && regOk && passOk && !loading;
              const missing = [!nameOk && "الاسم", !regOk && (role === "contractor" ? "السجل التجاري" : "رخصة المزاولة"), !passOk && "كلمة المرور (٦+ أحرف متطابقة)"].filter(Boolean);
              return (<>
              {missing.length > 0 && userName && <div style={{ fontSize: 11, color: "#f59e0b", marginBottom: 8, textAlign: "center" }}>💡 ينقص: {missing.join(" + ")}</div>}
              <button style={{ ...s.primaryBtn, opacity: allOk ? 1 : .5 }}
                disabled={!allOk}
                onClick={() => sim(() => {
                  const id = "u_" + Date.now();
                  const acc = { id, name: userName, phone, pass: newPass, role, ...(role === "contractor" && profile.commercialReg ? { reg: profile.commercialReg } : {}), ...(role === "office" && profile.officeLicense ? { license: profile.officeLicense } : {}) };
                  setAccounts(prev => [...prev, acc]);
                  setActiveId(id);
                  setAuthStep("app");
                  setPage("dashboard");
                  showToast("تم إنشاء حسابك بنجاح! 🎉 مرحباً " + userName);
                  setNewPass(""); setConfirmPass("");
                })}>
                {loading ? <span style={{ animation: "spin 1s linear infinite" }}>⏳</span> : "تأكيد وإنشاء الحساب ✓"}
              </button></>);
            })()}
            <div style={{ textAlign: "center", marginTop: 10, fontSize: 11, color: "#94a3b8" }}>* الحقول المطلوبة — يمكنك تعديل بياناتك لاحقاً من الإعدادات</div>
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // HEADER
  // ══════════════════════════════════════
  const unreadCount = NOTIFS.filter(n => n.unread).length;
  const Header = () => (
    <header style={s.header}><div style={s.headerInner}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#fff" }}>
        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>B</div>
        <div><div style={{ fontSize: 18, fontWeight: 700 }}>منصة البناء</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{role === "client" ? "لوحة تحكم العميل" : role === "office" ? "لوحة تحكم المكتب" : "لوحة تحكم المقاول"}</div></div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Notification Bell */}
        <div style={{ position: "relative" }}>
          <div onClick={() => setShowNotif(!showNotif)} style={{ width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, cursor: "pointer", background: showNotif ? "rgba(255,255,255,.2)" : "transparent", transition: "background .15s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.15)"}
            onMouseLeave={e => { if (!showNotif) e.currentTarget.style.background = "transparent"; }}>
            🔔
            {unreadCount > 0 && <div style={{ position: "absolute", top: 2, right: 2, width: 16, height: 16, borderRadius: "50%", background: "#E24B4A", color: "#fff", fontSize: 9, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{unreadCount}</div>}
          </div>
          {showNotif && (
            <div style={{ position: "absolute", top: 44, left: 0, width: 340, background: "#fff", borderRadius: 14, border: "1px solid #e8ecf1", boxShadow: "0 12px 40px rgba(0,0,0,.15)", zIndex: 50, overflow: "hidden" }}>
              <div style={{ padding: "10px 14px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>الإشعارات</span>
                <span style={{ fontSize: 11, color: "#3b82f6", cursor: "pointer" }} onClick={() => showToast("تم تحديد الكل كمقروء")}>تحديد الكل كمقروء</span>
              </div>
              <div style={{ maxHeight: 320, overflowY: "auto" }}>
                {NOTIFS.slice(0, 5).map(n => (
                  <div key={n.id} onClick={() => { n.target && setPage(n.target); setShowNotif(false); }} style={{ display: "flex", gap: 10, padding: "10px 14px", borderBottom: "1px solid #f1f5f9", cursor: "pointer", background: n.unread ? "#f0f7ff" : "transparent", transition: "background .1s" }}
                    onMouseEnter={e => e.currentTarget.style.background = n.unread ? "#e8f2ff" : "#f8fafc"}
                    onMouseLeave={e => e.currentTarget.style.background = n.unread ? "#f0f7ff" : "transparent"}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: n.bg, color: n.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, flexShrink: 0 }}>{n.icon}</div>
                    <div style={{ flex: 1 }}><div style={{ fontSize: 12, color: "#0f172a", lineHeight: 1.5 }}>{n.text}</div><div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>{n.time}</div></div>
                    {n.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6", flexShrink: 0, alignSelf: "center" }} />}
                  </div>
                ))}
              </div>
              <div style={{ padding: "10px 14px", textAlign: "center", borderTop: "1px solid #f1f5f9" }}>
                <span onClick={() => { setPage("notifications"); setShowNotif(false); }} style={{ fontSize: 12, color: "#3b82f6", fontWeight: 600, cursor: "pointer" }}>عرض كل الإشعارات ←</span>
              </div>
            </div>
          )}
        </div>
        <div style={{ padding: "6px 14px", borderRadius: 8, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.15)", fontSize: 12, color: "#e2e8f0", display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 14 }}>{profile.avatar}</span> {userName}
        </div>
        <button onClick={() => { setAuthStep("landing"); setPage("dashboard"); setActiveId(null); setPhone(""); setPass(""); setShowNotif(false); }} style={{ padding: "8px 18px", background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 8, color: "#e2e8f0", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>خروج</button>
      </div>
    </div></header>
  );

  // ══════════════════════════════════════
  // CLIENT: Dashboard
  // ══════════════════════════════════════
  const Dashboard = () => (
    <div style={s.container}>
      <div style={{ background: "linear-gradient(135deg,#1e3a5f,#0f172a)", borderRadius: 16, padding: "28px 32px", color: "#fff", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><div style={{ fontSize: 20, fontWeight: 700 }}>أهلاً، {userName}</div><div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4 }}>آخر تسجيل دخول: اليوم {new Date().toLocaleTimeString("ar-KW", { hour: "2-digit", minute: "2-digit" })}</div></div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button style={{ padding: "10px 20px", background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 10, color: "#e2e8f0", fontSize: 13, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }} onClick={() => setPage("settings")}>⚙️ الإعدادات</button>
          <button style={s.goldBtn} onClick={() => setPage("chooseType")}>+ طلب مشروع جديد</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { count: (projectSubmitted && !projectCancelled && (!officeAccepted || selectedPath === "direct")) ? 1 : 0, label: "طلب جديد", color: "#3b82f6", icon: "📋", clickable: projectSubmitted && !projectCancelled, target: selectedPath === "direct" ? "directFlow" : "timeline" },
          { count: officeAccepted || (selectedPath === "direct" && directStep >= 3) ? 2 : 1, label: "طلب قائم", color: "#f59e0b", icon: "⚙️", clickable: true, target: selectedPath === "direct" ? "directFlow" : "activeRequests" },
          { count: 1, label: "طلب منتهي", color: "#10b981", icon: "✅", clickable: true, target: "completedRequests" },
          { count: projectCancelled ? 2 : 1, label: "طلب ملغي", color: "#ef4444", icon: "✕", clickable: false, target: null },
        ].map((st, i) => (
          <div key={i} style={{ ...s.card, borderRight: `4px solid ${st.color}`, cursor: st.clickable ? "pointer" : "default", transition: "all .25s" }}
            onClick={() => st.clickable && st.target && setPage(st.target)}
            onMouseEnter={e => { if (st.clickable) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,.08)"; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{st.count}</div><div style={{ fontSize: 24 }}>{st.icon}</div></div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{st.label}</div>
          </div>
        ))}
      </div>
      {/* Direct Contractor Project Notice */}
      {selectedPath === "direct" && projectSubmitted && !projectCancelled && (
        <div style={{ background: "#fffbeb", borderRadius: 16, padding: "20px 28px", border: "1px solid #fde68a", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#f59e0b,#92400e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>{directProjectScope === "structure" ? "🔨" : directProjectScope === "renovation" ? "🔧" : "🎨"}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 14, fontWeight: 700, color: "#92400e" }}>{projectForm.name || "مشروع مباشر"}</span><span style={{ background: "#f59e0b", color: "#0f172a", padding: "1px 6px", borderRadius: 4, fontSize: 9, fontWeight: 700 }}>مباشر</span></div>
            <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>{selectedOffice?.name} — {directStep === 3 ? "بانتظار BOQ من المقاول" : directStep === 4 ? "راجع جدول الكميات" : directStep === 5 ? "بانتظار التسعير" : directStep === 6 ? "راجع السعر" : directStep === 7 ? "توقيع العقد" : directStep === 8 ? "المنصة تتحقق" : directStep === 9 ? "قيد التنفيذ" : "جاري"}</div>
          </div>
          <button style={{ padding: "8px 18px", background: "#92400e", color: "#fff", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }} onClick={() => setPage("directFlow")}>متابعة ←</button>
        </div>
      )}
      {/* Office Accepted Notice */}
      {officeAccepted && projectSubmitted && !projectCancelled && selectedPath !== "direct" && (
        <div style={{ background: "#f0fdf4", borderRadius: 16, padding: "20px 28px", border: "1px solid #bbf7d0", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>✅</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#065f46" }}>المكتب الهندسي قبل مشروعك!</div>
            <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>{selectedOffice?.name} — {contractOfficeUploaded && contractClientUploaded ? "العقد ساري — التصميم جاري" : "الخطوة التالية: توقيع عقد التصميم عند المكتب"}</div>
          </div>
          <button style={{ padding: "8px 18px", background: "#065f46", color: "#fff", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }} onClick={() => setPage(contractOfficeUploaded && contractClientUploaded ? "timeline" : "digitalContract")}>{contractOfficeUploaded && contractClientUploaded ? "متابعة المشروع ←" : "توقيع العقد ←"}</button>
        </div>
      )}
      {/* New Project Card (office path - before acceptance) */}
      {projectSubmitted && !projectCancelled && !officeAccepted && selectedPath !== "direct" && (
        <div style={{ ...s.card, borderRight: "4px solid #3b82f6", border: "1px solid #bfdbfe" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}><span style={{ background: "#eff6ff", color: "#1e40af", padding: "2px 10px", borderRadius: 10, fontSize: 11, marginLeft: 8 }}>جديد</span>طلبات جديدة</h3>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", cursor: "pointer", borderRadius: 10, background: "#f8fafc", border: "1px solid #e8ecf1", transition: "all .15s" }}
            onClick={() => setPage("timeline")}
            onMouseEnter={e => { e.currentTarget.style.background = "#f0f4ff"; e.currentTarget.style.borderColor = "#3b82f6"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#fff" }}>🏠</div><div><div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{projectForm.name || "مشروع جديد"}</div><div style={{ fontSize: 12, color: "#64748b" }}>{selectedOffice?.name} — بانتظار قبول المكتب</div></div></div>
            <div style={{ textAlign: "left" }}><div style={s.badge("#fffbeb", "#92400e")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#f59e0b" }} />بانتظار القبول</div></div>
          </div>
        </div>
      )}
      {/* Cancelled Notice */}
      {projectCancelled && (
        <div style={{ background: "#fef2f2", borderRadius: 16, padding: "20px 28px", border: "1px solid #fecaca", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 20 }}>🚫</div>
          <div><div style={{ fontSize: 13, fontWeight: 600, color: "#dc2626" }}>تم إلغاء طلب: {projectForm.name || "مشروع جديد"}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>تم إشعار المكتب الهندسي بالإلغاء</div></div>
        </div>
      )}
      <div style={s.card}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>الطلبات القائمة</h3>
        <div onClick={() => setPage("activeDetail")} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", cursor: "pointer", borderRadius: 8, transition: "all .15s" }}
          onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          <div><div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a", marginBottom: 4 }}>ترميم فيلا العارضية</div><div style={{ fontSize: 12, color: "#64748b" }}>عواصف للاستشارات — مرحلة التشطيبات</div></div>
          <div style={{ textAlign: "left" }}><div style={s.statusBadge("جاري")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#3b82f6" }} />جاري</div><div style={{ fontSize: 11, color: "#94a3b8", marginTop: 6 }}>{milestoneApproved ? 72 : 62}% مكتمل</div></div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // CLIENT: Choose Project Type
  // ══════════════════════════════════════
  const ChooseType = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>نوع المشروع</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>اختر نوع المشروع لبدء رحلتك</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        {[
          { icon: "🏠", name: "بناء سكني جديد", desc: "بناء فيلا أو منزل من الصفر", duration: "٨-١٤ شهر", cost: "٦٠,٠٠٠ - ١٥٠,٠٠٠ د.ك", requires: "رخصة بلدية + تصاميم معتمدة", color: "#2563eb" },
          { icon: "🔧", name: "ترميم وتجديد", desc: "ترميم أو توسعة عقار قائم", duration: "٢-٦ أشهر", cost: "١٠,٠٠٠ - ٥٠,٠٠٠ د.ك", requires: "تصاميم التعديلات", color: "#f59e0b" },
          { icon: "🏗️", name: "هدم وإعادة بناء", desc: "هدم المبنى القائم وبناء جديد", duration: "١٠-١٦ شهر", cost: "٨٠,٠٠٠ - ١٨٠,٠٠٠ د.ك", requires: "رخصة هدم + رخصة بناء", color: "#dc2626" },
          { icon: "🏢", name: "تجاري / استثماري", desc: "مشروع تجاري أو عمارة استثمارية", duration: "١٢-٢٤ شهر", cost: "١٥٠,٠٠٠+ د.ك", requires: "رخصة تجارية + تصاميم", color: "#8b5cf6" },
        ].map((t, i) => (
          <div key={i} style={{ ...s.card, cursor: "pointer", transition: "all .25s", borderTop: `3px solid ${t.color}` }}
            onClick={() => { setProjectType(t.name); setPage("choosePath"); }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ textAlign: "center", marginBottom: 12 }}><div style={{ fontSize: 32 }}>{t.icon}</div></div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 4, textAlign: "center" }}>{t.name}</div>
            <div style={{ fontSize: 12, color: "#64748b", textAlign: "center", marginBottom: 12 }}>{t.desc}</div>
            <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: 10, fontSize: 11 }}>
              {[["⏱️ المدة المتوقعة", t.duration], ["💰 متوسط التكلفة", t.cost], ["📋 المتطلبات", t.requires]].map(([k, v], j) => <div key={j} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", color: "#64748b" }}><span>{k}</span><span style={{ fontWeight: 600, color: "#0f172a", fontSize: 10 }}>{v}</span></div>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // CLIENT: Choose Path (Office vs Contractor)
  // ══════════════════════════════════════
  const ChoosePath = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("chooseType")}>→ العودة لاختيار النوع</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>اختيار المسار</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>كيف تريد تنفيذ مشروعك؟</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* مكتب هندسي — مفعّل */}
        <div style={{ ...s.card, cursor: "pointer", transition: "all .25s", position: "relative", overflow: "hidden" }}
          onClick={() => { setSelectedPath("office"); setPage("offices"); }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(30,58,95,.12)"; e.currentTarget.style.borderColor = "#1e3a5f"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ position: "absolute", top: 12, left: 12, background: "#10b981", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700 }}>موصى به ✓</div>
          <div style={{ textAlign: "center", paddingTop: 12 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 16px" }}>📐</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>مكتب هندسي</div>
            <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, marginBottom: 16 }}>مكتب هندسي يُشرف على التصميم والتنفيذ ويحمي حقوقك</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, textAlign: "right" }}>
              {["تصميم معماري وإنشائي معتمد", "جدول كميات (BOQ) مفصّل", "إشراف هندسي على التنفيذ", "طرح مناقصة للمقاولين", "مقارنة عروض شفافة"].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#475569" }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#ecfdf5", color: "#065f46", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>✓</div>
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 20, padding: "12px 0", borderTop: "1px solid #f1f5f9", textAlign: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#1e3a5f" }}>اختيار مكتب هندسي ←</span>
          </div>
        </div>

        {/* مقاول مباشرة — مفعّل */}
        <div style={{ ...s.card, cursor: "pointer", transition: "all .25s", position: "relative", overflow: "hidden" }}
          onClick={() => { setSelectedPath("direct"); setPage("directContractors"); }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(245,158,11,.12)"; e.currentTarget.style.borderColor = "#f59e0b"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ position: "absolute", top: 12, left: 12, background: "#f59e0b", color: "#0f172a", padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700 }}>هيكل / ترميم / تشطيبات</div>
          <div style={{ textAlign: "center", paddingTop: 12 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg,#fef3c7,#fde68a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 16px" }}>🏗️</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>مقاول مباشرة</div>
            <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, marginBottom: 16 }}>تختار مقاول بنفسك وتتعامل معه مباشرة بدون مكتب هندسي</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, textAlign: "right" }}>
              {["بناء متقطع (هيكل أسود / مرحلة واحدة)", "ترميم وتجديد", "تشطيبات داخلية وخارجية", "عقد لكل مرحلة — تكرر حسب الحاجة", "بدون تكلفة إشراف هندسي"].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#475569" }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fffbeb", color: "#92400e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>✓</div>
                  {f}
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 20, padding: "12px 0", borderTop: "1px solid #f1f5f9", textAlign: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#92400e" }}>اختيار مقاول مباشرة ←</span>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div style={{ marginTop: 20, padding: "16px 20px", background: "#eff6ff", borderRadius: 12, border: "1px solid #bfdbfe", display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{ fontSize: 20, flexShrink: 0 }}>💡</div>
        <div><div style={{ fontSize: 13, fontWeight: 700, color: "#1e40af", marginBottom: 4 }}>ما الفرق؟</div><div style={{ fontSize: 12, color: "#475569", lineHeight: 1.7 }}>المكتب الهندسي يُعد تصاميم معتمدة وجدول كميات دقيق ويشرف على التنفيذ — مناسب للبناء الكامل من الصفر. المقاول المباشر مناسب لـ: بناء متقطع (هيكل أسود فقط أو مرحلة واحدة)، ترميم، تشطيبات — حيث يمكنك تكرار العقد لكل مرحلة.</div></div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // CLIENT: Direct Contractors List
  // ══════════════════════════════════════
  const DIRECT_CONTRACTORS = [
    { id: 1, name: "مؤسسة البناء الذهبي", type: "بناء + ترميم", logo: "🏗️", rating: 4.7, projects: 85, exp: "12 سنة", location: "الفروانية", reg: "KW-CON-8834", desc: "مؤسسة متخصصة في البناء السكني والترميم. فريق من 25 عامل مع معدات حديثة.", specialties: ["بناء فلل", "ترميم شامل", "توسعات", "تشطيبات"] },
    { id: 2, name: "شركة البناء المتحد", type: "بناء كامل", logo: "🔨", rating: 4.5, projects: 120, exp: "15 سنة", location: "حولي", reg: "KW-CON-4412", desc: "من أكبر شركات المقاولات في الكويت. خبرة واسعة في المشاريع السكنية والتجارية.", specialties: ["بناء سكني", "بناء تجاري", "مقاولات عامة", "أعمال خارجية"] },
    { id: 3, name: "أبو محمد للمقاولات", type: "ترميم متخصص", logo: "🔧", rating: 4.3, projects: 200, exp: "8 سنوات", location: "السالمية", reg: "KW-CON-7721", desc: "متخصصون في الترميم والتجديد. أسعار تنافسية وسرعة في التنفيذ.", specialties: ["ترميم", "تجديد حمامات", "تجديد مطابخ", "دهان وتشطيبات"] },
    { id: 4, name: "مقاولات الخليج", type: "بناء شامل", logo: "⚡", rating: 4.6, projects: 95, exp: "10 سنوات", location: "الأحمدي", reg: "KW-CON-5533", desc: "مقاولات متكاملة مع ضمان شامل. نعمل بأحدث المعدات ومواد البناء عالية الجودة.", specialties: ["بناء فلل", "هدم وإعادة بناء", "عزل", "تكييف مركزي"] },
  ];
  // Merge static list with registered contractor accounts
  const registeredContractors = accounts.filter(a => a.role === "contractor" && !DIRECT_CONTRACTORS.some(d => d.reg === a.reg))
    .map((a, i) => ({ id: 100 + i, name: a.name, type: "مقاول مسجّل", logo: "👷", rating: 0, projects: 0, exp: "جديد", location: "الكويت", reg: a.reg || "—", desc: `مقاول مسجّل حديثاً على المنصة. تواصل معه مباشرة للتعرف على خدماته.`, specialties: ["مقاول عام"], isNew: true, phone: a.phone }));
  const allDirectContractors = [...DIRECT_CONTRACTORS, ...registeredContractors];

  const DirectContractors = () => {
    const q = contractorSearch.toLowerCase();
    const filteredRegistered = registeredContractors.filter(c => !q || c.name.includes(contractorSearch) || (c.reg || "").includes(contractorSearch) || (c.phone || "").includes(contractorSearch));
    const filteredStatic = DIRECT_CONTRACTORS.filter(c => !q || c.name.includes(contractorSearch) || c.type.includes(contractorSearch) || c.location.includes(contractorSearch) || c.reg.includes(contractorSearch));
    const totalResults = filteredRegistered.length + filteredStatic.length;
    return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("choosePath")}>→ العودة لاختيار المسار</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>اختيار مقاول مباشرة</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 16 }}>اختر المقاول المناسب لمشروعك — بدون مكتب هندسي ({allDirectContractors.length} مقاول متاح)</p>
      {/* Search */}
      <div style={{ position: "relative", marginBottom: 16 }}>
        <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "#94a3b8" }}>🔍</div>
        <input style={{ ...s.input, paddingRight: 42, fontSize: 14 }} value={contractorSearch} onChange={e => setContractorSearch(e.target.value)} placeholder="ابحث بالاسم أو النوع أو الموقع أو السجل التجاري..." />
        {contractorSearch && <div onClick={() => setContractorSearch("")} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "#94a3b8", cursor: "pointer" }}>✕</div>}
      </div>
      {contractorSearch && <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>نتائج البحث: {totalResults} مقاول {totalResults === 0 ? "— جرّب كلمات أخرى" : ""}</div>}
      {/* Warning */}
      {!contractorSearch && <div style={{ padding: "14px 18px", background: "#fffbeb", borderRadius: 12, border: "1px solid #fde68a", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{ fontSize: 18 }}>⚠️</div>
        <div><div style={{ fontSize: 13, fontWeight: 700, color: "#92400e", marginBottom: 2 }}>تنبيه مهم — هذا المسار مناسب لـ:</div><div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.7 }}>🔨 بناء متقطع (هيكل أسود / مرحلة واحدة) — 🔧 ترميم وتجديد — 🎨 تشطيبات. يمكنك تكرار العقد مع نفس المقاول أو مقاول آخر لكل مرحلة. أنت المسؤول عن متابعة الجودة بنفسك.</div></div>
      </div>}
      {/* Registered contractors */}
      {filteredRegistered.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#065f46", marginBottom: 10 }}>🆕 مقاولون مسجّلون حديثاً ({filteredRegistered.length})</div>
          {filteredRegistered.map(c => (
            <div key={c.id} style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s", border: "2px solid #bbf7d0", background: "#f0fdf4", marginBottom: 8 }}
              onClick={() => { setSelectedOffice(c); setPage("directContractorDetail"); }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(16,185,129,.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg,#065f46,#10b981)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "#fff", flexShrink: 0 }}>{c.logo}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{c.name}</span>
                  <span style={{ background: "#10b981", color: "#fff", padding: "2px 8px", borderRadius: 6, fontSize: 9, fontWeight: 700 }}>جديد</span>
                </div>
                <div style={{ fontSize: 12, color: "#64748b" }}>سجل تجاري: {c.reg} {c.phone ? `— هاتف: +965 ${c.phone}` : ""}</div>
              </div>
              <div style={s.badge("#ecfdf5", "#065f46")}>مسجّل ✓</div>
            </div>
          ))}
        </div>
      )}
      {/* Static contractors */}
      {filteredStatic.length > 0 && <div style={{ fontSize: 13, fontWeight: 700, color: "#64748b", marginBottom: 10 }}>🏗️ المقاولون المعتمدون ({filteredStatic.length})</div>}
      {filteredStatic.map(c => (
        <div key={c.id} style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s", marginBottom: 8 }}
          onClick={() => { setSelectedOffice(c); setPage("directContractorDetail"); }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.08)"; e.currentTarget.style.borderColor = "#f59e0b"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg,#92400e,#f59e0b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "#fff", flexShrink: 0 }}>{c.logo}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{c.name}</div>
            <div style={{ fontSize: 12, color: "#64748b" }}>{c.type} — {c.location}</div>
            <div style={{ color: "#f59e0b", fontSize: 14, marginTop: 4 }}>{stars(c.rating)}</div>
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={s.badge("#fffbeb", "#92400e")}>{c.projects + (projectDelivered && selectedOffice?.id === c.id ? 1 : 0)} مشروع</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 8, textAlign: "center" }}>خبرة {c.exp}</div>
            {projectDelivered && selectedOffice?.id === c.id && projectRating > 0 && <div style={{ display: "flex", justifyContent: "center", gap: 1, marginTop: 4 }}>{[1,2,3,4,5].map(star => <span key={star} style={{ color: star <= projectRating ? "#f59e0b" : "#e2e8f0", fontSize: 10 }}>★</span>)}</div>}
          </div>
        </div>
      ))}
      {totalResults === 0 && contractorSearch && <div style={{ textAlign: "center", padding: 40, color: "#94a3b8" }}>لا توجد نتائج لـ "{contractorSearch}" — جرّب كلمات أخرى</div>}
    </div>
  );};

  // ══════════════════════════════════════
  // CLIENT: Direct Contractor Detail
  // ══════════════════════════════════════
  const DirectContractorDetail = () => {
    const c = selectedOffice; if (!c) return null;
    return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("directContractors")}>→ العودة لقائمة المقاولين</div>
      <div style={{ ...s.detailHeader, background: c.isNew ? "linear-gradient(135deg,#065f46,#10b981)" : "linear-gradient(135deg,#92400e,#f59e0b)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{c.logo}</div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 22, fontWeight: 700 }}>{c.name}</span>{c.isNew && <span style={{ background: "rgba(255,255,255,.25)", padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700 }}>مسجّل حديثاً</span>}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>{c.type}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span style={s.chip}>📍 {c.location}</span><span style={s.chip}>📄 {c.reg}</span>
          {c.rating > 0 && <span style={s.chip}>⭐ {c.rating}</span>}
          {(c.projects > 0 || projectDelivered) && <span style={s.chip}>🏗️ {(c.projects || 0) + (projectDelivered && selectedOffice?.id === c?.id ? 1 : 0)} مشروع</span>}
          <span style={s.chip}>📅 {c.exp}</span>
          {c.phone && <span style={s.chip}>📱 +965 {c.phone}</span>}
        </div>
      </div>
      <div style={s.card}><p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8 }}>{c.desc}</p></div>
      {c.isNew && (
        <div style={{ padding: "14px 18px", background: "#eff6ff", borderRadius: 12, border: "1px solid #bfdbfe", marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 10 }}>
          <div style={{ fontSize: 18 }}>💡</div>
          <div><div style={{ fontSize: 13, fontWeight: 700, color: "#1e40af", marginBottom: 2 }}>مقاول مسجّل حديثاً</div><div style={{ fontSize: 12, color: "#475569", lineHeight: 1.7 }}>هذا المقاول سجّل حساب جديد على المنصة. ننصحك بالتواصل معه مباشرة للتعرف على خدماته وأعماله السابقة قبل الاختيار.</div></div>
        </div>
      )}
      <div style={s.card}>
        <div style={s.infoTitle}>🔧 التخصصات</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{c.specialties?.map((sp, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10, background: "#fffbeb", border: "1px solid #fde68a" }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#f59e0b", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700 }}>✓</div>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#92400e" }}>{sp}</span>
          </div>
        ))}</div>
      </div>
      {/* Completed Projects on Platform */}
      {(projectDelivered && selectedOffice?.id === c?.id) && (
        <div style={s.card}>
          <div style={s.infoTitle}>🏆 مشاريع مكتملة على المنصة</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#10b981,#065f46)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#fff" }}>✅</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 2 }}>{projectForm.name || "مشروع مكتمل"}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{projectForm.district || "—"} — {directProjectScope === "structure" ? "بناء متقطع" : directProjectScope === "renovation" ? "ترميم" : "تشطيبات"}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                {projectRating > 0 && <div style={{ display: "flex", alignItems: "center", gap: 2 }}>{[1,2,3,4,5].map(star => <span key={star} style={{ color: star <= projectRating ? "#f59e0b" : "#e2e8f0", fontSize: 12 }}>★</span>)}<span style={{ fontSize: 11, color: "#64748b", marginRight: 4 }}>{projectRating}/5</span></div>}
                <div style={s.badge("#ecfdf5", "#065f46")}>مكتمل ✅</div>
              </div>
              {projectReview && <div style={{ fontSize: 11, color: "#475569", marginTop: 6, fontStyle: "italic" }}>"{projectReview}"</div>}
            </div>
          </div>
        </div>
      )}
      {/* Stats */}
      {c && !c.isNew && (
        <div style={{ ...s.card, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <div style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>{(c.projects || 0) + (projectDelivered && selectedOffice?.id === c?.id ? 1 : 0)}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>مشروع مكتمل</div></div>
          <div style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 800, color: "#f59e0b" }}>{c.rating > 0 ? c.rating : "—"}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>تقييم</div></div>
          <div style={{ textAlign: "center" }}><div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>{c.exp}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>خبرة</div></div>
        </div>
      )}
      {/* Risk Warning */}
      <div style={{ padding: "14px 18px", background: "#fef2f2", borderRadius: 12, border: "1px solid #fecaca", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{ fontSize: 18 }}>🔴</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#dc2626", marginBottom: 4 }}>مسؤوليتك في هذا المسار</div>
          <div style={{ fontSize: 12, color: "#dc2626", lineHeight: 1.7 }}>
            {["أنت تتفاوض على السعر مباشرة مع المقاول", "لا يوجد جدول كميات (BOQ) معتمد من مكتب هندسي", "أنت تُشرف على جودة التنفيذ بنفسك", "أوامر التغيير تكون بينك وبين المقاول فقط", "في حال الخلاف — لا يوجد طرف فني محايد"].map((r, i) => <div key={i} style={{ display: "flex", gap: 6, marginBottom: 2 }}><span>•</span>{r}</div>)}
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#92400e,#f59e0b)" }} onClick={() => { setDirectStep(1); setPage("directFlow"); }}>اختيار هذا المقاول وإنشاء المشروع ←</button>
        <button style={{ padding: 14, background: "#fff", color: "#1e40af", border: "1.5px solid #bfdbfe", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => { setPage("choosePath"); showToast("ننصحك بالمكتب الهندسي — أفضل حماية"); }}>🔙 أفضّل مكتب هندسي</button>
      </div>
    </div>
  );};

  // ══════════════════════════════════════
  // CLIENT: Direct Contractor Flow (9 Steps)
  // ══════════════════════════════════════
  const directContractSigned = directContractUploaded.client && directContractUploaded.contractor;
  const DirectFlow = () => {
    const c = selectedOffice;
    const stepLabels = ["إقرار المسؤولية", "إنشاء المشروع", "إعداد BOQ", "مراجعة BOQ", "التسعير", "مراجعة السعر", "توقيع العقد", "تحقق المنصة", "التنفيذ"];
    const stColor = (i) => directStep > i + 1 ? "#10b981" : directStep === i + 1 ? "#3b82f6" : "#cbd5e1";
    return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => directStep === 1 ? setPage("directContractorDetail") : directStep === 9 ? setPage("dashboard") : setDirectStep(Math.max(1, directStep - 1))}>→ {directStep === 1 ? "العودة لتفاصيل المقاول" : directStep === 9 ? "العودة للوحة التحكم" : "الخطوة السابقة"}</div>
      {/* Progress Bar */}
      <div style={{ display: "flex", gap: 2, marginBottom: 24 }}>
        {stepLabels.map((l, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ height: 4, borderRadius: 2, background: stColor(i), marginBottom: 4, transition: "background .3s" }} />
            <div style={{ fontSize: 8, color: stColor(i), fontWeight: directStep === i + 1 ? 700 : 400 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Step 1: Disclaimer */}
      {directStep === 1 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#dc2626", marginBottom: 8, textAlign: "center" }}>⚠️ إقرار المسؤولية</h2>
          <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24, textAlign: "center" }}>يجب قراءة والموافقة على الشروط التالية قبل المتابعة</p>
          <div style={{ ...s.card, border: "2px solid #fecaca", background: "#fef2f2" }}>
            <div style={{ fontSize: 13, color: "#dc2626", lineHeight: 2 }}>
              {["أفهم أنني أختار التعامل المباشر مع المقاول بدون إشراف مكتب هندسي.", "أتحمل كامل المسؤولية عن متابعة جودة التنفيذ ومطابقته للمواصفات.", "أفهم أن المنصة لا تتدخل في أي خلاف بيني وبين المقاول.", "أفهم أنه لا يوجد طرف فني محايد يراجع الأعمال أو يعتمد المراحل.", "أفهم أن جدول الكميات (BOQ) يُعده المقاول وليس طرف محايد — المنصة تنصح باستشارة مهندس مستقل.", "أوافق على أن المنصة تعمل كوسيط تقني فقط ولا تتحمل أي مسؤولية عن جودة التنفيذ أو الخلافات."].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 4, border: "2px solid #dc2626", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: directDisclaimer ? "#dc2626" : "transparent", flexShrink: 0, marginTop: 2 }}>✓</div>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div onClick={() => setDirectDisclaimer(!directDisclaimer)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 20px", background: directDisclaimer ? "#f0fdf4" : "#fff", borderRadius: 12, border: `2px solid ${directDisclaimer ? "#10b981" : "#e2e8f0"}`, cursor: "pointer", marginTop: 16, marginBottom: 16, transition: "all .2s" }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, border: `2px solid ${directDisclaimer ? "#10b981" : "#cbd5e1"}`, background: directDisclaimer ? "#10b981" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, fontWeight: 700 }}>{directDisclaimer ? "✓" : ""}</div>
            <span style={{ fontSize: 14, fontWeight: 700, color: directDisclaimer ? "#065f46" : "#0f172a" }}>أقرّ بأنني قرأت وفهمت جميع الشروط أعلاه وأوافق عليها</span>
          </div>
          <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, opacity: directDisclaimer ? 1 : .4 }} disabled={!directDisclaimer} onClick={() => setDirectStep(2)}>الموافقة والمتابعة ←</button>
        </div>
      )}

      {/* Step 2: Create Project */}
      {directStep === 2 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>إنشاء المشروع</h2>
          <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>مع {c?.name || "المقاول"} — مقاول مباشر (بدون مكتب هندسي)</p>
          {/* Scope Selection */}
          <div style={s.card}>
            <div style={s.infoTitle}>📋 نطاق المشروع — ما الذي تريده من المقاول؟</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 8 }}>
              {[
                { key: "structure", icon: "🔨", label: "بناء متقطع", desc: "هيكل أسود / مرحلة واحدة", example: "مثال: صب الأساسات والأعمدة فقط" },
                { key: "renovation", icon: "🔧", label: "ترميم", desc: "ترميم أو تجديد عقار قائم", example: "مثال: ترميم الحمام + المطبخ" },
                { key: "finishing", icon: "🎨", label: "تشطيبات", desc: "أعمال تشطيب داخلية أو خارجية", example: "مثال: بلاط + دهان + جبس" },
              ].map(sc => (
                <div key={sc.key} onClick={() => setDirectProjectScope(sc.key)}
                  style={{ padding: "16px 12px", borderRadius: 12, border: `2px solid ${directProjectScope === sc.key ? "#f59e0b" : "#e2e8f0"}`, background: directProjectScope === sc.key ? "#fffbeb" : "#fff", cursor: "pointer", textAlign: "center", transition: "all .15s" }}
                  onMouseEnter={e => { if (directProjectScope !== sc.key) e.currentTarget.style.borderColor = "#fde68a"; }}
                  onMouseLeave={e => { if (directProjectScope !== sc.key) e.currentTarget.style.borderColor = "#e2e8f0"; }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{sc.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: directProjectScope === sc.key ? "#92400e" : "#0f172a", marginBottom: 2 }}>{sc.label}</div>
                  <div style={{ fontSize: 10, color: "#94a3b8", lineHeight: 1.4 }}>{sc.desc}</div>
                </div>
              ))}
            </div>
            {directProjectScope && <div style={{ fontSize: 11, color: "#92400e", background: "#fffbeb", padding: "8px 12px", borderRadius: 8, textAlign: "center" }}>
              {directProjectScope === "structure" ? "💡 يمكنك تكرار العقد مع نفس المقاول أو مقاول آخر لكل مرحلة بناء" : directProjectScope === "renovation" ? "💡 حدّد بدقة ما تريد ترميمه — هذا يساعد المقاول على إعداد BOQ دقيق" : "💡 التشطيبات تشمل: بلاط، دهان، جبس، أبواب، نوافذ، أعمال كهرباء وسباكة نهائية"}
            </div>}
          </div>
          <div style={s.card}>
            <div style={{ marginBottom: 16 }}><label style={s.label}>اسم المشروع *</label><input style={s.input} value={projectForm.name} onChange={e => updateForm("name", e.target.value)} placeholder={directProjectScope === "structure" ? "مثال: بناء الهيكل الأسود — فيلا العارضية" : directProjectScope === "renovation" ? "مثال: ترميم الحمام والمطبخ" : directProjectScope === "finishing" ? "مثال: تشطيبات الدور الأرضي" : "مثال: مشروع ترميم"} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
              <div><label style={s.label}>المنطقة *</label>
                <select style={{ ...s.input, cursor: "pointer" }} value={projectForm.district} onChange={e => updateForm("district", e.target.value)}>
                  <option value="">— اختر —</option>
                  {[{ g: "العاصمة", a: ["الشرق", "المرقاب", "الشامية", "السرة", "اليرموك", "الشويخ"] }, { g: "حولي", a: ["حولي", "السالمية", "الجابرية", "بيان", "سلوى"] }, { g: "الفروانية", a: ["الفروانية", "خيطان", "العارضية", "الأندلس", "الفردوس"] }, { g: "الأحمدي", a: ["الأحمدي", "الفحيحيل", "المنقف", "صباح الأحمد", "المهبولة"] }, { g: "الجهراء", a: ["الجهراء", "القيروان", "سعد العبدالله"] }, { g: "مبارك الكبير", a: ["العدان", "القرين", "صباح السالم", "أبو فطيرة"] }].map(g => <optgroup key={g.g} label={g.g}>{g.a.map(a => <option key={a} value={a}>{a}</option>)}</optgroup>)}
                </select>
              </div>
              <div><label style={s.label}>المساحة (م²)</label><input style={s.input} type="number" value={projectForm.area} onChange={e => updateForm("area", e.target.value)} placeholder="مثال: 150" /></div>
            </div>
            <div><label style={s.label}>وصف المشروع *</label><textarea style={{ ...s.input, minHeight: 70, resize: "vertical", fontFamily: "inherit" }} value={projectForm.description} onChange={e => updateForm("description", e.target.value)} placeholder="صف ما تريده بالتفصيل: ترميم حمام رئيسي + تجديد المطبخ + تغيير الأرضيات..." /></div>
          </div>
          <div style={s.card}>
            <div style={s.infoTitle}>📎 التصاميم والمرجعيات</div>
            <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12, lineHeight: 1.6 }}>ساعد المقاول على فهم ما تريد — اختر طريقة أو أكثر:</p>
            {[{ icon: "📐", title: "رفع تصاميم موجودة", desc: "إذا عندك تصاميم من مهندس سابق" }, { icon: "📷", title: "رفع صور مرجعية", desc: "صور لتصاميم تعجبك أو شكل مشابه تريده" }, { icon: "📝", title: "وصف نصي فقط", desc: "المقاول يقدّم تصوّره بناءً على وصفك" }].map((o, i) => (
              <div key={i} onClick={() => showToast(`تم اختيار: ${o.title} (محاكاة)`)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 10, border: "1.5px dashed #cbd5e1", cursor: "pointer", marginBottom: 8, transition: "all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.background = "#f0f7ff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}>
                <div style={{ fontSize: 24 }}>{o.icon}</div>
                <div><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{o.title}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{o.desc}</div></div>
              </div>
            ))}
          </div>
          <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, opacity: projectForm.name && projectForm.district && directProjectScope ? 1 : .4 }}
            disabled={!projectForm.name || !projectForm.district || !directProjectScope}
            onClick={() => { setProjectSubmitted(true); setDirectStep(3); showToast("تم إرسال المشروع للمقاول — بانتظار BOQ"); }}>إرسال المشروع للمقاول ←</button>
        </div>
      )}

      {/* Chat Component - shared between steps */}
      {directStep >= 3 && directStep <= 9 && (
        <div style={{ maxWidth: 600, margin: "0 auto", marginBottom: 20 }}>
          <div style={{ ...s.card, padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>💬 محادثة المشروع — {role === "client" ? (c?.name || "المقاول") : (accounts.find(a => a.role === "client")?.name || "العميل")}</div>
              <div style={{ fontSize: 10, color: "#94a3b8" }}>{directChat.length} رسالة</div>
            </div>
            <div style={{ maxHeight: 200, overflowY: "auto", padding: "12px 16px" }}>
              {directChat.map((msg, i) => (
                <div key={i} style={{ marginBottom: 8, textAlign: msg.sender === "system" ? "center" : msg.sender === role ? "left" : "right" }}>
                  {msg.sender === "system" ? (
                    <div style={{ fontSize: 10, color: "#94a3b8", background: "#f1f5f9", padding: "4px 12px", borderRadius: 10, display: "inline-block" }}>{msg.text}</div>
                  ) : (
                    <div style={{ display: "inline-block", maxWidth: "80%", padding: "8px 14px", borderRadius: 12, background: msg.sender === role ? "#eff6ff" : "#f0fdf4", border: `1px solid ${msg.sender === role ? "#bfdbfe" : "#bbf7d0"}`, textAlign: "right" }}>
                      <div style={{ fontSize: 10, fontWeight: 600, color: msg.sender === "client" ? "#1e40af" : "#065f46", marginBottom: 2 }}>{msg.sender === "client" ? "👤 العميل" : "🏗️ المقاول"}</div>
                      <div style={{ fontSize: 12, color: "#0f172a", lineHeight: 1.6 }}>{msg.text}</div>
                      <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>{msg.time}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ padding: "10px 16px", borderTop: "1px solid #e2e8f0", display: "flex", gap: 8 }}>
              <input style={{ ...s.input, flex: 1, marginBottom: 0, fontSize: 12 }} value={directMsgInput} onChange={e => setDirectMsgInput(e.target.value)} placeholder="اكتب رسالتك..." onKeyDown={e => { if (e.key === "Enter" && directMsgInput.trim()) { setDirectChat(prev => [...prev, { sender: role, text: directMsgInput.trim(), time: new Date().toLocaleTimeString("ar-KW", { hour: "2-digit", minute: "2-digit" }) }]); setDirectMsgInput(""); }}} />
              <button style={{ padding: "8px 16px", background: "#1e3a5f", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => { if (directMsgInput.trim()) { setDirectChat(prev => [...prev, { sender: role, text: directMsgInput.trim(), time: new Date().toLocaleTimeString("ar-KW", { hour: "2-digit", minute: "2-digit" }) }]); setDirectMsgInput(""); }}}>إرسال</button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Contractor reviews, accepts, then prepares BOQ */}
      {directStep === 3 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {role === "client" ? (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{directContractorAccepted ? "بانتظار جدول الكميات (BOQ)" : "بانتظار قبول المقاول"}</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>{c?.name || "المقاول"} {directContractorAccepted ? "يُعد جدول الكميات" : "يراجع تفاصيل مشروعك"}</p>
            <div style={{ ...s.card, textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>{directContractorAccepted ? "📊" : "⏳"}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{directContractorAccepted ? "المقاول قبل وبدأ إعداد BOQ..." : "المقاول يراجع طلبك..."}</div>
              <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>{directContractorAccepted ? "بعد الانتهاء ستستلم الجدول لمراجعته" : "سيتم إشعارك عند قبول أو اعتذار المقاول"}</div>
            </div>
            {directContractorAccepted && <div style={{ padding: "12px 16px", background: "#eff6ff", borderRadius: 10, fontSize: 12, color: "#1e40af", textAlign: "center", marginBottom: 16 }}>💡 يمكنك البحث عن مهندس مستقل لاستشارته عند وصول الجدول</div>}
            <button style={s.primaryBtn} onClick={() => { if (!directContractorAccepted) { setDirectContractorAccepted(true); setDirectChat(prev => [...prev, { sender: "system", text: "✅ المقاول قبل الطلب — بدأ إعداد BOQ", time: "الآن" }]); showToast("المقاول قبل طلبك!"); } else { setDirectStep(4); setDirectChat(prev => [...prev, { sender: "system", text: "المقاول أرسل جدول الكميات — بانتظار مراجعة العميل", time: "الآن" }]); showToast("المقاول أرسل BOQ"); }}}>⚡ محاكاة: {directContractorAccepted ? "المقاول أرسل BOQ ←" : "المقاول قبل الطلب ←"}</button>
          </>) : (<>
            {!directContractorAccepted ? (<>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>طلب مشروع مباشر — مراجعة وقبول</h2>
              <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>راجع تفاصيل المشروع وقرّر قبول أو اعتذار</p>
              <div style={{ ...s.card, border: "2px solid #fde68a" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div style={s.infoTitle}>📋 تفاصيل المشروع</div>
                  <div style={s.badge("#fffbeb", "#92400e")}>{directProjectScope === "structure" ? "🔨 بناء متقطع" : directProjectScope === "renovation" ? "🔧 ترميم" : "🎨 تشطيبات"}</div>
                </div>
                {[["👤 العميل", accounts.find(a => a.role === "client")?.name || "عميل"], ["📝 اسم المشروع", projectForm.name || "—"], ["📍 الموقع", projectForm.district || "—"], ["📐 المساحة", (projectForm.area || "—") + " م²"], ["🏗️ نوع العمل", directProjectScope === "structure" ? "بناء متقطع (هيكل أسود / مرحلة واحدة)" : directProjectScope === "renovation" ? "ترميم وتجديد" : "تشطيبات داخلية وخارجية"]].map(([k, v], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 4 ? "1px solid #f1f5f9" : "none", fontSize: 13 }}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
              </div>
              {projectForm.description && <div style={s.card}><div style={s.infoTitle}>📝 وصف المشروع من العميل</div><div style={{ fontSize: 13, color: "#475569", lineHeight: 1.8, background: "#f8fafc", padding: "14px 16px", borderRadius: 10 }}>{projectForm.description}</div></div>}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 12 }}>
                <button style={{ padding: 14, background: "#fef2f2", border: "1.5px solid #fecaca", borderRadius: 12, fontSize: 14, fontWeight: 600, color: "#dc2626", cursor: "pointer", fontFamily: "inherit" }} onClick={() => { setDirectChat(prev => [...prev, { sender: "system", text: "❌ المقاول اعتذر عن الطلب", time: "الآن" }]); showToast("تم الاعتذار"); setPage("dashboard"); }}>اعتذار ✕</button>
                <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#065f46,#10b981)", padding: 14, fontSize: 15 }} onClick={() => { setDirectContractorAccepted(true); setDirectChat(prev => [...prev, { sender: "system", text: "✅ المقاول قبل الطلب — يبدأ إعداد جدول الكميات", time: "الآن" }]); showToast("تم قبول الطلب! أعد BOQ الآن"); }}>✓ قبول الطلب وبدء إعداد BOQ</button>
              </div>
            </>) : (<>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{directChat.some(m => m.text?.includes("ملاحظات على جدول")) ? "تعديل جدول الكميات (BOQ)" : "إعداد جدول الكميات (BOQ)"}</h2>
              <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>{directChat.some(m => m.text?.includes("ملاحظات على جدول")) ? "العميل طلب تعديلات — راجع الملاحظات وعدّل الجدول" : "قبلت الطلب — أعد الجدول وأرسله للعميل للموافقة والاعتماد"}</p>
              {/* Client modification notes */}
              {(() => { const modMsg = [...directChat].reverse().find(m => m.sender === "client" && m.text?.includes("ملاحظات على جدول")); return modMsg ? (
                <div style={{ padding: "14px 18px", background: "#fef2f2", borderRadius: 12, border: "2px solid #fecaca", marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div style={{ fontSize: 16 }}>⚠️</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#dc2626" }}>ملاحظات العميل — يجب مراعاتها في التعديل</div>
                  </div>
                  <div style={{ fontSize: 12, color: "#dc2626", lineHeight: 1.8, background: "#fff", padding: "12px 14px", borderRadius: 8, border: "1px solid #fecaca", whiteSpace: "pre-wrap" }}>{modMsg.text.replace("📝 ملاحظات على جدول الكميات:\n", "")}</div>
                </div>
              ) : null; })()}
              <div style={{ background: "#f0fdf4", borderRadius: 12, padding: "12px 16px", border: "1px solid #bbf7d0", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 16 }}>✅</div>
                <div><div style={{ fontSize: 13, fontWeight: 600, color: "#065f46" }}>تم قبول الطلب</div><div style={{ fontSize: 11, color: "#475569" }}>{projectForm.name} — {accounts.find(a => a.role === "client")?.name} — {projectForm.district}</div></div>
              </div>
              {/* BOQ Creation Form */}
              <div style={s.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div style={s.infoTitle}>📊 جدول الكميات</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{contractorBOQ.filter(r => r.desc).length} بند مكتمل</div>
                </div>
                <div style={{ padding: "10px 14px", background: "#eff6ff", borderRadius: 8, fontSize: 12, color: "#1e40af", marginBottom: 16, lineHeight: 1.6 }}>أدخل بنود العمل مع الوحدات والكميات. العميل سيراجع هذا الجدول وقد يستشير مهندس مستقل قبل الاعتماد.</div>
                {/* Table Header */}
                <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 90px 80px 32px", gap: 6, padding: "8px 0", borderBottom: "2px solid #e2e8f0", marginBottom: 4 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textAlign: "center" }}>#</div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b" }}>وصف البند</div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textAlign: "center" }}>الوحدة</div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textAlign: "center" }}>الكمية</div>
                  <div></div>
                </div>
                {/* Rows */}
                {contractorBOQ.map((row, i) => (
                  <div key={row.id} style={{ display: "grid", gridTemplateColumns: "28px 1fr 90px 80px 32px", gap: 6, padding: "6px 0", borderBottom: "1px solid #f1f5f9", alignItems: "center" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textAlign: "center" }}>{i + 1}</div>
                    <input style={{ padding: "8px 10px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 12, fontFamily: "inherit", outline: "none", transition: "border .15s" }} value={row.desc} onChange={e => updateBOQRow(row.id, "desc", e.target.value)} placeholder="مثال: هدم وتكسير بلاط" onFocus={e => e.target.style.borderColor = "#3b82f6"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                    <select style={{ padding: "8px 6px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 11, fontFamily: "inherit", cursor: "pointer", background: "#fff" }} value={row.unit} onChange={e => updateBOQRow(row.id, "unit", e.target.value)}>
                      {["م²", "م³", "م.ط", "نقطة", "عدد", "طقم", "كجم", "لتر", "مقطوعية"].map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                    <input style={{ padding: "8px 10px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 12, textAlign: "center", fontFamily: "inherit", outline: "none" }} type="number" value={row.qty} onChange={e => updateBOQRow(row.id, "qty", e.target.value)} placeholder="—" onFocus={e => e.target.style.borderColor = "#3b82f6"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: "none", background: contractorBOQ.length > 1 ? "#fef2f2" : "#f8fafc", color: contractorBOQ.length > 1 ? "#dc2626" : "#cbd5e1", cursor: contractorBOQ.length > 1 ? "pointer" : "default", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }} disabled={contractorBOQ.length <= 1} onClick={() => removeBOQRow(row.id)}>✕</button>
                  </div>
                ))}
                {/* Add Row */}
                <button onClick={addBOQRow} style={{ marginTop: 10, padding: "10px 16px", border: "2px dashed #cbd5e1", borderRadius: 10, background: "transparent", color: "#64748b", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", width: "100%", transition: "all .15s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.color = "#3b82f6"; e.currentTarget.style.background = "#f0f7ff"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.color = "#64748b"; e.currentTarget.style.background = "transparent"; }}>
                  + إضافة بند جديد
                </button>
                {/* Summary */}
                <div style={{ marginTop: 16, padding: "12px 16px", background: "#f8fafc", borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "#64748b" }}>إجمالي البنود</span>
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{contractorBOQ.filter(r => r.desc).length} بند</span>
                </div>
              </div>
              {/* Preview */}
              {contractorBOQ.some(r => r.desc) && (
                <div style={s.card}>
                  <div style={s.infoTitle}>👁️ معاينة الجدول (كما سيظهر للعميل)</div>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                    <thead><tr style={{ background: "#f8fafc" }}>{["#", "البند", "الوحدة", "الكمية"].map((h, i) => <th key={i} style={{ padding: "8px 10px", textAlign: i > 1 ? "center" : "right", fontWeight: 600, color: "#64748b", borderBottom: "1px solid #e2e8f0" }}>{h}</th>)}</tr></thead>
                    <tbody>{contractorBOQ.filter(r => r.desc).map((row, i) => (
                      <tr key={row.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "8px 10px", color: "#94a3b8", fontWeight: 600 }}>{i + 1}</td>
                        <td style={{ padding: "8px 10px", fontWeight: 500, color: "#0f172a" }}>{row.desc}</td>
                        <td style={{ padding: "8px 10px", textAlign: "center", color: "#64748b" }}>{row.unit}</td>
                        <td style={{ padding: "8px 10px", textAlign: "center", fontWeight: 600, color: "#0f172a" }}>{row.qty || "—"}</td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
              <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#92400e,#f59e0b)", opacity: contractorBOQ.some(r => r.desc && r.qty) ? 1 : .4 }}
                disabled={!contractorBOQ.some(r => r.desc && r.qty)}
                onClick={() => { setDirectStep(4); setDirectChat(prev => [...prev, { sender: "system", text: `المقاول أرسل جدول الكميات (${contractorBOQ.filter(r => r.desc).length} بند) — بانتظار مراجعة العميل`, time: "الآن" }]); showToast("تم إرسال BOQ للعميل"); }}>
                إرسال جدول الكميات للعميل ({contractorBOQ.filter(r => r.desc).length} بند) ←
              </button>
            </>)}
          </>)}
        </div>
      )}

      {/* Step 4: Client reviews BOQ / Contractor waits */}
      {directStep === 4 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {role === "client" ? (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>مراجعة جدول الكميات (BOQ)</h2>
            <div style={{ padding: "12px 16px", background: "#fef2f2", borderRadius: 10, border: "1px solid #fecaca", fontSize: 12, color: "#dc2626", marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 8 }}>
              <span style={{ fontSize: 16 }}>⚠️</span>
              <div><b>تنبيه مهم:</b> جدول الكميات أعدّه المقاول — وهو نفس الطرف الذي سيسعّره. ننصحك بشدة باستشارة مهندس مستقل لمراجعة الكميات قبل الموافقة.</div>
            </div>
            <div style={s.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={s.infoTitle}>📊 جدول الكميات من {c?.name}</div>
                <div style={s.badge("#eff6ff", "#1e40af")}>{(contractorBOQ.some(r => r.desc) ? contractorBOQ.filter(r => r.desc) : BOQ_ITEMS).length} بند</div>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead><tr style={{ background: "#f8fafc" }}>{["#", "البند", "الوحدة", "الكمية"].map((h, i) => <th key={i} style={{ padding: "8px 10px", textAlign: i > 1 ? "center" : "right", fontWeight: 600, color: "#64748b", borderBottom: "1px solid #e2e8f0" }}>{h}</th>)}</tr></thead>
                <tbody>{(contractorBOQ.some(r => r.desc) ? contractorBOQ.filter(r => r.desc) : BOQ_ITEMS).map((item, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}><td style={{ padding: "8px 10px", color: "#94a3b8", fontWeight: 600 }}>{i + 1}</td><td style={{ padding: "8px 10px", fontWeight: 500 }}>{item.desc}</td><td style={{ padding: "8px 10px", textAlign: "center", color: "#64748b" }}>{item.unit}</td><td style={{ padding: "8px 10px", textAlign: "center", fontWeight: 600 }}>{item.qty || "—"}</td></tr>
                ))}</tbody>
              </table>
            </div>
            {/* Modification Form */}
            {showModForm && (
              <div style={{ ...s.card, border: "2px solid #fecaca", background: "#fef2f2" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#dc2626", marginBottom: 8 }}>📝 ملاحظات التعديل — ستُرسل للمقاول</div>
                <textarea style={{ ...s.input, minHeight: 80, resize: "vertical", fontFamily: "inherit", marginBottom: 10, borderColor: "#fecaca" }} value={boqModNotes} onChange={e => setBoqModNotes(e.target.value)} placeholder={"مثال:\n- البند ٣ (بلوك وجدران): الكمية قليلة — يجب زيادتها لـ ٥٠٠ م²\n- يجب إضافة بند أعمال عزل\n- بند الأدوات الصحية: يجب تفصيل الأنواع"} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ flex: 1, padding: 10, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12, color: "#64748b", cursor: "pointer", fontFamily: "inherit" }} onClick={() => setShowModForm(false)}>إلغاء</button>
                  <button style={{ flex: 2, padding: 10, background: "#dc2626", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", opacity: boqModNotes ? 1 : .4 }} disabled={!boqModNotes}
                    onClick={() => { setDirectChat(prev => [...prev, { sender: "client", text: `📝 ملاحظات على جدول الكميات:\n${boqModNotes}`, time: new Date().toLocaleTimeString("ar-KW", { hour: "2-digit", minute: "2-digit" }) }, { sender: "system", text: "⚠️ العميل طلب تعديل BOQ — الجدول أُعيد للمقاول مع الملاحظات", time: "الآن" }]); setDirectStep(3); setShowModForm(false); setBoqModNotes(""); showToast("تم إرجاع الجدول للمقاول مع ملاحظاتك"); }}>إرسال الملاحظات وإرجاع الجدول للمقاول ←</button>
                </div>
              </div>
            )}
            {!showModForm && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                <button style={{ padding: 14, background: "#fff", border: "1.5px solid #fecaca", borderRadius: 12, fontSize: 13, fontWeight: 600, color: "#dc2626", cursor: "pointer", fontFamily: "inherit" }} onClick={() => setShowModForm(true)}>✏️ طلب تعديل</button>
                <button style={{ padding: 14, background: "#fff", border: "1.5px solid #bfdbfe", borderRadius: 12, fontSize: 13, fontWeight: 600, color: "#1e40af", cursor: "pointer", fontFamily: "inherit" }} onClick={() => showToast("استشارة مهندس مستقل")}>🔍 استشارة مهندس</button>
                <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#065f46,#10b981)" }} onClick={() => { setDirectBOQApproved(true); setDirectStep(5); setDirectChat(prev => [...prev, { sender: "system", text: "✅ العميل اعتمد جدول الكميات — بانتظار التسعير من المقاول", time: "الآن" }]); showToast("تم اعتماد BOQ"); }}>✓ اعتماد الجدول</button>
              </div>
            )}
          </>) : (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>بانتظار اعتماد العميل</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>العميل يراجع جدول الكميات الذي أرسلته</p>
            <div style={{ ...s.card, textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>العميل يراجع جدول الكميات...</div>
              <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>قد يطلب تعديلات أو يستشير مهندس مستقل. سيتم إشعارك عند الاعتماد.</div>
            </div>
            <div style={{ padding: "12px 16px", background: "#eff6ff", borderRadius: 10, fontSize: 12, color: "#1e40af", textAlign: "center" }}>💡 يمكنك استخدام المحادثة أعلاه للتواصل مع العميل وتوضيح أي استفسارات</div>
            <button style={{ ...s.primaryBtn, marginTop: 16 }} onClick={() => { setDirectBOQApproved(true); setDirectStep(5); setDirectChat(prev => [...prev, { sender: "system", text: "✅ العميل اعتمد جدول الكميات — بانتظار التسعير", time: "الآن" }]); showToast("العميل اعتمد BOQ — سعّر الآن"); }}>⚡ محاكاة: العميل اعتمد ←</button>
          </>)}
        </div>
      )}

      {/* Step 5: Contractor prices / Client waits */}
      {directStep === 5 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {role === "client" ? (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>بانتظار التسعير</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>{c?.name} يسعّر جدول الكميات المعتمد</p>
            <div style={{ ...s.card, textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>💰</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>المقاول يسعّر البنود...</div>
              <div style={{ fontSize: 13, color: "#64748b" }}>ستستلم التسعير لمراجعته والتفاوض عليه</div>
            </div>
            <button style={s.primaryBtn} onClick={() => { setDirectStep(6); setDirectChat(prev => [...prev, { sender: "system", text: "المقاول أرسل التسعير — بانتظار مراجعة العميل", time: "الآن" }]); showToast("المقاول أرسل التسعير"); }}>⚡ محاكاة: المقاول أرسل التسعير ←</button>
          </>) : (() => {
            const boqRows = contractorBOQ.some(r => r.desc) ? contractorBOQ.filter(r => r.desc) : BOQ_ITEMS.map((item, i) => ({ id: i + 1, desc: item.desc, unit: item.unit, qty: item.qty }));
            const pricingTotal = boqRows.reduce((sum, row) => sum + ((contractorPrices[row.id] || 0) * (parseFloat(row.qty) || 0)), 0);
            const pricedCount = boqRows.filter(row => contractorPrices[row.id] > 0).length;
            return (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>تسعير جدول الكميات المعتمد</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>العميل اعتمد الجدول — أدخل سعر الوحدة لكل بند</p>
            <div style={{ background: "#f0fdf4", borderRadius: 12, padding: "12px 16px", border: "1px solid #bbf7d0", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 16 }}>✅</div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: "#065f46" }}>جدول الكميات معتمد من العميل</div><div style={{ fontSize: 11, color: "#475569" }}>{boqRows.length} بند — أدخل التسعير لكل بند</div></div>
            </div>
            <div style={s.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={s.infoTitle}>💰 تسعير البنود</div>
                <div style={s.badge(pricedCount === boqRows.length ? "#ecfdf5" : "#fffbeb", pricedCount === boqRows.length ? "#065f46" : "#92400e")}>{pricedCount}/{boqRows.length} مسعّر</div>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead><tr style={{ background: "#f8fafc" }}>{["#", "البند", "الوحدة", "الكمية", "سعر الوحدة", "الإجمالي"].map((h, i) => <th key={i} style={{ padding: "8px 8px", textAlign: i > 2 ? "center" : "right", fontWeight: 600, color: "#64748b", borderBottom: "2px solid #e2e8f0", fontSize: 10 }}>{h}</th>)}</tr></thead>
                <tbody>{boqRows.map((row, i) => {
                  const up = contractorPrices[row.id] || 0; const total = up * (parseFloat(row.qty) || 0);
                  return (
                  <tr key={row.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "8px 8px", color: "#94a3b8", fontWeight: 600 }}>{i + 1}</td>
                    <td style={{ padding: "8px 8px", fontWeight: 500, color: "#0f172a", background: "#f8fafc" }}>{row.desc}</td>
                    <td style={{ padding: "8px 8px", textAlign: "center", color: "#64748b", background: "#f8fafc" }}>{row.unit}</td>
                    <td style={{ padding: "8px 8px", textAlign: "center", fontWeight: 600, background: "#f8fafc" }}>{row.qty}</td>
                    <td style={{ padding: "6px 4px", textAlign: "center" }}><input value={contractorPrices[row.id] || ""} onChange={e => setContractorPrices(p => ({ ...p, [row.id]: parseFloat(e.target.value) || 0 }))} style={{ padding: "6px 8px", border: "1.5px solid #e2e8f0", borderRadius: 6, fontSize: 12, width: 70, textAlign: "center", fontFamily: "inherit" }} type="number" placeholder="—" onFocus={e => e.target.style.borderColor = "#f59e0b"} onBlur={e => e.target.style.borderColor = "#e2e8f0"} /></td>
                    <td style={{ padding: "8px 8px", textAlign: "center", fontWeight: 700, color: total > 0 ? "#0f172a" : "#cbd5e1" }}>{total > 0 ? total.toLocaleString() + " د.ك" : "—"}</td>
                  </tr>);
                })}</tbody>
                <tfoot><tr style={{ background: "#f0f4ff", borderTop: "2px solid #3b82f6" }}><td colSpan={5} style={{ padding: "12px 8px", fontWeight: 800, fontSize: 13 }}>الإجمالي</td><td style={{ padding: "12px 8px", textAlign: "center", fontWeight: 900, fontSize: 16, color: pricingTotal > 0 ? "#1e40af" : "#cbd5e1" }}>{pricingTotal > 0 ? pricingTotal.toLocaleString() + " د.ك" : "—"}</td></tr></tfoot>
              </table>
            </div>
            <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#92400e,#f59e0b)", opacity: pricedCount > 0 ? 1 : .4 }}
              disabled={pricedCount === 0}
              onClick={() => { setDirectStep(6); setDirectChat(prev => [...prev, { sender: "system", text: `المقاول أرسل التسعير (${pricingTotal.toLocaleString()} د.ك) — بانتظار مراجعة العميل`, time: "الآن" }]); showToast("تم إرسال التسعير للعميل"); }}>
              إرسال التسعير للعميل ({pricingTotal > 0 ? pricingTotal.toLocaleString() + " د.ك" : "—"}) ←
            </button>
          </>);
          })()}
        </div>
      )}

      {/* Step 6: Client reviews price / Contractor waits */}
      {directStep === 6 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {role === "client" ? (() => {
            const boqRows = contractorBOQ.some(r => r.desc) ? contractorBOQ.filter(r => r.desc) : BOQ_ITEMS.map((item, i) => ({ id: i + 1, desc: item.desc, unit: item.unit, qty: item.qty }));
            const clientTotal = boqRows.reduce((sum, row) => sum + ((contractorPrices[row.id] || 0) * (parseFloat(row.qty) || 0)), 0);
            return (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>مراجعة التسعير</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>التسعير من {c?.name} — راجعه بعناية</p>
            <div style={s.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={s.infoTitle}>💰 تسعير جدول الكميات المعتمد</div>
                <div style={s.badge("#eff6ff", "#1e40af")}>{boqRows.length} بند</div>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead><tr style={{ background: "#f8fafc" }}>{["#", "البند", "الوحدة", "الكمية", "سعر الوحدة", "الإجمالي"].map((h, i) => <th key={i} style={{ padding: "6px 8px", textAlign: i > 2 ? "center" : "right", fontWeight: 600, color: "#64748b", borderBottom: "2px solid #e2e8f0", fontSize: 10 }}>{h}</th>)}</tr></thead>
                <tbody>{boqRows.map((row, i) => { const up = contractorPrices[row.id] || 0; const total = up * (parseFloat(row.qty) || 0); return (
                  <tr key={row.id} style={{ borderBottom: "1px solid #f1f5f9" }}><td style={{ padding: "6px 8px", color: "#94a3b8", fontWeight: 600 }}>{i + 1}</td><td style={{ padding: "6px 8px", fontWeight: 500 }}>{row.desc}</td><td style={{ padding: "6px 8px", textAlign: "center", color: "#64748b" }}>{row.unit}</td><td style={{ padding: "6px 8px", textAlign: "center" }}>{row.qty}</td><td style={{ padding: "6px 8px", textAlign: "center", fontWeight: 600, color: "#92400e" }}>{up > 0 ? up + " د.ك" : "—"}</td><td style={{ padding: "6px 8px", textAlign: "center", fontWeight: 700 }}>{total > 0 ? total.toLocaleString() + " د.ك" : "—"}</td></tr>);
                })}</tbody>
                <tfoot><tr style={{ background: "#f0f4ff", borderTop: "2px solid #3b82f6" }}><td colSpan={5} style={{ padding: "10px 8px", fontWeight: 800, fontSize: 12 }}>الإجمالي</td><td style={{ padding: "10px 8px", textAlign: "center", fontWeight: 900, fontSize: 16, color: "#1e40af" }}>{clientTotal > 0 ? clientTotal.toLocaleString() + " د.ك" : "—"}</td></tr></tfoot>
              </table>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
              <button style={{ padding: 12, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, fontSize: 11, fontWeight: 600, color: "#dc2626", cursor: "pointer", fontFamily: "inherit" }} onClick={() => { setProjectCancelled(true); setDirectChat(prev => [...prev, { sender: "system", text: "🚫 العميل أغلق المشروع", time: "الآن" }]); showToast("تم إغلاق المشروع"); setPage("dashboard"); }}>إغلاق</button>
              <button style={{ padding: 12, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 11, fontWeight: 600, color: "#64748b", cursor: "pointer", fontFamily: "inherit" }} onClick={() => { setPage("directContractors"); showToast("يمكنك اختيار مقاول آخر"); }}>مقاول آخر</button>
              <button style={{ padding: 12, background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, fontSize: 11, fontWeight: 600, color: "#92400e", cursor: "pointer", fontFamily: "inherit" }} onClick={() => { setDirectChat(prev => [...prev, { sender: "system", text: "💬 العميل يطلب التفاوض على السعر", time: "الآن" }]); showToast("تم إرسال طلب تفاوض"); }}>تفاوض</button>
              <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#065f46,#10b981)", fontSize: 12 }} onClick={() => { setDirectPriceApproved(true); setDirectStep(7); setDirectChat(prev => [...prev, { sender: "system", text: `✅ العميل وافق على السعر (${clientTotal.toLocaleString()} د.ك) — بانتظار توقيع العقد`, time: "الآن" }]); showToast("تم اعتماد السعر"); }}>✓ موافقة</button>
            </div>
          </>);
          })() : (<>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>بانتظار قرار العميل</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 20 }}>العميل يراجع التسعير الذي أرسلته</p>
            <div style={{ ...s.card, textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>💰</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>العميل يراجع السعر...</div>
              <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>قد يوافق، يتفاوض، أو يختار مقاول آخر. سيتم إشعارك بالقرار.</div>
            </div>
            <div style={{ padding: "12px 16px", background: "#eff6ff", borderRadius: 10, fontSize: 12, color: "#1e40af", textAlign: "center" }}>💡 تابع المحادثة أعلاه — العميل قد يرسل ملاحظات أو يطلب تفاوض</div>
            <button style={{ ...s.primaryBtn, marginTop: 16 }} onClick={() => { setDirectPriceApproved(true); setDirectStep(7); setDirectChat(prev => [...prev, { sender: "system", text: "✅ العميل وافق على السعر — بانتظار توقيع العقد", time: "الآن" }]); showToast("العميل وافق على السعر!"); }}>⚡ محاكاة: العميل وافق ←</button>
          </>)}
        </div>
      )}

      {/* Step 7: Contract */}
      {directStep === 7 && (
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>توقيع العقد</h2>
          <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>بينك وبين {c?.name} — يُوقّع خارج المنصة ثم يُرفع</p>
          <div style={{ padding: "14px 18px", background: "#fffbeb", borderRadius: 12, border: "1px solid #fde68a", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 10 }}>
            <div style={{ fontSize: 18 }}>⚠️</div>
            <div><div style={{ fontSize: 13, fontWeight: 700, color: "#92400e", marginBottom: 2 }}>توقيع ورقي خارج المنصة</div><div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.7 }}>العقد يُوقّع بينك وبين المقاول (بدون مكتب هندسي). ننصح بتوثيقه رسمياً. بعد التوقيع، يرفع كل طرف نسخته.</div></div>
          </div>
          <div style={s.card}>
            <div style={s.infoTitle}>📋 ملخص العقد</div>
            {[["العميل", userName], ["المقاول", c?.name || "—"], ["المشروع", projectForm.name || "—"], ["الموقع", projectForm.district || "—"], ["القيمة", "42,500 د.ك"], ["بدون إشراف هندسي", "✅ العميل مسؤول"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: k.includes("بدون") ? "#dc2626" : "#0f172a" }}>{v}</span></div>)}
          </div>
          <div style={s.card}>
            <div style={s.infoTitle}>📤 رفع العقد الموقّع</div>
            {[{ key: "client", label: "نسختك (العميل)", sub: userName }, { key: "contractor", label: "نسخة المقاول", sub: c?.name }].map((p, i) => (
              <div key={i} style={{ padding: 14, borderRadius: 12, border: `1.5px solid ${directContractUploaded[p.key] ? "#bbf7d0" : "#e2e8f0"}`, background: directContractUploaded[p.key] ? "#f0fdf4" : "#fff", marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: directContractUploaded[p.key] ? 0 : 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 28, height: 28, borderRadius: "50%", background: directContractUploaded[p.key] ? "#10b981" : "#f1f5f9", color: directContractUploaded[p.key] ? "#fff" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{directContractUploaded[p.key] ? "✓" : i + 1}</div><div><div style={{ fontSize: 13, fontWeight: 600 }}>{p.label}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>{p.sub}</div></div></div>
                  <div style={s.badge(directContractUploaded[p.key] ? "#ecfdf5" : "#fffbeb", directContractUploaded[p.key] ? "#065f46" : "#92400e")}>{directContractUploaded[p.key] ? "✓ تم" : "بانتظار"}</div>
                </div>
                {!directContractUploaded[p.key] && <div onClick={() => { setDirectContractUploaded(prev => ({ ...prev, [p.key]: true })); showToast("تم رفع " + p.label); }} style={{ border: "2px dashed #cbd5e1", borderRadius: 8, padding: 16, textAlign: "center", cursor: "pointer" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "#10b981"; e.currentTarget.style.background = "#f0fdf4"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}><div style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>📎 رفع النسخة الموقّعة</div></div>}
              </div>
            ))}
          </div>
          <button style={{ ...s.primaryBtn, padding: 16, opacity: directContractUploaded.client && directContractUploaded.contractor ? 1 : .4 }}
            disabled={!directContractUploaded.client || !directContractUploaded.contractor}
            onClick={() => { setDirectStep(8); showToast("تم رفع العقدين — المنصة تتحقق..."); }}>إرسال للتحقق ←</button>
        </div>
      )}

      {/* Step 8: Platform verifies */}
      {directStep === 8 && (
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div style={{ ...s.card, padding: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>المنصة تتحقق من العقود</h2>
            <p style={{ fontSize: 13, color: "#64748b", marginBottom: 24 }}>نتأكد من رفع النسختين وتطابقهما</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 24 }}>
              {[{ label: "نسخة العميل", ok: true }, { label: "نسخة المقاول", ok: true }].map((v, i) => (
                <div key={i} style={{ padding: "12px 20px", background: "#f0fdf4", borderRadius: 10, border: "1px solid #bbf7d0" }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 2 }}>{v.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#065f46" }}>✅ تم التحقق</div>
                </div>
              ))}
            </div>
          </div>
          <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, background: "linear-gradient(135deg,#065f46,#10b981)" }}
            onClick={() => { setDirectStep(9); showToast("تم تفعيل العقد! المقاول يمكنه بدء التنفيذ 🎉"); }}>✅ إصدار أمر التنفيذ ←</button>
        </div>
      )}

      {/* Step 9: Full Execution Tracking */}
      {directStep === 9 && (() => {
        const boqRows = contractorBOQ.some(r => r.desc) ? contractorBOQ.filter(r => r.desc) : BOQ_ITEMS.map((item, i) => ({ id: i + 1, desc: item.desc, unit: item.unit, qty: item.qty }));
        const totalPrice = boqRows.reduce((sum, row) => sum + ((contractorPrices[row.id] || 0) * (parseFloat(row.qty) || 0)), 0) || 42500;
        const completedPct = execMilestones.filter(m => m.status === "مدفوعة" || m.status === "معتمد").reduce((s, m) => s + m.pct, 0);
        const currentMilestone = execMilestones.find(m => m.status === "جاري" || m.status === "بانتظار الاعتماد");
        return (
        <div style={{ maxWidth: 650, margin: "0 auto" }}>
          {/* Header */}
          <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#1e3a5f,#0f172a)", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🏗️</div>
              <div><div style={{ fontSize: 20, fontWeight: 700 }}>{projectForm.name || "مشروع"} — قيد التنفيذ</div><div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", marginTop: 4 }}>{c?.name} — {projectForm.district}</div></div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,.7)", marginBottom: 6 }}><span>نسبة الإنجاز</span><span>{completedPct}%</span></div>
            <div style={{ height: 8, background: "rgba(255,255,255,.2)", borderRadius: 4 }}><div style={{ width: `${completedPct}%`, height: "100%", background: completedPct === 100 ? "#10b981" : "#f59e0b", borderRadius: 4, transition: "width .5s" }} /></div>
            <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}><span style={s.chip}>💰 {totalPrice.toLocaleString()} د.ك</span><span style={s.chip}>⚙️ {completedPct}% مكتمل</span><span style={s.chip}>❌ بدون إشراف</span></div>
          </div>
          {/* Reminder */}
          {role === "client" && <div style={{ padding: "10px 14px", background: "#fef2f2", borderRadius: 10, border: "1px solid #fecaca", fontSize: 11, color: "#dc2626", marginBottom: 16, textAlign: "center" }}>🔴 تذكّر: أنت المسؤول عن متابعة الجودة — تابع الأعمال ميدانياً بانتظام</div>}

          {/* Milestones + Payments */}
          <div style={s.card}>
            <div style={s.infoTitle}>📋 مراحل التنفيذ والدفعات</div>
            {execMilestones.map((m, i) => {
              const amount = Math.round(totalPrice * m.pct / 100);
              const isActive = m.status === "جاري" || m.status === "بانتظار الاعتماد";
              return (
              <div key={m.id} style={{ padding: "14px 0", borderBottom: i < execMilestones.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: m.status === "مدفوعة" || m.status === "معتمد" ? "#ecfdf5" : isActive ? "#eff6ff" : "#f8fafc", color: m.status === "مدفوعة" || m.status === "معتمد" ? "#065f46" : isActive ? "#1e40af" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{m.status === "مدفوعة" || m.status === "معتمد" ? "✓" : i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: m.status === "لم تبدأ" ? "#94a3b8" : "#0f172a" }}>{m.name}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{amount.toLocaleString()} د.ك</span>
                        <span style={{ fontSize: 10, color: "#94a3b8" }}>({m.pct}%)</span>
                        <div style={s.statusBadge(m.status === "مدفوعة" ? "مكتمل" : m.status === "معتمد" ? "مكتمل" : m.status === "بانتظار الاعتماد" ? "مستحقة" : isActive ? "جاري" : "لم تبدأ")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: m.status === "مدفوعة" || m.status === "معتمد" ? "#10b981" : m.status === "بانتظار الاعتماد" ? "#f59e0b" : isActive ? "#3b82f6" : "#cbd5e1" }} />{m.status}</div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Report */}
                {m.report && (
                  <div style={{ marginRight: 44, padding: "10px 14px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e8ecf1", marginBottom: 8 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 4 }}>📋 تقرير المقاول:</div>
                    <div style={{ fontSize: 12, color: "#0f172a", lineHeight: 1.6 }}>{m.report}</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 6 }}>{["صورة_١.jpg", "صورة_٢.jpg"].map((img, j) => <div key={j} style={{ padding: "4px 10px", background: "#e8ecf1", borderRadius: 6, fontSize: 10, color: "#64748b" }}>🖼️ {img}</div>)}</div>
                  </div>
                )}
                {/* Contractor: Submit Report */}
                {role === "contractor" && m.status === "جاري" && (
                  <div style={{ marginRight: 44 }}>
                    <div style={{ padding: 14, background: "#fffbeb", borderRadius: 10, border: "1px solid #fde68a" }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#92400e", marginBottom: 8 }}>📋 رفع تقرير تقدم لهذه المرحلة</div>
                      <textarea style={{ ...s.input, minHeight: 60, fontSize: 12, resize: "vertical", fontFamily: "inherit", marginBottom: 8 }} value={execReportText} onChange={e => setExecReportText(e.target.value)} placeholder="صف ما تم إنجازه في هذه المرحلة..." />
                      <div style={{ display: "flex", gap: 8 }}>
                        <div onClick={() => showToast("تم رفع الصور (محاكاة)")} style={{ flex: 1, padding: "10px 12px", border: "1.5px dashed #cbd5e1", borderRadius: 8, textAlign: "center", cursor: "pointer", fontSize: 11, color: "#64748b" }}>📷 رفع صور</div>
                        <button style={{ padding: "10px 20px", background: "#f59e0b", color: "#0f172a", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", opacity: execReportText ? 1 : .4 }} disabled={!execReportText}
                          onClick={() => { setExecMilestones(prev => prev.map(mm => mm.id === m.id ? { ...mm, status: "بانتظار الاعتماد", report: execReportText } : mm)); setExecReportText(""); setDirectChat(prev => [...prev, { sender: "system", text: `📋 المقاول رفع تقرير مرحلة "${m.name}" — بانتظار اعتماد العميل`, time: "الآن" }]); showToast("تم رفع التقرير وطلب الاعتماد"); }}>إرسال وطلب اعتماد</button>
                      </div>
                    </div>
                  </div>
                )}
                {/* Contractor: Waiting for client approval */}
                {role === "contractor" && m.status === "بانتظار الاعتماد" && (
                  <div style={{ marginRight: 44, padding: "12px 16px", background: "#eff6ff", borderRadius: 10, border: "1px solid #bfdbfe", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 16 }}>⏳</div>
                    <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 600, color: "#1e40af" }}>بانتظار اعتماد العميل لهذه المرحلة</div><div style={{ fontSize: 11, color: "#64748b" }}>بعد الاعتماد ستُفعّل الدفعة ({amount.toLocaleString()} د.ك)</div></div>
                    <button style={{ padding: "6px 14px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, fontSize: 10, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
                      onClick={() => { const nextIdx = execMilestones.findIndex(mm => mm.id === m.id) + 1; setExecMilestones(prev => prev.map((mm, idx) => mm.id === m.id ? { ...mm, status: "مدفوعة" } : idx === nextIdx && mm.status === "لم تبدأ" ? { ...mm, status: "جاري" } : mm)); setDirectChat(prev => [...prev, { sender: "system", text: `✅ تم اعتماد "${m.name}" وتفعيل الدفعة (${amount.toLocaleString()} د.ك)`, time: "الآن" }]); if (nextIdx >= execMilestones.length) { setProjectDelivered(true); showToast("🎉 المشروع مكتمل!"); } else showToast("العميل اعتمد المرحلة!"); }}>⚡ محاكاة: العميل اعتمد</button>
                  </div>
                )}
                {/* Client: Simulate contractor report */}
                {role === "client" && m.status === "جاري" && (
                  <div style={{ marginRight: 44, padding: "10px 14px", background: "#f8fafc", borderRadius: 8, border: "1px dashed #e2e8f0", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 14 }}>⏳</div>
                    <div style={{ flex: 1, fontSize: 12, color: "#64748b" }}>المقاول ينفّذ هذه المرحلة — سيرفع تقرير تقدم عند الانتهاء</div>
                    <button style={{ padding: "6px 14px", background: "#64748b", color: "#fff", border: "none", borderRadius: 6, fontSize: 10, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
                      onClick={() => { setExecMilestones(prev => prev.map(mm => mm.id === m.id ? { ...mm, status: "بانتظار الاعتماد", report: `تم إنجاز مرحلة ${m.name} بالكامل. الأعمال مطابقة للمواصفات المتفق عليها. مرفق صور الأعمال المنجزة.` } : mm)); setDirectChat(prev => [...prev, { sender: "system", text: `📋 المقاول رفع تقرير مرحلة "${m.name}" — بانتظار اعتمادك`, time: "الآن" }]); showToast("المقاول رفع تقرير — راجعه واعتمده"); }}>⚡ محاكاة: المقاول أنجز</button>
                  </div>
                )}
                {/* Client: Approve Milestone */}
                {role === "client" && m.status === "بانتظار الاعتماد" && (
                  <div style={{ marginRight: 44, display: "flex", gap: 8 }}>
                    <button style={{ flex: 1, padding: 10, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, fontSize: 12, fontWeight: 600, color: "#dc2626", cursor: "pointer", fontFamily: "inherit" }}
                      onClick={() => { setExecMilestones(prev => prev.map(mm => mm.id === m.id ? { ...mm, status: "جاري", report: mm.report + " [مرفوض — أعد العمل]" } : mm)); setDirectChat(prev => [...prev, { sender: "system", text: `❌ العميل رفض مرحلة "${m.name}" — يجب إعادة العمل`, time: "الآن" }]); showToast("تم رفض المرحلة"); }}>✕ رفض وإعادة</button>
                    <button style={{ flex: 2, padding: 10, background: "linear-gradient(135deg,#065f46,#10b981)", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
                      onClick={() => {
                        const nextIdx = execMilestones.findIndex(mm => mm.id === m.id) + 1;
                        setExecMilestones(prev => prev.map((mm, idx) => mm.id === m.id ? { ...mm, status: "مدفوعة" } : idx === nextIdx && mm.status === "لم تبدأ" ? { ...mm, status: "جاري" } : mm));
                        setDirectChat(prev => [...prev, { sender: "system", text: `✅ تم اعتماد "${m.name}" وتفعيل الدفعة (${amount.toLocaleString()} د.ك)`, time: "الآن" }]);
                        if (nextIdx >= execMilestones.length) { setProjectDelivered(true); showToast("🎉 تم اعتماد آخر مرحلة — المشروع مكتمل!"); }
                        else showToast(`تم اعتماد المرحلة وتفعيل الدفعة — ${amount.toLocaleString()} د.ك`);
                      }}>✓ اعتماد وتفعيل الدفعة ({amount.toLocaleString()} د.ك)</button>
                  </div>
                )}
              </div>);
            })}
          </div>

          {/* Payment Summary */}
          <div style={s.card}>
            <div style={s.infoTitle}>💰 ملخص الدفعات</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div style={{ textAlign: "center", padding: 14, background: "#f0fdf4", borderRadius: 10 }}><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>مدفوع</div><div style={{ fontSize: 16, fontWeight: 800, color: "#065f46" }}>{execMilestones.filter(m => m.status === "مدفوعة").reduce((s, m) => s + Math.round(totalPrice * m.pct / 100), 0).toLocaleString()} د.ك</div></div>
              <div style={{ textAlign: "center", padding: 14, background: "#fffbeb", borderRadius: 10 }}><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>مستحق</div><div style={{ fontSize: 16, fontWeight: 800, color: "#92400e" }}>{execMilestones.filter(m => m.status === "بانتظار الاعتماد").reduce((s, m) => s + Math.round(totalPrice * m.pct / 100), 0).toLocaleString()} د.ك</div></div>
              <div style={{ textAlign: "center", padding: 14, background: "#f8fafc", borderRadius: 10 }}><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>متبقي</div><div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>{execMilestones.filter(m => m.status === "لم تبدأ" || m.status === "جاري").reduce((s, m) => s + Math.round(totalPrice * m.pct / 100), 0).toLocaleString()} د.ك</div></div>
            </div>
          </div>

          {/* Project Delivered */}
          {projectDelivered && !projectRating && (
            <div style={{ ...s.card, background: "#f0fdf4", border: "2px solid #bbf7d0" }}>
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#065f46" }}>المشروع مكتمل!</div>
                <div style={{ fontSize: 13, color: "#475569", marginTop: 4 }}>تم إنجاز جميع المراحل ودفع جميع المستحقات</div>
              </div>
              {role === "client" && (<>
                <div style={s.infoTitle}>⭐ قيّم المقاول</div>
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <div key={star} onClick={() => setProjectRating(star)} style={{ fontSize: 28, cursor: "pointer", color: star <= projectRating ? "#f59e0b" : "#e2e8f0", transition: "color .15s" }}>★</div>
                  ))}
                </div>
                <textarea style={{ ...s.input, minHeight: 60, resize: "vertical", fontFamily: "inherit", marginBottom: 12 }} value={projectReview} onChange={e => setProjectReview(e.target.value)} placeholder="اكتب تقييمك للمقاول..." />
                <button style={{ ...s.primaryBtn, opacity: projectRating ? 1 : .4 }} disabled={!projectRating}
                  onClick={() => { showToast("شكراً لتقييمك! 🎉"); setDirectChat(prev => [...prev, { sender: "system", text: `⭐ العميل قيّم المقاول: ${projectRating}/5 نجوم`, time: "الآن" }]); }}>إرسال التقييم ⭐</button>
              </>)}
              {role === "contractor" && <div style={{ textAlign: "center", padding: 20, fontSize: 14, color: "#065f46", fontWeight: 600 }}>تهانينا! تم إكمال المشروع بنجاح. شكراً لعملك المتميز.</div>}
            </div>
          )}

          {/* Rating Submitted */}
          {projectRating > 0 && (
            <div style={{ ...s.card, textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>⭐</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>تم التقييم — {projectRating}/5 نجوم</div>
              {projectReview && <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>"{projectReview}"</div>}
              <button style={{ ...s.primaryBtn, marginTop: 16 }} onClick={() => { setPage("dashboard"); showToast("يمكنك إنشاء مشروع جديد من لوحة التحكم"); }}>العودة للوحة التحكم ←</button>
            </div>
          )}
        </div>);
      })()}
    </div>
  );};

  // ══════════════════════════════════════
  // CLIENT: Offices List
  // ══════════════════════════════════════
  const Offices = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("choosePath")}>→ العودة لاختيار المسار</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>اختيار المكتب الهندسي</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>اختر المكتب المناسب لمشروعك</p>
      {OFFICES.map(o => (
        <div key={o.id} style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s" }}
          onClick={() => { setSelectedOffice(o); setPage("officeDetail"); }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.08)"; e.currentTarget.style.borderColor = "#1e3a5f"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg,#1e3a5f,#0f172a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{o.logo}</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{o.name}</div><div style={{ fontSize: 12, color: "#64748b" }}>{o.specialization}</div><div style={{ color: "#f59e0b", fontSize: 14, marginTop: 4 }}>{stars(o.rating)}</div></div>
          <div style={{ textAlign: "left" }}><div style={s.badge("#f0f4ff", "#1e3a5f")}>{o.completedProjects} مشروع</div><div style={{ fontSize: 11, color: "#94a3b8", marginTop: 8, textAlign: "center" }}>خبرة {o.experience}</div></div>
        </div>
      ))}
    </div>
  );

  // ══════════════════════════════════════
  // CLIENT: Office Detail
  // ══════════════════════════════════════
  const OfficeDetail = () => { const o = selectedOffice; if (!o) return null;
    const typeColors = { "بناء": "#2563eb", "ترميم": "#f59e0b", "تجاري": "#8b5cf6" };
    return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("offices")}>→ العودة لقائمة المكاتب</div>

      {/* Header */}
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#1e3a5f,#0f172a)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{o.logo}</div>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>{o.name}</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>{o.specialization}</div></div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span style={s.chip}>📍 {o.location}</span><span style={s.chip}>📄 {o.license}</span><span style={s.chip}>⭐ {o.rating}</span><span style={s.chip}>🏗️ {o.completedProjects} مشروع</span><span style={s.chip}>📅 خبرة {o.experience}</span>
        </div>
      </div>

      {/* About */}
      <div style={s.card}><p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8 }}>{o.desc}</p></div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "متوسط المدة", value: o.stats.avgDuration, icon: "⏱️", color: "#3b82f6" },
          { label: "متوسط الميزانية", value: o.stats.avgBudget, icon: "💰", color: "#10b981" },
          { label: "رضا العملاء", value: o.stats.satisfaction, icon: "😊", color: "#f59e0b" },
          { label: "التسليم بالموعد", value: o.stats.onTime, icon: "📅", color: "#8b5cf6" },
        ].map((st, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "18px 16px", border: "1px solid #e8ecf1", textAlign: "center", borderTop: `3px solid ${st.color}` }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{st.icon}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginBottom: 2 }}>{st.value}</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>{st.label}</div>
          </div>
        ))}
      </div>

      {/* Services */}
      <div style={s.card}>
        <div style={s.infoTitle}>🔧 الخدمات المتاحة</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{o.services.map((sv, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10, background: "#f0f4ff", border: "1px solid #dbeafe" }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#1e3a5f", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700 }}>✓</div>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1e3a5f" }}>{sv}</span>
          </div>
        ))}</div>
      </div>

      {/* Team */}
      <div style={s.card}>
        <div style={s.infoTitle}>👥 فريق العمل</div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(o.team.length, 3)},1fr)`, gap: 14 }}>
          {o.team.map((m, i) => (
            <div key={i} style={{ background: "#f8fafc", borderRadius: 12, padding: "18px 16px", textAlign: "center", border: "1px solid #e8ecf1" }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#1e3a5f,#334155)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, margin: "0 auto 10px" }}>{m.name.slice(0, 2)}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 2 }}>{m.name}</div>
              <div style={{ fontSize: 11, color: "#3b82f6", fontWeight: 600, marginBottom: 2 }}>{m.role}</div>
              <div style={{ fontSize: 10, color: "#94a3b8" }}>خبرة {m.exp}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio - Completed Projects */}
      <div style={s.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={s.infoTitle}>🏗️ الأعمال المنجزة</div>
          <div style={{ fontSize: 11, color: "#94a3b8", background: "#f1f5f9", padding: "4px 12px", borderRadius: 6 }}>{o.portfolio.length} مشاريع حديثة</div>
        </div>
        {o.portfolio.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "stretch", gap: 16, padding: "18px 16px", background: i % 2 === 0 ? "#f8fafc" : "#fff", borderRadius: 12, border: "1px solid #e8ecf1", marginBottom: i < o.portfolio.length - 1 ? 12 : 0, transition: "all .15s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#93c5fd"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,.04)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e8ecf1"; e.currentTarget.style.boxShadow = "none"; }}>
            {/* Type Badge */}
            <div style={{ width: 48, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: `${typeColors[p.type] || "#64748b"}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                {p.type === "بناء" ? "🏠" : p.type === "ترميم" ? "🔧" : "🏢"}
              </div>
              <div style={{ fontSize: 9, color: typeColors[p.type] || "#64748b", fontWeight: 700, marginTop: 4 }}>{p.type}</div>
            </div>
            {/* Details */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{p.name}</div>
                <div style={s.badge(p.status === "مكتمل" ? "#ecfdf5" : "#eff6ff", p.status === "مكتمل" ? "#065f46" : "#1e40af")}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: p.status === "مكتمل" ? "#10b981" : "#3b82f6" }} />{p.status}
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12 }}>
                <div><span style={{ color: "#94a3b8" }}>المساحة: </span><span style={{ fontWeight: 600, color: "#0f172a" }}>{p.area}</span></div>
                <div><span style={{ color: "#94a3b8" }}>الأدوار: </span><span style={{ fontWeight: 600, color: "#0f172a" }}>{p.floors}</span></div>
                <div><span style={{ color: "#94a3b8" }}>القيمة: </span><span style={{ fontWeight: 700, color: "#065f46" }}>{p.value}</span></div>
                <div><span style={{ color: "#94a3b8" }}>المدة: </span><span style={{ fontWeight: 600, color: "#0f172a" }}>{p.duration}</span></div>
                <div><span style={{ color: "#94a3b8" }}>السنة: </span><span style={{ fontWeight: 600 }}>{p.year}</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, borderRadius: 14 }} onClick={() => setPage("createProject")}
        onMouseEnter={e => e.currentTarget.style.opacity = ".9"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
        اختيار هذا المكتب وإنشاء المشروع ←
      </button>
    </div>
  );};

  // ══════════════════════════════════════
  // CLIENT: Create Project
  // ══════════════════════════════════════
  const CreateProject = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("officeDetail")}>→ العودة لتفاصيل المكتب</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>إنشاء مشروع جديد</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>مع {selectedOffice?.name}</p>
      <div style={s.card}>
        <div style={{ marginBottom: 20 }}><label style={s.label}>اسم المشروع</label><input style={s.input} value={projectForm.name} onChange={e => updateForm("name", e.target.value)} placeholder="مثال: فيلا السالمية الجديدة" /></div>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>📍 عنوان العقار</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div><label style={s.label}>المنطقة *</label>
            <select style={{ ...s.input, cursor: "pointer", appearance: "none" }} value={projectForm.district} onChange={e => updateForm("district", e.target.value)}>
              <option value="">— اختر المنطقة —</option>
              {[
                { group: "محافظة العاصمة", areas: ["العاصمة", "الشرق", "المرقاب", "القبلة", "الصالحية", "بنيد القار", "الدسمة", "الدعية", "المنصورية", "ضاحية عبدالله السالم", "النزهة", "الفيحاء", "الشامية", "الروضة", "العديلية", "الخالدية", "كيفان", "القادسية", "قرطبة", "السرة", "اليرموك", "الشويخ", "الري", "غرناطة", "الصليبيخات"] },
                { group: "محافظة حولي", areas: ["حولي", "السالمية", "الرميثية", "الجابرية", "مشرف", "بيان", "ميدان حولي", "الشعب", "سلوى", "الزهراء", "حطين", "السلام"] },
                { group: "محافظة الفروانية", areas: ["الفروانية", "خيطان", "جليب الشيوخ", "الأندلس", "اشبيلية", "الرابية", "الرقعي", "العارضية", "العمرية", "الفردوس", "الحساوي"] },
                { group: "محافظة الأحمدي", areas: ["الأحمدي", "الفحيحيل", "المنقف", "الفنطاس", "أبو حليفة", "الظهر", "صباح الأحمد", "علي صباح السالم", "المهبولة", "الرقة", "هدية", "الوفرة", "الزور", "الخيران"] },
                { group: "محافظة الجهراء", areas: ["الجهراء", "تيماء", "القصر", "النسيم", "العيون", "كبد", "الصليبية", "النعيم", "القيروان", "سعد العبدالله"] },
                { group: "محافظة مبارك الكبير", areas: ["مبارك الكبير", "العدان", "القصور", "القرين", "صبحان", "المسيلة", "أبو فطيرة", "صباح السالم", "الفنيطيس"] },
              ].map(g => (
                <optgroup key={g.group} label={g.group}>
                  {g.areas.map(a => <option key={a} value={a}>{a}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div><label style={s.label}>القطعة</label><input style={s.input} value={projectForm.block} onChange={e => updateForm("block", e.target.value)} placeholder="رقم القطعة" /></div>
          <div><label style={s.label}>الشارع</label><input style={s.input} value={projectForm.street} onChange={e => updateForm("street", e.target.value)} placeholder="اسم أو رقم الشارع" /></div>
          <div><label style={s.label}>الجادة</label><input style={s.input} value={projectForm.avenue} onChange={e => updateForm("avenue", e.target.value)} placeholder="رقم الجادة (اختياري)" /></div>
          <div><label style={s.label}>المنزل</label><input style={s.input} value={projectForm.house} onChange={e => updateForm("house", e.target.value)} placeholder="رقم المنزل" /></div>
          <div><label style={s.label}>المساحة (م²)</label><input style={s.input} type="number" value={projectForm.area} onChange={e => updateForm("area", e.target.value)} placeholder="مثال: 400" /></div>
        </div>
      </div>
      <div style={s.card}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>🏢 الأدوار</div>
        <select style={{ ...s.input, cursor: "pointer", marginBottom: 16 }} value={projectForm.floors} onChange={e => updateForm("floors", e.target.value)}>
          <option value="">— اختر عدد الأدوار —</option>
          {FLOOR_OPTS.map(f => <option key={f.value} value={f.value}>{f.value}</option>)}
        </select>
        {/* Custom floors input when "أخرى" selected */}
        {projectForm.floors === "أخرى" && (
          <div style={{ marginBottom: 16, padding: 16, background: "#fffbeb", borderRadius: 12, border: "1px solid #fde68a" }}>
            <label style={{ ...s.label, color: "#92400e" }}>وصف الأدوار والاحتياجات *</label>
            <textarea style={{ ...s.input, minHeight: 80, resize: "vertical", fontFamily: "inherit", fontSize: 13 }}
              value={projectForm.customFloors}
              onChange={e => setProjectForm(p => ({ ...p, customFloors: e.target.value }))}
              placeholder={"صف احتياجاتك بالتفصيل — مثال:\n- سرداب: موقف سيارات + مخزن\n- دور أرضي: مجلسين + مطبخ كبير + غرفة خدم\n- دور أول: 5 غرف نوم + 3 حمامات\n- سطح: مسبح + جلسة خارجية + بربيكيو"} />
            <div style={{ fontSize: 11, color: "#92400e", marginTop: 6 }}>💡 اكتب كل ما تحتاجه — المكتب الهندسي سيُحوّله لتصميم معماري</div>
          </div>
        )}
        {getFloors().map((fn, i) => (
          <div key={fn} style={{ marginBottom: 14, padding: "16px", background: i % 2 === 0 ? "#f0f4ff" : "#f8fafc", borderRadius: 12, borderRight: `4px solid ${FLOOR_CLR[fn] || "#3b82f6"}` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: FLOOR_CLR[fn] || "#2563eb", marginBottom: 8 }}>{fn}</div>
            <textarea style={{ ...s.input, minHeight: 60, resize: "vertical", fontFamily: "inherit", fontSize: 13 }} value={projectForm.floorDescriptions[fn] || ""} onChange={e => updateFloorDesc(fn, e.target.value)} placeholder={FLOOR_PH[fn] || "وصف الدور..."} />
          </div>
        ))}
      </div>
      <div style={s.card}>
        <label style={s.label}>ملاحظات إضافية</label>
        <textarea style={{ ...s.input, minHeight: 80, resize: "vertical", fontFamily: "inherit" }} value={projectForm.description} onChange={e => updateForm("description", e.target.value)} placeholder="مسبح، حديقة، موقف سيارات، أو أي ملاحظة إضافية..." />
      </div>
      <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, opacity: projectForm.name && projectForm.district ? 1 : .5 }}
        disabled={!projectForm.name || !projectForm.district}
        onClick={() => { setProjectSubmitted(true); setPage("timeline"); showToast("تم إرسال طلبك بنجاح للمكتب الهندسي"); }}>
        إرسال الطلب للمكتب الهندسي ←
      </button>
    </div>
  );

  // ══════════════════════════════════════
  // CLIENT: Project Timeline
  // ══════════════════════════════════════
  const Timeline = () => {
    const contractSigned = contractOfficeUploaded && contractClientUploaded;
    const execAllSigned = execContractUploaded.office && execContractUploaded.client && execContractUploaded.contractor;
    const stages = [
      { name: "إنشاء الطلب", icon: "📝", status: "مكتمل", desc: "تم إرسال طلبك للمكتب الهندسي" },
      { name: "مراجعة المكتب", icon: "📐", status: officeAccepted ? "مكتمل" : "جاري", desc: officeAccepted ? `${selectedOffice?.name} قبل المشروع` : "المكتب يراجع الطلب" },
      { name: "عقد التصميم", icon: "📝", status: officeAccepted ? (contractSigned ? "مكتمل" : "جاري") : "لم تبدأ", desc: contractSigned ? "تم توقيع العقد" : officeAccepted ? "بانتظار التوقيع" : "عقد العميل ↔ المكتب", target: officeAccepted && !contractSigned ? "digitalContract" : null },
      { name: "إعداد التصاميم", icon: "🏗️", status: contractSigned ? (docsApproved ? "مكتمل" : "جاري") : "لم تبدأ", desc: docsApproved ? "تم اعتماد المستندات" : contractSigned ? "المكتب يعمل على المخططات" : "المخططات المعمارية والإنشائية", target: contractSigned && !docsApproved ? "officeDesign" : null },
      { name: "جدول الكميات (BOQ)", icon: "📊", status: docsApproved ? "مكتمل" : "لم تبدأ", desc: docsApproved ? "تم اعتماد BOQ" : "إعداد جدول الكميات" },
      { name: "المناقصة واختيار المقاول", icon: "📋", status: docsApproved ? (chosenContractor ? "مكتمل" : "جاري") : "لم تبدأ", desc: chosenContractor ? `تم اختيار ${chosenContractor.name}` : docsApproved ? "المقاولون يقدمون عروضهم" : "طرح المشروع للمقاولين", target: docsApproved && !chosenContractor ? "proposalCompare" : null },
      { name: "عقد التنفيذ", icon: "📝", status: chosenContractor ? (execAllSigned ? "مكتمل" : "جاري") : "لم تبدأ", desc: execAllSigned ? "تم توقيع عقد التنفيذ (٣ أطراف)" : chosenContractor ? "بانتظار توقيع العقد (عميل + مقاول + مكتب)" : "عقد بين العميل والمقاول", target: chosenContractor && !execAllSigned ? "executionContract" : null },
      { name: "التنفيذ والتسليم", icon: "🏠", status: execAllSigned ? "جاري" : "لم تبدأ", desc: execAllSigned ? "المقاول بدأ التنفيذ" : "بدء التنفيذ والإشراف" },
    ];
    return (
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>مسار المشروع</h2>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>{projectForm.name || "مشروع جديد"} — {selectedOffice?.name}</p>
        {/* Acceptance Banner */}
        {officeAccepted && (
          <div style={{ background: "#f0fdf4", borderRadius: 14, padding: "16px 20px", border: "1px solid #bbf7d0", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 22 }}>🎉</div>
            <div><div style={{ fontSize: 14, fontWeight: 700, color: "#065f46" }}>{selectedOffice?.name} قبل مشروعك!</div><div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>المكتب بدأ العمل على التصاميم — يمكنك متابعة التقدم من هذه الصفحة</div></div>
          </div>
        )}
        <div style={s.card}>
          {stages.map((st, i) => (
            <div key={i} onClick={() => st.target && setPage(st.target)} style={{ display: "flex", gap: 16, alignItems: "flex-start", position: "relative", paddingBottom: i < stages.length - 1 ? 28 : 0, cursor: st.target ? "pointer" : "default" }}>
              {i < stages.length - 1 && <div style={{ position: "absolute", right: 17, top: 40, width: 2, height: "calc(100% - 40px)", background: st.status === "مكتمل" ? "#10b981" : "#e2e8f0" }} />}
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: st.status === "مكتمل" ? "#ecfdf5" : st.status === "جاري" ? "#eff6ff" : "#f8fafc", border: `2px solid ${st.status === "مكتمل" ? "#10b981" : st.status === "جاري" ? "#3b82f6" : "#e2e8f0"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, zIndex: 1 }}>{st.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: st.status === "لم تبدأ" ? "#94a3b8" : "#0f172a" }}>{st.name}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{st.desc}</div>
                {st.target && <div style={{ fontSize: 11, color: "#3b82f6", fontWeight: 600, marginTop: 4 }}>اضغط للمتابعة ←</div>}
              </div>
              <div style={s.statusBadge(st.status)}><div style={{ width: 6, height: 6, borderRadius: "50%", background: st.status === "مكتمل" ? "#10b981" : st.status === "جاري" ? "#3b82f6" : "#cbd5e1" }} />{st.status}</div>
            </div>
          ))}
        </div>
        {/* Cancel Project */}
        <div style={{ display: "flex", gap: 12 }}>
          <button style={{ flex: 1, padding: 14, background: "#fff", color: "#dc2626", border: "1.5px solid #fecaca", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}
            onMouseEnter={e => e.currentTarget.style.background = "#fef2f2"}
            onMouseLeave={e => e.currentTarget.style.background = "#fff"}
            onClick={() => { setProjectCancelled(true); showToast("تم إلغاء المشروع — سيتم إشعار المكتب"); setPage("dashboard"); }}>
            ✕ إلغاء المشروع
          </button>
          <button style={{ flex: 1, padding: 14, background: "#fff", color: "#0f172a", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => setPage("dashboard")}>العودة للوحة التحكم</button>
        </div>
      </div>
    );
  };

  // PLACEHOLDER — will add remaining pages via str_replace
  const ActiveRequests = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>الطلبات القائمة</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>المشاريع الجارية والمعلّقة</p>
      <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s" }} onClick={() => setPage("activeDetail")}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = "#3b82f6"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg,#92400e,#f59e0b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>🔧</div>
        <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>ترميم فيلا العارضية</div><div style={{ fontSize: 12, color: "#64748b" }}>عواصف للاستشارات — المقاول: أ. بشير النصيب</div></div>
        <div style={{ textAlign: "left" }}><div style={s.statusBadge("جاري")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#3b82f6" }} />جاري</div><div style={{ fontSize: 11, color: "#94a3b8", marginTop: 6 }}>{milestoneApproved ? 72 : 62}% مكتمل</div></div>
      </div>
      {projectSubmitted && !projectCancelled && (
        <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s", borderRight: officeAccepted ? "4px solid #10b981" : "none" }} onClick={() => setPage("timeline")}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = officeAccepted ? "#10b981" : "#3b82f6"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: officeAccepted ? "linear-gradient(135deg,#065f46,#10b981)" : "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>🏠</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{projectForm.name || "مشروع جديد"}</div>
            <div style={{ fontSize: 12, color: "#64748b" }}>{selectedOffice?.name} — {officeAccepted ? "قيد التصميم" : "بانتظار قبول المكتب"}</div>
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={s.badge(officeAccepted ? "#ecfdf5" : "#fffbeb", officeAccepted ? "#065f46" : "#92400e")}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: officeAccepted ? "#10b981" : "#f59e0b" }} />
              {officeAccepted ? "قيد التصميم" : "بانتظار القبول"}
            </div>
            {officeAccepted && <div style={{ fontSize: 10, color: "#10b981", marginTop: 4, textAlign: "center", fontWeight: 600 }}>✓ المكتب قبل</div>}
          </div>
        </div>
      )}
      {projectCancelled && (
        <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, opacity: .6 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🚫</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#94a3b8", marginBottom: 4 }}>{projectForm.name || "مشروع ملغي"}</div><div style={{ fontSize: 12, color: "#94a3b8" }}>تم الإلغاء من قبلك</div></div>
          <div style={s.badge("#fef2f2", "#dc2626")}>ملغي</div>
        </div>
      )}
    </div>
  );
  const ActiveDetail = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("activeRequests")}>→ العودة للطلبات القائمة</div>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#92400e,#f59e0b)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🔧</div>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>ترميم فيلا العارضية</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>قطعة 2 — شارع الزمخشري — جادة 3 — منزل 4</div></div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["📅 المدة: 4 أشهر", "💰 العقد: 18,500 د.ك", "📊 الحالية: 19,350 د.ك", `⚙️ جاري — ${milestoneApproved ? 72 : 62}%`].map((c, i) => <span key={i} style={s.chip}>{c}</span>)}
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,.7)", marginBottom: 6 }}><span>نسبة الإنجاز</span><span>{milestoneApproved ? 72 : 62}%</span></div>
          <div style={{ height: 8, background: "rgba(255,255,255,.2)", borderRadius: 4, overflow: "hidden" }}><div style={{ width: `${milestoneApproved ? 72 : 62}%`, height: "100%", background: "#fff", borderRadius: 4 }} /></div>
        </div>
      </div>

      {/* Parties */}
      <div style={s.detailGrid}>
        <div style={s.infoCard}>
          <div style={s.infoTitle}>📐 المكتب الهندسي</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>عواصف للاستشارات الهندسية</div>
          {[["الدور", "تصميم + إشراف"], ["الترخيص", "KW-ENG-6103"], ["المهندس", "م. محمد خاجة"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
        </div>
        <div style={s.infoCard}>
          <div style={s.infoTitle}>🏗️ المقاول</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>عواصف للاستشارات الهندسية</div>
          {[["الدور", "تنفيذ كامل"], ["السجل", "KW-CON-6103"], ["المدير", "أ. بشير النصيب"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
        </div>
      </div>

      {/* BOQ Table */}
      <div style={{ ...s.infoCard, marginBottom: 20, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={s.infoTitle}>📊 جدول الكميات (BOQ) — ترميم</div>
          <div style={{ fontSize: 11, color: "#94a3b8", background: "#f1f5f9", padding: "4px 12px", borderRadius: 6 }}>معتمد — عواصف للاستشارات</div>
        </div>
        <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 16, padding: "12px 16px", background: "#fffbeb", borderRadius: 10, border: "1px solid #fde68a" }}>📌 نطاق العمل: توسيع غرفة الجلوس (إضافة 16 م²) + بناء حمام تابع (4.5 م²) مع التشطيبات.</div>
        {[
          { section: "أعمال الهدم والتجهيز", color: "#78716c", items: [["1.1", "هدم جدار خارجي (طابوق 20 سم)", "م²", 12, 8, 96], ["1.2", "هدم أرضيات المنطقة المتأثرة", "م²", 22, 5, 110], ["1.3", "نقل وترحيل أنقاض", "حمولة", 3, 35, 105], ["1.4", "حماية الأثاث والمناطق غير المتأثرة", "مقطوعية", 1, 120, 120]] },
          { section: "أعمال التوسعة الإنشائية", color: "#2563eb", items: [["2.1", "حفر وتسوية أساس التوسعة", "م³", 8, 4, 32], ["2.2", "صب قاعدة خرسانية", "م³", 3.5, 42, 147], ["2.3", "بناء جدران خارجية (بلوك 20 سم)", "م²", 28, 8.5, 238], ["2.4", "صب سقف التوسعة (هوردي)", "م²", 16, 35, 560], ["2.5", "حديد تسليح السقف والقاعدة", "طن", 0.8, 320, 256], ["2.6", "ربط التوسعة بالمبنى القائم", "مقطوعية", 1, 280, 280]] },
          { section: "أعمال بناء الحمام التابع", color: "#0891b2", items: [["3.1", "بناء جدران الحمام (بلوك 10 سم)", "م²", 18, 6.5, 117], ["3.2", "عزل أرضية الحمام", "م²", 4.5, 12, 54], ["3.3", "تأسيس نقاط سباكة", "نقطة", 6, 25, 150], ["3.4", "مرحاض معلّق + شطاف", "طقم", 1, 185, 185], ["3.5", "مغسلة + خلاط + خزانة مرآة", "طقم", 1, 210, 210], ["3.6", "شاور زجاجي + خلاط", "طقم", 1, 280, 280]] },
          { section: "أعمال الكهرباء والتشطيبات", color: "#dc2626", items: [["4.1", "نقاط إنارة — غرفة الجلوس", "نقطة", 6, 18, 108], ["4.2", "نقاط إنارة — الحمام", "نقطة", 3, 18, 54], ["4.3", "بورسلان أرضيات غرفة الجلوس", "م²", 16, 16, 256], ["4.4", "سيراميك جدران وأرضية الحمام", "م²", 22, 12, 264], ["4.5", "دهان غرفة الجلوس", "م²", 55, 3.5, 192.5]] },
        ].map((sec, si) => (
          <div key={si} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: sec.color, padding: "8px 14px", background: `${sec.color}10`, borderRadius: 8, marginBottom: 8 }}>{sec.section}</div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead><tr style={{ background: "#f8fafc" }}>
                  {["#", "البند", "الوحدة", "الكمية", "سعر الوحدة", "الإجمالي"].map((h, i) => <th key={i} style={{ padding: "8px 10px", textAlign: i > 2 ? "center" : "right", color: "#64748b", fontWeight: 600, borderBottom: "1px solid #e2e8f0" }}>{h}</th>)}
                </tr></thead>
                <tbody>{sec.items.map(([id, desc, unit, qty, up, total], ri) => (
                  <tr key={ri} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "8px 10px", color: "#94a3b8", fontWeight: 600 }}>{id}</td>
                    <td style={{ padding: "8px 10px", color: "#0f172a" }}>{desc}</td>
                    <td style={{ padding: "8px 10px", textAlign: "center", color: "#64748b" }}>{unit}</td>
                    <td style={{ padding: "8px 10px", textAlign: "center", color: "#0f172a" }}>{qty}</td>
                    <td style={{ padding: "8px 10px", textAlign: "center", color: "#0f172a" }}>{up}</td>
                    <td style={{ padding: "8px 10px", textAlign: "center", fontWeight: 700, color: "#0f172a" }}>{total} د.ك</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 14px", background: "linear-gradient(135deg,#0f172a,#1e3a5f)", borderRadius: 12, color: "#fff", alignItems: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>إجمالي جدول الكميات</div>
          <div style={{ fontSize: 20, fontWeight: 900 }}>18,500 د.ك</div>
        </div>
      </div>

      {/* Milestone Approved Banner */}
      {milestoneApproved && (
        <div style={{ background: "#f0fdf4", borderRadius: 14, padding: "14px 18px", border: "1px solid #bbf7d0", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 18 }}>✅</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 700, color: "#065f46" }}>المكتب الهندسي اعتمد مرحلة التشطيبات — غرفة الجلوس</div><div style={{ fontSize: 11, color: "#475569" }}>الدفعة المستحقة (3,700 د.ك) جاهزة للتسجيل</div></div>
          <button style={{ padding: "6px 14px", background: "#065f46", color: "#fff", border: "none", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => showToast("تم تسجيل الدفعة بنجاح")}>تسجيل الدفع</button>
        </div>
      )}

      {/* Milestones */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📋 مراحل الإنجاز</div>
        {[
          { name: "الهدم والتجهيز", pct: "5%", amount: "925", status: "مكتمل", date: "ديسمبر 2025" },
          { name: "الأعمال الإنشائية — التوسعة", pct: "25%", amount: "4,625", status: "مكتمل", date: "يناير 2026" },
          { name: "بناء الحمام التابع", pct: "15%", amount: "2,775", status: "مكتمل", date: "يناير 2026" },
          { name: "أعمال الكهرباء والسباكة", pct: "15%", amount: "2,775", status: "مكتمل", date: "فبراير 2026" },
          { name: "التشطيبات — غرفة الجلوس", pct: "20%", amount: "3,700", status: milestoneApproved ? "مكتمل" : "جاري", date: "مارس 2026" },
          { name: "التشطيبات — الحمام", pct: "10%", amount: "1,850", status: milestoneApproved ? "جاري" : "لم تبدأ", date: "أبريل 2026" },
          { name: "أعمال خارجية وتسليم", pct: "10%", amount: "1,850", status: "لم تبدأ", date: "أبريل 2026" },
        ].map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: m.status === "مكتمل" ? "#ecfdf5" : m.status === "جاري" ? "#eff6ff" : "#f8fafc", color: m.status === "مكتمل" ? "#065f46" : m.status === "جاري" ? "#1e40af" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{m.name}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{m.date}</div></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 12, color: "#64748b", minWidth: 45 }}>{m.pct}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", minWidth: 70 }}>{m.amount} د.ك</div>
              <div style={s.statusBadge(m.status)}><div style={{ width: 6, height: 6, borderRadius: "50%", background: m.status === "مكتمل" ? "#10b981" : m.status === "جاري" ? "#3b82f6" : "#cbd5e1" }} />{m.status}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Payments */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>💰 سجل الدفعات</div>
        {[
          { desc: "دفعة مقدّمة (عند التوقيع)", amount: "1,850", date: "ديسمبر 2025", status: "مدفوعة" },
          { desc: "دفعة الهدم والتجهيز", amount: "925", date: "ديسمبر 2025", status: "مدفوعة" },
          { desc: "دفعة الأعمال الإنشائية", amount: "4,625", date: "يناير 2026", status: "مدفوعة" },
          { desc: "دفعة بناء الحمام", amount: "2,775", date: "يناير 2026", status: "مدفوعة" },
          { desc: "دفعة الكهرباء والسباكة", amount: "2,775", date: "فبراير 2026", status: "مدفوعة" },
          { desc: "دفعة التشطيبات — غرفة الجلوس", amount: "3,700", date: "مارس 2026", status: milestoneApproved ? "بانتظار الدفع" : "مستحقة" },
          { desc: "دفعة التشطيبات — الحمام + التسليم", amount: "1,850", date: "أبريل 2026", status: milestoneApproved ? "مستحقة" : "لم تستحق بعد" },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{p.desc}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{p.date}</div></div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{p.amount} د.ك</div>
              <div style={s.statusBadge(p.status === "مدفوعة" ? "مكتمل" : p.status === "مستحقة" ? "مستحقة" : "لم تبدأ")}><div style={{ width: 5, height: 5, borderRadius: "50%", background: p.status === "مدفوعة" ? "#10b981" : p.status === "مستحقة" ? "#f59e0b" : "#cbd5e1" }} />{p.status}</div>
            </div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0 4px", borderTop: "2px solid #e2e8f0", marginTop: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>المدفوع حتى الآن</div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#065f46" }}>12,950 د.ك <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 400 }}>من 18,500</span></div>
        </div>
      </div>

      {/* Change Orders */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📝 أوامر التغيير</div>
        <div style={{ background: "#fffbeb", borderRadius: 10, padding: "14px 18px", marginBottom: 16, border: "1px solid #fde68a" }}>
          {[["قيمة العقد الأصلية", "18,500 د.ك"], ["أوامر التغيير المعتمدة", "+850 د.ك"]].map(([k, v], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#92400e", marginTop: i ? 6 : 0 }}><span>{k}</span><span style={{ fontWeight: 700, color: i ? "#3b82f6" : "#92400e" }}>{v}</span></div>)}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, paddingTop: 8, borderTop: "1px dashed #fbbf24", fontSize: 14, fontWeight: 700, color: "#92400e" }}><span>القيمة المعدّلة</span><span>19,350 د.ك (+4.6%)</span></div>
        </div>
        <div style={{ borderRadius: 12, border: "1px solid #bfdbfe", background: "#eff6ff", padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: "#3b82f6", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>اختياري</span><span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>ترقية بورسلان غرفة الجلوس</span></div>
            <div style={s.badge("#ecfdf5", "#065f46")}>معتمد ✓</div>
          </div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 10 }}>طلب العميل ترقية البورسلان من درجة أولى عادية إلى بورسلان إيطالي 120×120. الأثر المالي: +850 د.ك | الأثر الزمني: +2 يوم</div>
          <div style={{ display: "flex", gap: 20, fontSize: 12, flexWrap: "wrap" }}>
            {[["الأثر المالي", "+850 د.ك", "#3b82f6"], ["الأثر الزمني", "+2 يوم", "#3b82f6"], ["المرحلة", "التشطيبات"], ["التاريخ", "مارس 2026"]].map(([k, v, c], i) => <div key={i}><span style={{ color: "#94a3b8" }}>{k}: </span><span style={{ fontWeight: 600, color: c || "#0f172a" }}>{v}</span></div>)}
          </div>
        </div>
      </div>
    </div>
  );
  const CompletedRequests = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>الطلبات المنتهية</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>المشاريع المكتملة والمُغلقة</p>
      <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s" }} onClick={() => setPage("completedDetail")}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = "#10b981"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg,#10b981,#059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>✅</div>
        <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>فيلا العارضية — بناء سكني جديد</div><div style={{ fontSize: 12, color: "#64748b" }}>قطعة 2 — شارع الزمخشري — العقد: 125,000 د.ك — اكتمل: فبراير 2026</div></div>
        <div style={s.badge("#ecfdf5", "#065f46")}>مكتمل ✓</div>
      </div>
    </div>
  );

  const CompletedDetail = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("completedRequests")}>→ العودة للطلبات المنتهية</div>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#065f46,#10b981)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🏠</div>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>فيلا العارضية — بناء سكني جديد</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>قطعة 2 — شارع الزمخشري — جادة 3 — منزل 4</div></div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["📅 مدة التنفيذ: 10 أشهر", "💰 العقد: 125,000 د.ك", "📊 النهائية: 131,800 د.ك", "✅ مكتمل"].map((c, i) => <span key={i} style={s.chip}>{c}</span>)}
        </div>
      </div>

      {/* Parties */}
      <div style={s.detailGrid}>
        <div style={s.infoCard}>
          <div style={s.infoTitle}>📐 المكتب الهندسي</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>شركة الأساسات المتحدة</div>
          {[["الدور", "تصميم + إشراف"], ["الترخيص", "KW-ENG-4521"], ["المهندس", "م. عبدالمجيد الهندال"], ["الهاتف", "+965 2573 XXXX"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
        </div>
        <div style={s.infoCard}>
          <div style={s.infoTitle}>🏗️ المقاول</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>مؤسسة البناء الذهبي للمقاولات</div>
          {[["الدور", "تنفيذ كامل"], ["السجل", "KW-CON-8834"], ["المدير", "أ. حمزة دشتي"], ["الهاتف", "+965 6677 XXXX"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
        </div>
      </div>

      {/* Milestones */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📋 مراحل الإنجاز</div>
        {[
          { name: "الحفر والتسوية", pct: "5%", amount: "6,250", date: "مايو 2025" },
          { name: "الأساسات والقواعد", pct: "12%", amount: "15,000", date: "يونيو 2025" },
          { name: "الهيكل الخرساني — الدور الأرضي", pct: "15%", amount: "18,750", date: "يوليو 2025" },
          { name: "الهيكل الخرساني — الدور الأول", pct: "13%", amount: "16,250", date: "أغسطس 2025" },
          { name: "الطابوق واللياسة", pct: "10%", amount: "12,500", date: "سبتمبر 2025" },
          { name: "الكهرباء والسباكة", pct: "15%", amount: "18,750", date: "أكتوبر 2025" },
          { name: "العزل", pct: "5%", amount: "6,250", date: "نوفمبر 2025" },
          { name: "التشطيبات والدهان", pct: "15%", amount: "18,750", date: "ديسمبر 2025" },
          { name: "الألمنيوم والأبواب والتكييف", pct: "5%", amount: "6,250", date: "يناير 2026" },
          { name: "التسليم النهائي والتنظيف", pct: "5%", amount: "6,250", date: "فبراير 2026" },
        ].map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#ecfdf5", color: "#065f46", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
              <div><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{m.name}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{m.date}</div></div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 12, color: "#64748b", minWidth: 45 }}>{m.pct}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", minWidth: 70 }}>{m.amount} د.ك</div>
              <div style={s.statusBadge("مكتمل")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }} />مكتمل</div>
            </div>
          </div>
        ))}
      </div>

      {/* Payments */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>💰 سجل الدفعات</div>
        {[
          { desc: "دفعة مقدّمة (عند التوقيع)", amount: "12,500", date: "أبريل 2025" },
          { desc: "دفعة الأساسات والقواعد", amount: "15,000", date: "يونيو 2025" },
          { desc: "دفعة الهيكل — الدور الأرضي", amount: "18,750", date: "يوليو 2025" },
          { desc: "دفعة الهيكل — الدور الأول", amount: "16,250", date: "أغسطس 2025" },
          { desc: "دفعة الطابوق واللياسة", amount: "12,500", date: "سبتمبر 2025" },
          { desc: "دفعة الكهرباء والسباكة", amount: "18,750", date: "أكتوبر 2025" },
          { desc: "دفعة العزل والتشطيبات", amount: "25,000", date: "ديسمبر 2025" },
          { desc: "دفعة التسليم النهائي", amount: "12,500", date: "فبراير 2026" },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{p.desc}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{p.date}</div></div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{p.amount} د.ك</div>
              <div style={s.statusBadge("مكتمل")}><div style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981" }} />مدفوعة</div>
            </div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0 4px", borderTop: "2px solid #e2e8f0", marginTop: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>إجمالي المدفوعات</div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#065f46" }}>131,250 د.ك</div>
        </div>
      </div>

      {/* Change Orders */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📝 أوامر التغيير</div>
        <div style={{ background: "#fffbeb", borderRadius: 10, padding: "14px 18px", marginBottom: 16, border: "1px solid #fde68a" }}>
          {[["قيمة العقد الأصلية", "125,000 د.ك", "#92400e"], ["أوامر التغيير المعتمدة", "+6,800 د.ك", "#dc2626"]].map(([k, v, c], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#92400e", marginTop: i ? 6 : 0 }}><span>{k}</span><span style={{ fontWeight: 700, color: c }}>{v}</span></div>)}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, paddingTop: 8, borderTop: "1px dashed #fbbf24", fontSize: 14, fontWeight: 700, color: "#92400e" }}><span>القيمة المعدّلة</span><span>131,800 د.ك (+5.4%)</span></div>
        </div>
        {/* Mandatory Change Order */}
        <div style={{ borderRadius: 12, border: "1px solid #fecaca", background: "#fef2f2", padding: 18, marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: "#dc2626", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>إجباري</span><span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>حفر إضافي — تربة صخرية</span></div>
            <div style={s.badge("#ecfdf5", "#065f46")}>معتمد ✓</div>
          </div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 10 }}>اكتُشفت طبقة صخرية على عمق 1.5 متر أثناء حفر الأساسات. تطلّب الأمر استئجار حفارة هيدروليكية لمدة 3 أيام.</div>
          <div style={{ display: "flex", gap: 20, fontSize: 12, flexWrap: "wrap" }}>
            {[["الأثر المالي", "+3,200 د.ك", "#dc2626"], ["الأثر الزمني", "+8 أيام", "#dc2626"], ["المرحلة", "الأساسات"], ["التاريخ", "يونيو 2025"]].map(([k, v, c], i) => <div key={i}><span style={{ color: "#94a3b8" }}>{k}: </span><span style={{ fontWeight: 600, color: c || "#0f172a" }}>{v}</span></div>)}
          </div>
        </div>
        {/* Elective Change Order 1 */}
        <div style={{ borderRadius: 12, border: "1px solid #bfdbfe", background: "#eff6ff", padding: 18, marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: "#3b82f6", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>اختياري</span><span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>تغيير أرضيات الصالة الرئيسية</span></div>
            <div style={s.badge("#ecfdf5", "#065f46")}>معتمد ✓</div>
          </div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 10 }}>طلب العميل تغيير أرضيات الصالة (42 م²) من سيراميك إسباني إلى رخام كريما مارفيل. يشمل فرق المادة والتركيب.</div>
          <div style={{ display: "flex", gap: 20, fontSize: 12, flexWrap: "wrap" }}>
            {[["الأثر المالي", "+2,100 د.ك", "#3b82f6"], ["الأثر الزمني", "+3 أيام", "#3b82f6"], ["المرحلة", "التشطيبات"], ["التاريخ", "ديسمبر 2025"]].map(([k, v, c], i) => <div key={i}><span style={{ color: "#94a3b8" }}>{k}: </span><span style={{ fontWeight: 600, color: c || "#0f172a" }}>{v}</span></div>)}
          </div>
        </div>
        {/* Elective Change Order 2 */}
        <div style={{ borderRadius: 12, border: "1px solid #bfdbfe", background: "#eff6ff", padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: "#3b82f6", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>اختياري</span><span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>إضافة مصعد كهربائي</span></div>
            <div style={s.badge("#ecfdf5", "#065f46")}>معتمد ✓</div>
          </div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 10 }}>طلب العميل إضافة مصعد كهربائي داخلي (شخصين) لم يكن ضمن المخططات الأصلية. يشمل الأعمال الإنشائية والتركيب.</div>
          <div style={{ display: "flex", gap: 20, fontSize: 12, flexWrap: "wrap" }}>
            {[["الأثر المالي", "+1,500 د.ك", "#3b82f6"], ["الأثر الزمني", "+12 يوم", "#3b82f6"], ["المرحلة", "الكهرباء"], ["التاريخ", "أكتوبر 2025"]].map(([k, v, c], i) => <div key={i}><span style={{ color: "#94a3b8" }}>{k}: </span><span style={{ fontWeight: 600, color: c || "#0f172a" }}>{v}</span></div>)}
          </div>
        </div>
      </div>

      {/* Warranties */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>🛡️ الضمانات</div>
        {[
          { item: "المصعد الكهربائي", duration: "سنتين", provider: "شركة التوريد + المقاول", start: "فبراير 2026", end: "فبراير 2028" },
          { item: "الهيكل الخرساني", duration: "10 سنوات", provider: "مؤسسة البناء الذهبي", start: "فبراير 2026", end: "فبراير 2036" },
          { item: "السباكة والصرف الصحي", duration: "سنتين", provider: "مؤسسة البناء الذهبي", start: "فبراير 2026", end: "فبراير 2028" },
          { item: "الكهرباء", duration: "سنتين", provider: "مؤسسة البناء الذهبي", start: "فبراير 2026", end: "فبراير 2028" },
          { item: "العزل المائي والحراري", duration: "5 سنوات", provider: "مؤسسة البناء الذهبي", start: "فبراير 2026", end: "فبراير 2031" },
          { item: "التشطيبات والدهان", duration: "سنة واحدة", provider: "مؤسسة البناء الذهبي", start: "فبراير 2026", end: "فبراير 2027" },
        ].map((w, i) => (
          <div key={i} style={{ padding: "14px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{w.item}</div>
              <div style={{ background: "#ecfdf5", color: "#065f46", padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>🟢 ساري</div>
            </div>
            <div style={{ display: "flex", gap: 20, fontSize: 12, color: "#64748b", flexWrap: "wrap" }}>
              {[["المدة", w.duration, true], ["المسؤول", w.provider, false], ["من", w.start, false], ["إلى", w.end, false]].map(([k, v, bold], j) => <div key={j}><span style={{ color: "#94a3b8" }}>{k}: </span><span style={{ fontWeight: bold ? 600 : 400, color: bold ? "#0f172a" : undefined }}>{v}</span></div>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const Settings = () => {
    const avatars = ["👤", "👨", "👩", "👨‍💼", "👩‍💼", "🧔", "👷", "👨‍🔧", "🏗️", "🏠"];
    const completionItems = role === "client" ? [{ k: "civilId", l: "الرقم المدني" }, { k: "email", l: "البريد الإلكتروني" }] : role === "office" ? [{ k: "officeLicense", l: "رخصة المزاولة" }, { k: "email", l: "البريد" }] : [{ k: "commercialReg", l: "السجل التجاري" }, { k: "email", l: "البريد" }];
    const filled = completionItems.filter(i => profile[i.k]).length;
    const pct = Math.min(Math.round(((filled + 2) / (completionItems.length + 2)) * 100), 100);
    return (
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>إعدادات الحساب</h2>
          <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>أكمل بياناتك لتحصل على تجربة أفضل</p>
          {/* Completion */}
          <div style={{ ...s.card, border: "1px solid #bfdbfe", background: "#f0f7ff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><div style={{ fontSize: 14, fontWeight: 700, color: "#1e3a5f" }}>📊 اكتمال الملف</div><div style={{ fontSize: 16, fontWeight: 800, color: pct === 100 ? "#065f46" : "#1e40af" }}>{pct}%</div></div>
            <div style={{ width: "100%", height: 8, borderRadius: 4, background: "#dbeafe", overflow: "hidden", marginBottom: 10 }}><div style={{ width: `${pct}%`, height: "100%", borderRadius: 4, background: pct === 100 ? "#10b981" : "linear-gradient(90deg,#3b82f6,#1d4ed8)", transition: "width .6s" }} /></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><span style={s.badge("#dcfce7", "#065f46")}>✓ الهاتف</span><span style={s.badge("#dcfce7", "#065f46")}>✓ الاسم</span>{completionItems.map(i => <span key={i.k} style={s.badge(profile[i.k] ? "#dcfce7" : "#fef2f2", profile[i.k] ? "#065f46" : "#991b1b")}>{profile[i.k] ? "✓" : "✕"} {i.l}</span>)}</div>
          </div>
          {/* Avatar */}
          <div style={s.card}>
            <div style={s.infoTitle}>🎨 الصورة الشخصية</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
              <div style={{ width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", border: "3px solid #3b82f6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>{profile.avatar}</div>
              <div><div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{userName}</div><div style={{ fontSize: 12, color: "#64748b" }}>{role === "client" ? "عميل" : role === "office" ? "مكتب هندسي" : "مقاول"}</div><div style={{ fontSize: 11, color: "#94a3b8", direction: "ltr", display: "inline-block" }}>+965 {phone}</div></div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{avatars.map((a, i) => <div key={i} onClick={() => updProfile("avatar", a)} style={{ width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, cursor: "pointer", background: profile.avatar === a ? "#dbeafe" : "#f8fafc", border: `2px solid ${profile.avatar === a ? "#3b82f6" : "#e2e8f0"}` }}>{a}</div>)}</div>
          </div>
          {/* Basic Info */}
          <div style={s.card}>
            <div style={s.infoTitle}>👤 البيانات الأساسية</div>
            <div style={{ marginBottom: 16 }}><label style={s.label}>الاسم</label><input style={s.input} value={userName} onChange={e => setUserName(e.target.value)} /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div><label style={s.label}>رقم الهاتف</label><div style={{ ...s.input, background: "#f1f5f9", color: "#94a3b8", direction: "ltr" }}>+965 {phone}</div></div>
              <div><label style={s.label}>البريد الإلكتروني</label><input style={s.input} type="email" value={profile.email} onChange={e => updProfile("email", e.target.value)} placeholder="email@example.com" dir="ltr" /></div>
            </div>
          </div>
          {/* Role fields */}
          {role === "client" && <div style={s.card}><div style={s.infoTitle}>🪪 بيانات العميل</div><div style={{ marginBottom: 16 }}><label style={s.label}>الرقم المدني</label><input style={s.input} value={profile.civilId} onChange={e => updProfile("civilId", e.target.value)} placeholder="٢XXXXXXXXXXX" /></div><div onClick={() => showToast("تم رفع الملف (محاكاة)")} style={{ border: "2px dashed #d1d5db", borderRadius: 12, padding: 24, textAlign: "center", cursor: "pointer", background: "#fafbfc" }}><div style={{ fontSize: 24, marginBottom: 6 }}>🪪</div><div style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>رفع صورة البطاقة المدنية</div><div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>PDF, JPG — حد أقصى ٥ MB</div></div></div>}
          {role === "office" && <div style={s.card}><div style={s.infoTitle}>📐 بيانات المكتب</div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}><div><label style={s.label}>رخصة المزاولة</label><input style={s.input} value={profile.officeLicense} onChange={e => updProfile("officeLicense", e.target.value)} placeholder="ENG-XXXX" /></div><div><label style={s.label}>نوع الخدمة</label><select style={{ ...s.input, cursor: "pointer" }} value={profile.officeType} onChange={e => updProfile("officeType", e.target.value)}><option value="">— اختر —</option><option value="design">تصميم</option><option value="supervision">إشراف</option><option value="both">تصميم + إشراف</option></select></div></div></div>}
          {role === "contractor" && <div style={s.card}><div style={s.infoTitle}>🏗️ بيانات المقاول</div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}><div><label style={s.label}>السجل التجاري</label><input style={s.input} value={profile.commercialReg} onChange={e => updProfile("commercialReg", e.target.value)} placeholder="CR-XXXX" /></div><div><label style={s.label}>التصنيف</label><select style={{ ...s.input, cursor: "pointer" }} value={profile.classification} onChange={e => updProfile("classification", e.target.value)}><option value="">— اختر —</option><option value="1">الأولى</option><option value="2">الثانية</option><option value="3">الثالثة</option></select></div></div></div>}
          {/* Notifications */}
          <div style={s.card}>
            <div style={s.infoTitle}>🔔 الإشعارات</div>
            {[{ label: "إشعارات واتساب", icon: "💬", on: true }, { label: "تحديثات المشروع", icon: "📋", on: true }, { label: "إشعارات الدفعات", icon: "💰", on: true }, { label: "العروض الترويجية", icon: "📢", on: false }].map((n, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span>{n.icon}</span><span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{n.label}</span></div>
                <div onClick={e => { const el = e.currentTarget; const on = el.dataset.on !== "false"; el.dataset.on = on ? "false" : "true"; el.style.background = on ? "#e2e8f0" : "#10b981"; el.children[0].style.transform = on ? "translateX(0)" : "translateX(-20px)"; }} data-on={n.on ? "true" : "false"} style={{ width: 44, height: 24, borderRadius: 12, background: n.on ? "#10b981" : "#e2e8f0", cursor: "pointer", padding: 2, transition: "background .2s" }}><div style={{ width: 20, height: 20, borderRadius: 10, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.2)", transition: "transform .2s", transform: n.on ? "translateX(-20px)" : "translateX(0)" }} /></div>
              </div>
            ))}
          </div>
          {/* Change Password */}
          <div style={s.card}>
            <div style={s.infoTitle}>🔒 تغيير كلمة المرور</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div><label style={s.label}>كلمة المرور الحالية</label><input style={s.input} type="password" placeholder="••••••" /></div>
              <div><label style={s.label}>كلمة المرور الجديدة</label><input style={s.input} type="password" placeholder="٦ أحرف على الأقل" /></div>
              <div><label style={s.label}>تأكيد الجديدة</label><input style={s.input} type="password" placeholder="أعد الإدخال" /></div>
            </div>
            <button style={{ marginTop: 12, padding: "10px 24px", background: "#1e3a5f", color: "#fff", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => showToast("تم تغيير كلمة المرور بنجاح")}>تحديث كلمة المرور</button>
          </div>
          {/* Activity Log */}
          <div style={s.card}>
            <div style={s.infoTitle}>📊 سجل النشاط</div>
            {[
              { action: "تسجيل دخول", date: "اليوم " + new Date().toLocaleTimeString("ar-KW", { hour: "2-digit", minute: "2-digit" }), device: "متصفح Chrome — الكويت", icon: "🔑" },
              { action: "تعديل البيانات الشخصية", date: "أمس 3:45 م", device: "متصفح Safari — iPhone", icon: "✏️" },
              { action: "تسجيل دخول", date: "27 مارس 10:20 ص", device: "متصفح Chrome — الكويت", icon: "🔑" },
              { action: "إنشاء حساب جديد", date: "25 مارس 9:00 ص", device: "متصفح Chrome — الكويت", icon: "🆕" },
            ].map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none" }}>
                <span style={{ fontSize: 16 }}>{a.icon}</span>
                <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 600, color: "#0f172a" }}>{a.action}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>{a.device}</div></div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{a.date}</div>
              </div>
            ))}
          </div>
          <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, borderRadius: 14 }} onClick={() => { showToast("تم حفظ الإعدادات"); setPage("dashboard"); }}>حفظ التغييرات</button>
        </div>
      </div>
    );
  };

  // ══════════════════════════════════════
  // OFFICE: Dashboard
  // ══════════════════════════════════════
  const OfficeDash = () => {
    const cSigned = contractOfficeUploaded && contractClientUploaded;
    return (
    <div style={s.container}>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#92400e,#d97706)", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><div style={{ fontSize: 20, fontWeight: 700 }}>شركة الأساسات المتحدة</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>م. عبدالمجيد الهندال — آخر دخول: اليوم 9:15 صباحاً</div></div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ padding: "6px 14px", background: "rgba(255,255,255,.15)", borderRadius: 8, fontSize: 12, color: "#fff" }}>📄 KW-ENG-4521</div>
          <button style={{ padding: "8px 16px", background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 8, color: "#e2e8f0", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }} onClick={() => setPage("settings")}>⚙️</button>
        </div>
      </div>
      {/* Contract Alert */}
      {officeAccepted && !cSigned && (
        <div style={{ background: "#fffbeb", borderRadius: 14, padding: "16px 20px", border: "1px solid #fde68a", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 20 }}>📝</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 700, color: "#92400e" }}>عقد بانتظار التوقيع — {projectForm.name || "مشروع جديد"}</div><div style={{ fontSize: 11, color: "#b45309" }}>{!contractOfficeUploaded ? "ارفع نسختك من العقد الموقّع" : "بانتظار رفع نسخة العميل"}</div></div>
          <button style={{ padding: "6px 16px", background: "#92400e", color: "#fff", border: "none", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => setPage("digitalContract")}>رفع العقد ←</button>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "طلبات واردة", count: (projectSubmitted && !projectCancelled && !officeAccepted) ? 1 : 0, color: "#3b82f6", icon: "📩", target: "officeIncoming" },
          { label: "قيد التصميم", count: cSigned ? 2 : 1, color: "#f59e0b", icon: "📐", target: "officeDesign" },
          { label: "قيد الإشراف", count: 1, color: "#8b5cf6", icon: "🔍", target: "officeSupervision" },
          { label: "مشاريع مكتملة", count: 3, color: "#10b981", icon: "✅" },
        ].map((st, i) => (
          <div key={i} style={{ ...s.card, borderRight: `4px solid ${st.color}`, cursor: st.target ? "pointer" : "default", transition: "all .25s" }} onClick={() => st.target && setPage(st.target)}
            onMouseEnter={e => { if (st.target) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,.08)"; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{st.count}</div><div style={{ fontSize: 24 }}>{st.icon}</div></div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{st.label}</div>
          </div>
        ))}
      </div>
      {/* Active Projects Cards */}
      <div style={s.card}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>المشاريع الجارية</h3>
        {[
          ...(officeAccepted && cSigned ? [{ name: projectForm.name || "بناء سكني — " + (projectForm.district || "العارضية"), client: userName, type: projectType || "بناء سكني", phase: "قيد التصميم", pct: 25, color: "#f59e0b", target: "officeDesign" }] : []),
          { name: "ترميم فيلا العارضية", client: "صلاح أنصار الواوان", type: "ترميم", phase: "قيد الإشراف — التشطيبات", pct: 62, color: "#8b5cf6", target: "officeSupervision" },
          { name: "فيلا صباح الأحمد", client: "فهد المطيري", type: "بناء", phase: "اعتماد BOQ", pct: 85, color: "#10b981", target: null },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: i < 2 ? "1px solid #f1f5f9" : "none", cursor: p.target ? "pointer" : "default" }} onClick={() => p.target && setPage(p.target)}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${p.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{p.type === "ترميم" ? "🔧" : "🏠"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a", marginBottom: 2 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>{p.client} — {p.phase}</div>
              <div style={{ marginTop: 6, height: 4, background: "#f1f5f9", borderRadius: 2 }}><div style={{ width: `${p.pct}%`, height: "100%", background: p.color, borderRadius: 2 }} /></div>
            </div>
            <div style={{ textAlign: "center" }}><div style={{ fontSize: 16, fontWeight: 800, color: p.color }}>{p.pct}%</div><div style={{ fontSize: 9, color: "#94a3b8" }}>مكتمل</div></div>
          </div>
        ))}
      </div>
      {/* Activities */}
      <div style={s.card}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>آخر النشاطات</h3>
        {[
          ...(projectSubmitted && !projectCancelled && !officeAccepted ? [{ text: `طلب جديد وارد من ${userName} — ${projectForm.name || "بناء سكني"}`, time: "الآن", icon: "📩", color: "#3b82f6" }] : []),
          ...(officeAccepted && !cSigned ? [{ text: `تم قبول مشروع ${userName} — بانتظار توقيع العقد`, time: "الآن", icon: "📝", color: "#f59e0b" }] : []),
          ...(cSigned ? [{ text: `تم توقيع عقد التصميم مع ${userName} — بدء العمل`, time: "الآن", icon: "✅", color: "#10b981" }] : []),
          ...(projectCancelled ? [{ text: `تم إلغاء طلب "${projectForm.name}" من قبل العميل`, time: "الآن", icon: "🚫", color: "#dc2626" }] : []),
          { text: "ترميم فيلا العارضية — تقرير تقدم التشطيبات", time: "منذ يوم", icon: "📋", color: "#8b5cf6" },
        ].map((act, i) => (
          <div key={i} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: "1px solid #f1f5f9", alignItems: "flex-start" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `${act.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{act.icon}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 12, color: "#0f172a", lineHeight: 1.6 }}>{act.text}</div><div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>{act.time}</div></div>
          </div>
        ))}
      </div>
    </div>
  );};

  // ══════════════════════════════════════
  // OFFICE: Incoming Requests
  // ══════════════════════════════════════
  const OfficeIncoming = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>الطلبات الواردة</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>مشاريع عملاء جدد — بانتظار القبول أو الاعتذار</p>
      {projectSubmitted && !projectCancelled ? (
        <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s" }} onClick={() => setPage("officeReqDetail")}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = "#3b82f6"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>📩</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{projectForm.name || "بناء سكني جديد"}</div>
            <div style={{ fontSize: 12, color: "#64748b" }}>{userName} — {projectForm.district || "العارضية"} — {projectForm.area || "400"} م²</div>
          </div>
          <div style={s.badge("#fffbeb", "#92400e")}>جديد</div>
        </div>
      ) : projectCancelled ? (
        <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, opacity: .6 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🚫</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#94a3b8", marginBottom: 4 }}>{projectForm.name || "بناء سكني"}</div><div style={{ fontSize: 12, color: "#94a3b8" }}>ألغاه العميل — {userName}</div></div>
          <div style={s.badge("#fef2f2", "#dc2626")}>ملغي</div>
        </div>
      ) : (
        <div style={{ ...s.card, textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#64748b" }}>لا توجد طلبات واردة حالياً</div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>عندما يختار عميل مكتبكم ستظهر الطلبات هنا</div>
        </div>
      )}
    </div>
  );

  // ══════════════════════════════════════
  // OFFICE: Request Detail (with chat)
  // ══════════════════════════════════════
  const OfficeReqDetail = () => {
    const addr = [projectForm.district, projectForm.block ? `قطعة ${projectForm.block}` : "", projectForm.street ? `شارع ${projectForm.street}` : "", projectForm.house ? `منزل ${projectForm.house}` : ""].filter(Boolean).join(" — ") || "العارضية — قطعة 2";
    const liveFloors = getFloors();
    return (
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setPage("officeIncoming")}>→ العودة للطلبات الواردة</div>
        {/* Cancelled Banner */}
        {projectCancelled && (
          <div style={{ background: "#fef2f2", borderRadius: 14, padding: 20, border: "1px solid #fecaca", marginBottom: 20, textAlign: "center" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>🚫</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#dc2626", marginBottom: 4 }}>تم إلغاء هذا الطلب من قبل العميل</div>
            <div style={{ fontSize: 13, color: "#64748b" }}>العميل ألغى طلب المشروع — لا يمكن قبوله</div>
          </div>
        )}
        <div style={{ ...s.detailHeader, background: projectCancelled ? "linear-gradient(135deg,#6b7280,#9ca3af)" : "linear-gradient(135deg,#1e40af,#3b82f6)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{projectCancelled ? "🚫" : "📩"}</div>
            <div><div style={{ fontSize: 22, fontWeight: 700 }}>طلب مشروع جديد{projectCancelled ? " — ملغي" : ""}</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>بناء سكني جديد{!projectCancelled ? " — بانتظار قراركم" : ""}</div></div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <span style={s.chip}>📍 {projectForm.district || "العارضية"}</span><span style={s.chip}>📐 {projectForm.area || "400"} م²</span><span style={s.chip}>🏢 {projectForm.floors || "دورين"}</span>
          </div>
        </div>
        <div style={s.detailGrid}>
          <div style={s.infoCard}>
            <div style={s.infoTitle}>👤 بيانات العميل</div>
            {[["الاسم", userName || "صلاح أنصار الواوان"], ["الهاتف", `+965 ${phone || "9XXX XXXX"}`], ["تاريخ الطلب", "مارس 2026"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
          </div>
          <div style={s.infoCard}>
            <div style={s.infoTitle}>🏠 بيانات المشروع</div>
            {[["المشروع", projectForm.name || "بناء سكني جديد"], ["الموقع", addr], ["المساحة", `${projectForm.area || "400"} م²`], ["الأدوار", projectForm.floors || "دورين"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
          </div>
        </div>
        {/* Floor descriptions */}
        {liveFloors.length > 0 && (
          <div style={{ ...s.infoCard, marginBottom: 20 }}>
            <div style={s.infoTitle}>🏢 وصف الأدوار</div>
            {liveFloors.map((fn, i) => projectForm.floorDescriptions[fn] ? (
              <div key={fn} style={{ padding: "14px 16px", background: i % 2 === 0 ? "#f0f4ff" : "#f8fafc", borderRadius: 10, marginBottom: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: FLOOR_CLR[fn] || "#2563eb", marginBottom: 4 }}>{fn}</div>
                <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.7 }}>{projectForm.floorDescriptions[fn]}</div>
              </div>
            ) : null)}
          </div>
        )}
        {projectForm.floors === "أخرى" && projectForm.customFloors && (
          <div style={{ ...s.infoCard, marginBottom: 20 }}>
            <div style={s.infoTitle}>🏢 وصف الأدوار والاحتياجات (مخصص)</div>
            <div style={{ padding: "14px 16px", background: "#fffbeb", borderRadius: 10, border: "1px solid #fde68a" }}>
              <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.8, whiteSpace: "pre-line" }}>{projectForm.customFloors}</div>
            </div>
          </div>
        )}
        {projectForm.description && <div style={{ ...s.infoCard, marginBottom: 20 }}><div style={s.infoTitle}>📝 ملاحظات العميل</div><div style={{ fontSize: 13, color: "#334155", lineHeight: 1.8 }}>{projectForm.description}</div></div>}
        {/* Chat */}
        <div style={{ ...s.infoCard, marginBottom: 24 }}>
          <div style={s.infoTitle}>💬 الرسائل مع العميل</div>
          <div style={{ maxHeight: 300, overflowY: "auto", marginBottom: 16, padding: 4 }}>
            {messages.length === 0 && <div style={{ textAlign: "center", padding: "32px 16px", color: "#94a3b8" }}><div style={{ fontSize: 28, marginBottom: 8 }}>💬</div><div style={{ fontSize: 13 }}>لا توجد رسائل بعد</div></div>}
            {messages.map((msg, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: msg.senderRole === "office" ? "flex-start" : "flex-end", marginBottom: 12 }}>
                <div style={{ maxWidth: "75%", padding: "12px 16px", borderRadius: msg.senderRole === "office" ? "4px 16px 16px 16px" : "16px 4px 16px 16px", background: msg.senderRole === "office" ? "#92400e" : "#f0f4ff", color: msg.senderRole === "office" ? "#fff" : "#0f172a", fontSize: 13, lineHeight: 1.7 }}>{msg.text}</div>
                <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 4 }}>{msg.sender} • {msg.time}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <input style={{ ...s.input, flex: 1, margin: 0 }} placeholder="اكتب رسالتك للعميل..." value={msgInput} onChange={e => setMsgInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") sendMsg("م. عبدالمجيد الهندال", "office"); }} disabled={projectCancelled} />
            <button style={{ padding: "12px 20px", background: "linear-gradient(135deg,#92400e,#d97706)", color: "#fff", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", opacity: projectCancelled ? .4 : 1 }} onClick={() => sendMsg("م. عبدالمجيد الهندال", "office")} disabled={projectCancelled}>إرسال ←</button>
          </div>
        </div>
        {!projectCancelled && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button style={{ padding: 14, background: "linear-gradient(135deg,#065f46,#10b981)", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer" }} onClick={() => { setOfficeAccepted(true); setPage("digitalContract"); showToast("تم قبول المشروع — يجب توقيع العقد"); }}>✓ قبول المشروع</button>
            <button style={{ padding: 14, background: "#fff", color: "#64748b", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => { setPage("officeIncoming"); showToast("تم الاعتذار عن المشروع"); }}>اعتذار عن المشروع</button>
          </div>
        )}
      </div>
    );
  };

  // ══════════════════════════════════════
  // OFFICE: Design Phase
  // ══════════════════════════════════════
  const OfficeDesign = () => {
    const phases = [
      { name: "زيارة الموقع ومعاينة الأرض", status: "مكتمل", clientApproval: "معتمد",
        responsible: "م. عبدالمجيد الهندال", duration: "1-2 يوم", startDate: "1 مارس 2026", endDate: "2 مارس 2026",
        deliverables: ["تقرير معاينة الموقع", "صور الأرض والمحيط", "ملاحظات أولية على التربة والجيران"],
        notes: "تم زيارة الموقع والتقاط صور شاملة. الأرض مستوية بدون عوائق. الجيران من جهة الشمال فيلا قائمة.", clientNote: "العميل وافق على تقرير المعاينة — 3 مارس" },
      { name: "إعداد المخططات المعمارية", status: "مكتمل", clientApproval: "معتمد",
        responsible: "م. سارة الخالدي", duration: "10-15 يوم", startDate: "3 مارس 2026", endDate: "16 مارس 2026",
        deliverables: ["مخطط الموقع العام (Site Plan)", "مساقط أفقية لكل دور (Floor Plans)", "الواجهات الأربع (Elevations)", "المقاطع (Sections)"],
        notes: "تم إعداد 3 خيارات تصميم وعُرضت على العميل. العميل اختار الخيار الثاني مع تعديلات طفيفة.", clientNote: "العميل وافق على التصميم المعماري النهائي — 17 مارس" },
      { name: "إعداد المخططات الإنشائية", status: "جاري", clientApproval: "بانتظار",
        responsible: "م. عبدالله الشمري", duration: "7-10 أيام", startDate: "18 مارس 2026", endDate: "—",
        deliverables: ["مخطط الأساسات (Foundation Plan)", "مخطط الأعمدة والجسور", "مخطط الأسقف لكل دور", "جدول حديد التسليح", "تفاصيل الدرج"],
        notes: "جاري العمل — مخطط الأساسات جاهز. متبقي مخططات الأسقف والتفاصيل.", clientNote: null },
      { name: "إعداد مخططات الكهرباء والسباكة", status: "لم تبدأ", clientApproval: "لم تبدأ",
        responsible: "م. فهد العنزي", duration: "5-7 أيام", startDate: "—", endDate: "—",
        deliverables: ["مخطط التمديدات الكهربائية", "مخطط نقاط الإنارة والأفياش", "مخطط تمديدات المياه والصرف", "مخطط التكييف المركزي"],
        notes: null, clientNote: null },
      { name: "إعداد جدول الكميات (BOQ)", status: "لم تبدأ", clientApproval: "لم تبدأ",
        responsible: "م. عبدالمجيد الهندال", duration: "5-7 أيام", startDate: "—", endDate: "—",
        deliverables: ["جدول كميات مفصّل بجميع البنود", "مواصفات المواد المطلوبة", "شروط التنفيذ الفنية", "ملف المناقصة الجاهز للطرح"],
        notes: null, clientNote: null },
    ];
    const stColor = (st) => st === "مكتمل" || st === "معتمد" ? "#065f46" : st === "جاري" || st === "بانتظار" ? "#1e40af" : "#94a3b8";
    const stBg = (st) => st === "مكتمل" || st === "معتمد" ? "#ecfdf5" : st === "جاري" || st === "بانتظار" ? "#eff6ff" : "#f8fafc";
    const stDot = (st) => st === "مكتمل" || st === "معتمد" ? "#10b981" : st === "جاري" || st === "بانتظار" ? "#3b82f6" : "#cbd5e1";
    const completedCount = phases.filter(p => p.status === "مكتمل").length;
    const pct = Math.round((completedCount / phases.length) * 100);

    return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#92400e,#f59e0b)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>📐</div>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>بناء سكني جديد — {projectForm.district || "العارضية"}</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>العميل: {userName || "صلاح أنصار الواوان"} — قيد التصميم</div></div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><span style={s.chip}>📍 {projectForm.district || "العارضية"}</span><span style={s.chip}>📐 {projectForm.area || "400"} م²</span><span style={s.chip}>⚙️ قيد التصميم — {pct}%</span></div>
        <div style={{ marginTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,.7)", marginBottom: 4 }}><span>تقدم التصميم</span><span>{completedCount} من {phases.length}</span></div>
          <div style={{ height: 6, background: "rgba(255,255,255,.2)", borderRadius: 3, overflow: "hidden" }}><div style={{ width: `${pct}%`, height: "100%", background: "#fff", borderRadius: 3, transition: "width .5s" }} /></div>
        </div>
      </div>

      {/* Design Phases - Detailed */}
      <div style={s.card}>
        <div style={s.infoTitle}>📋 مراحل التصميم</div>
        {phases.map((ph, i) => (
          <div key={i} style={{ marginBottom: 16, borderRadius: 14, border: `1px solid ${ph.status === "جاري" ? "#93c5fd" : "#e8ecf1"}`, overflow: "hidden", background: ph.status === "جاري" ? "#fafcff" : "#fff" }}>
            {/* Phase Header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: ph.status === "جاري" ? "#eff6ff" : "transparent", borderBottom: "1px solid #f1f5f9" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: stBg(ph.status), color: stColor(ph.status), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{ph.status === "مكتمل" ? "✓" : i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: ph.status === "لم تبدأ" ? "#94a3b8" : "#0f172a" }}>{ph.name}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{ph.responsible} — المدة المتوقعة: {ph.duration}</div>
              </div>
              <div style={s.statusBadge(ph.status)}><div style={{ width: 6, height: 6, borderRadius: "50%", background: stDot(ph.status) }} />{ph.status}</div>
            </div>

            {/* Phase Body - Details */}
            {ph.status !== "لم تبدأ" && (
              <div style={{ padding: "14px 16px" }}>
                {/* Dates */}
                <div style={{ display: "flex", gap: 20, marginBottom: 12, fontSize: 12 }}>
                  <div><span style={{ color: "#94a3b8" }}>البداية: </span><span style={{ fontWeight: 600, color: "#0f172a" }}>{ph.startDate}</span></div>
                  <div><span style={{ color: "#94a3b8" }}>النهاية: </span><span style={{ fontWeight: 600, color: ph.endDate === "—" ? "#94a3b8" : "#0f172a" }}>{ph.endDate}</span></div>
                  <div><span style={{ color: "#94a3b8" }}>المسؤول: </span><span style={{ fontWeight: 600, color: "#1e40af" }}>{ph.responsible}</span></div>
                </div>

                {/* Deliverables */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 6 }}>📄 المخرجات:</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {ph.deliverables.map((d, di) => (
                      <span key={di} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 6, background: ph.status === "مكتمل" ? "#ecfdf5" : "#f0f4ff", color: ph.status === "مكتمل" ? "#065f46" : "#1e40af", border: `1px solid ${ph.status === "مكتمل" ? "#d1fae5" : "#dbeafe"}` }}>
                        {ph.status === "مكتمل" ? "✓ " : "○ "}{d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Office Notes */}
                {ph.notes && (
                  <div style={{ padding: "10px 14px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e8ecf1", marginBottom: 10 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 4 }}>📝 ملاحظات المكتب:</div>
                    <div style={{ fontSize: 12, color: "#334155", lineHeight: 1.7 }}>{ph.notes}</div>
                  </div>
                )}

                {/* Client Approval Status */}
                <div style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${ph.clientApproval === "معتمد" ? "#d1fae5" : ph.clientApproval === "بانتظار" ? "#fde68a" : "#e8ecf1"}`, background: ph.clientApproval === "معتمد" ? "#f0fdf4" : ph.clientApproval === "بانتظار" ? "#fffbeb" : "#f8fafc" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: ph.clientApproval === "معتمد" ? "#065f46" : ph.clientApproval === "بانتظار" ? "#92400e" : "#94a3b8" }}>
                        {ph.clientApproval === "معتمد" ? "✅ موافقة العميل" : ph.clientApproval === "بانتظار" ? "⏳ بانتظار موافقة العميل" : "— لم تُرسل للعميل بعد"}
                      </div>
                      {ph.clientNote && <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{ph.clientNote}</div>}
                    </div>
                    {ph.clientApproval === "بانتظار" && (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button style={{ padding: "5px 14px", background: "#10b981", color: "#fff", border: "none", borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: "pointer" }} onClick={() => showToast("تم اعتماد المرحلة من العميل")}>✓ موافقة</button>
                        <button style={{ padding: "5px 14px", background: "#fff", color: "#dc2626", border: "1px solid #fecaca", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer" }} onClick={() => showToast("تم طلب تعديلات من العميل")}>طلب تعديل</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Not started - minimal */}
            {ph.status === "لم تبدأ" && (
              <div style={{ padding: "10px 16px" }}>
                <div style={{ display: "flex", gap: 16, fontSize: 11, color: "#94a3b8" }}>
                  <span>المسؤول: {ph.responsible}</span>
                  <span>المدة المتوقعة: {ph.duration}</span>
                </div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 8 }}>
                  {ph.deliverables.map((d, di) => (
                    <span key={di} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: "#f1f5f9", color: "#94a3b8" }}>○ {d}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Upload Section */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📤 المستندات المرفوعة</div>
        {[
          { name: "المخططات_المعمارية_v2.pdf", size: "8.4 MB", date: "15 مارس 2026", icon: "📐", approved: true },
          { name: "المخططات_الإنشائية_v1.pdf", size: "6.2 MB", date: "18 مارس 2026", icon: "🏗️", approved: false },
        ].map((f, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", background: "#f8fafc", borderRadius: 10, border: "1px solid #e8ecf1", marginBottom: 8 }}>
            <span style={{ fontSize: 24 }}>{f.icon}</span>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{f.name}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{f.size} — {f.date}</div></div>
            <div style={s.badge(f.approved ? "#ecfdf5" : "#eff6ff", f.approved ? "#065f46" : "#1e40af")}>{f.approved ? "✓ معتمد" : "مرفوع"}</div>
          </div>
        ))}
        <div onClick={() => showToast("تم رفع الملف (محاكاة)")} style={{ border: "2px dashed #f59e0b", borderRadius: 14, padding: 28, textAlign: "center", cursor: "pointer", background: "#fffbeb", marginTop: 12 }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#d97706"; e.currentTarget.style.background = "#fef3c7"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#f59e0b"; e.currentTarget.style.background = "#fffbeb"; }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#92400e" }}>رفع جدول الكميات (BOQ)</div>
          <div style={{ fontSize: 12, color: "#b45309", marginTop: 4 }}>Excel أو PDF — هذا الملف سيُستخدم في المناقصة</div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <button style={{ padding: 16, background: "linear-gradient(135deg,#065f46,#10b981)", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer" }}
          onClick={() => { setDocsApproved(true); setPage("supervisionDecision"); showToast("تم اعتماد المستندات — يُعرض على العميل قرار الإشراف"); }}>✓ اعتماد المستندات وإرسالها للعميل</button>
        <button style={{ padding: 14, background: "#fff", color: "#0f172a", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => setPage("dashboard")}>حفظ والعودة لاحقاً</button>
      </div>
    </div>
  );};

  // ══════════════════════════════════════
  // OFFICE: Supervision
  // ══════════════════════════════════════
  const OfficeSupervision = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#5b21b6,#8b5cf6)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🔍</div>
          <div><div style={{ fontSize: 22, fontWeight: 700 }}>ترميم فيلا العارضية — إشراف</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>العميل: صلاح أنصار الواوان — المقاول: أ. بشير النصيب</div></div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><span style={s.chip}>💰 18,500 د.ك</span><span style={s.chip}>📊 ${milestoneApproved ? 72 : 62}% مكتمل</span><span style={s.chip}>🔍 التشطيبات</span></div>
      </div>
      {/* Milestones */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📋 المراحل — اعتماد الإنجاز</div>
        {[
          { name: "الهدم والتجهيز", status: "معتمد", by: "م. محمد خاجة", date: "ديسمبر 2025" },
          { name: "الأعمال الإنشائية", status: "معتمد", by: "م. محمد خاجة", date: "يناير 2026" },
          { name: "بناء الحمام التابع", status: "معتمد", by: "م. محمد خاجة", date: "يناير 2026" },
          { name: "الكهرباء والسباكة", status: "معتمد", by: "م. محمد خاجة", date: "فبراير 2026" },
          { name: "التشطيبات — غرفة الجلوس", status: "بانتظار", by: null, date: null },
          { name: "التشطيبات — الحمام", status: "لم تبدأ", by: null, date: null },
          { name: "أعمال خارجية وتسليم", status: "لم تبدأ", by: null, date: null },
        ].map((m, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: m.status === "معتمد" ? "#ecfdf5" : m.status === "بانتظار" ? "#fef3c7" : "#f8fafc", color: m.status === "معتمد" ? "#065f46" : m.status === "بانتظار" ? "#92400e" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{m.status === "معتمد" ? "✓" : i + 1}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: m.status === "لم تبدأ" ? "#94a3b8" : "#0f172a" }}>{m.name}</div>{m.by && <div style={{ fontSize: 11, color: "#94a3b8" }}>اعتمد: {m.by} — {m.date}</div>}</div>
            <div>{m.status === "بانتظار" ? (
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ padding: "6px 14px", background: "#10b981", color: "#fff", border: "none", borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: "pointer" }} onClick={() => { setMilestoneApproved(true); showToast("تم اعتماد المرحلة — سيُشعر العميل وتُفعّل الدفعة"); }}>✓ اعتماد</button>
                <button style={{ padding: "6px 14px", background: "#fff", color: "#dc2626", border: "1px solid #fecaca", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer" }} onClick={() => showToast("تم رفض المرحلة")}>✕ رفض</button>
              </div>
            ) : <div style={s.statusBadge(m.status === "معتمد" ? "مكتمل" : "لم تبدأ")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: m.status === "معتمد" ? "#10b981" : "#cbd5e1" }} />{m.status}</div>}</div>
          </div>
        ))}
      </div>
      {/* Contractor Report */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📋 تقرير تقدم المقاول — التشطيبات</div>
        <div style={{ background: "#fffbeb", borderRadius: 10, padding: 16, border: "1px solid #fde68a" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><div style={{ fontSize: 13, fontWeight: 700, color: "#92400e" }}>أ. بشير النصيب — مؤسسة عواصف</div><div style={{ fontSize: 11, color: "#94a3b8" }}>19 مارس 2026</div></div>
          <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.8, marginBottom: 12 }}>تم الانتهاء من لياسة الجدران بالكامل. تم تركيب البورسلان (80% مكتمل). أعمال الجبس بورد للسقف مكتملة. الدهان سيبدأ خلال 3 أيام.</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>نسبة الإنجاز المُبلّغة: <span style={{ fontWeight: 700, color: "#0f172a" }}>75%</span></div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            {["صورة_اللياسة.jpg", "صورة_البورسلان.jpg", "صورة_الجبس.jpg"].map((img, i) => <div key={i} style={{ padding: "8px 12px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e8ecf1", fontSize: 11, color: "#64748b" }}>🖼️ {img}</div>)}
          </div>
        </div>
      </div>
      {/* Change Order */}
      <div style={{ ...s.infoCard, marginBottom: 20 }}>
        <div style={s.infoTitle}>📝 أوامر التغيير — رأي فني مطلوب</div>
        <div style={{ borderRadius: 12, border: "1px solid #bfdbfe", background: "#eff6ff", padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: "#3b82f6", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>اختياري</span><span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>ترقية بورسلان غرفة الجلوس</span></div>
            <div style={s.badge("#fffbeb", "#92400e")}>بانتظار الموافقة</div>
          </div>
          <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 12 }}>طلب العميل ترقية البورسلان إلى إيطالي 120×120. الأثر المالي: +850 د.ك | الأثر الزمني: +2 يوم</div>
          <div style={{ marginBottom: 12 }}>
            <label style={s.label}>رأيك الفني كمكتب مشرف:</label>
            <textarea style={{ ...s.input, minHeight: 70, resize: "vertical", fontFamily: "inherit", fontSize: 13 }} placeholder="المبلغ معقول لهذا النوع. أنصح بالتأكد من توفر الكمية..." />
          </div>
          <button style={{ padding: "10px 20px", background: "#1e3a5f", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={() => showToast("تم إرسال الرأي الفني")}>إرسال الرأي الفني</button>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // NOTIFICATIONS PAGE
  // ══════════════════════════════════════
  const Notifications = () => {
    const filters = [{ k: "all", l: "الكل" }, { k: "proposal", l: "مناقصات" }, { k: "progress", l: "تقدم ومراحل" }, { k: "approval", l: "دفعات" }, { k: "change", l: "أوامر تغيير" }];
    const filtered = notifFilter === "all" ? NOTIFS : NOTIFS.filter(n => n.type === notifFilter);
    return (
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
        <div style={{ ...s.card, padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", flex: 1 }}>كل الإشعارات</span>
            {filters.map(f => <button key={f.k} onClick={() => setNotifFilter(f.k)} style={{ fontSize: 11, padding: "4px 12px", borderRadius: 8, border: `1px solid ${notifFilter === f.k ? "transparent" : "#e2e8f0"}`, background: notifFilter === f.k ? "#eff6ff" : "transparent", color: notifFilter === f.k ? "#1e40af" : "#64748b", cursor: "pointer", fontFamily: "inherit", fontWeight: notifFilter === f.k ? 600 : 400 }}>{f.l}</button>)}
            <span style={{ fontSize: 11, color: "#3b82f6", cursor: "pointer", fontWeight: 600 }} onClick={() => showToast("تم تحديد الكل كمقروء")}>تحديد الكل كمقروء</span>
          </div>
          {filtered.map(n => (
            <div key={n.id} onClick={() => n.target && setPage(n.target)} style={{ display: "flex", gap: 12, padding: "14px 20px", borderBottom: "1px solid #f1f5f9", cursor: n.target ? "pointer" : "default", borderRight: n.unread ? "3px solid #3b82f6" : "none", transition: "background .1s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: n.bg, color: n.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, flexShrink: 0 }}>{n.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: "#0f172a", lineHeight: 1.5 }}>{n.text}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: "#94a3b8" }}>{n.time}</span>
                  <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#f1f5f9", color: "#64748b" }}>{n.project}</span>
                </div>
                {n.action && <span style={{ fontSize: 11, color: "#3b82f6", fontWeight: 600, marginTop: 4, display: "inline-block" }}>{n.action} ←</span>}
              </div>
            </div>
          ))}
          <div style={{ padding: "12px 20px", textAlign: "center", borderTop: "1px solid #f1f5f9", fontSize: 11, color: "#94a3b8" }}>إعدادات الإشعارات — تحكم بكل نوع من الإعدادات</div>
        </div>
      </div>
    );
  };

  // ══════════════════════════════════════
  // SUPERVISION DECISION
  // ══════════════════════════════════════
  const SupervisionDecision = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة</div>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>هل ترغب بالإشراف الهندسي؟</h2>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24, lineHeight: 1.7 }}>المكتب انتهى من التصاميم وجدول الكميات. قبل اعتماد المستندات وطرح المناقصة، اختر هل تريد المكتب يشرف على التنفيذ.</p>
        {/* Info Card */}
        <div style={{ ...s.infoCard, marginBottom: 16 }}>
          <div style={s.infoTitle}>📌 ما هو الإشراف الهندسي؟</div>
          <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.8 }}>
            {["المكتب يزور الموقع دورياً ويتأكد من التنفيذ حسب المخططات", "يراجع تقارير المقاول فنياً قبل اعتماد المراحل والدفع", "يكشف مشاكل التنفيذ مبكراً قبل أن تصبح مكلفة", "شاهد فني محايد في حال خلاف مع المقاول"].map((t, i) => <div key={i} style={{ display: "flex", gap: 6, marginBottom: 4 }}><span style={{ color: "#10b981" }}>✓</span>{t}</div>)}
          </div>
        </div>
        <div style={{ ...s.infoCard, marginBottom: 20, border: "1px solid #fde68a", background: "#fffbeb" }}>
          <div style={s.infoTitle}>💰 كم يكلف؟</div>
          <div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.7 }}>الأتعاب تتفق عليها مباشرة مع المكتب. المعتاد في الكويت: 3% - 7% من قيمة المشروع. مثال: مشروع 50,000 د.ك = إشراف 1,500 - 3,500 د.ك.</div>
        </div>
        {/* Two Options */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <div onClick={() => setSupervisionChoice("no")} style={{ ...s.card, cursor: "pointer", border: supervisionChoice === "no" ? "2px solid #3b82f6" : "1px solid #e8ecf1", transition: "all .2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}><div style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${supervisionChoice === "no" ? "#3b82f6" : "#cbd5e1"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{supervisionChoice === "no" && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6" }} />}</div><span style={{ fontSize: 12 }}>اختر هذا</span></div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>بدون إشراف</div>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>أنت تتابع المقاول بنفسك</div>
            <div style={{ fontSize: 12, padding: "4px 8px", borderRadius: 8, background: "#f1f5f9", display: "inline-block", marginBottom: 10 }}>تكلفة إضافية: 0 د.ك</div>
            {["المكتب يعتمد المستندات فقط", "لا يراجع تقارير المقاول", "لا يزور الموقع", "أنت تعتمد المراحل بنفسك"].map((t, i) => <div key={i} style={{ display: "flex", gap: 4, fontSize: 11, color: "#94a3b8", marginBottom: 3 }}><span style={{ color: i === 0 ? "#10b981" : "#ef4444" }}>{i === 0 ? "✓" : "✕"}</span>{t}</div>)}
          </div>
          <div onClick={() => setSupervisionChoice("yes")} style={{ ...s.card, cursor: "pointer", border: supervisionChoice === "yes" ? "2px solid #3b82f6" : "1px solid #e8ecf1", transition: "all .2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}><div style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${supervisionChoice === "yes" ? "#3b82f6" : "#cbd5e1"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>{supervisionChoice === "yes" && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6" }} />}</div><span style={{ fontSize: 12 }}>اختر هذا</span></div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>مع إشراف</div>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>المكتب يراقب التنفيذ فنياً</div>
            <div style={{ fontSize: 12, padding: "4px 8px", borderRadius: 8, background: "#fffbeb", display: "inline-block", marginBottom: 10, color: "#92400e" }}>الأتعاب: تتفق مع المكتب</div>
            {["المكتب يعتمد المستندات", "يراجع تقارير المقاول فنياً", "يزور الموقع دورياً", "يعتمد المراحل قبل الدفع", "شاهد فني محايد"].map((t, i) => <div key={i} style={{ display: "flex", gap: 4, fontSize: 11, color: "#475569", marginBottom: 3 }}><span style={{ color: "#10b981" }}>✓</span>{t}</div>)}
          </div>
        </div>
        <div style={{ padding: "12px 16px", background: "#fffbeb", borderRadius: 10, border: "1px solid #fde68a", fontSize: 12, color: "#92400e", lineHeight: 1.6, marginBottom: 20 }}>المنصة لا تتقاضى أي مبلغ على خدمة الإشراف — هذا اتفاق مباشر بينك وبين المكتب الهندسي.</div>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={{ flex: 1, padding: 14, background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", color: "#64748b" }} onClick={() => setPage("dashboard")}>تخطي — سأقرر لاحقاً</button>
          <button style={{ ...s.primaryBtn, flex: 1, opacity: supervisionChoice ? 1 : .5 }} disabled={!supervisionChoice} onClick={() => { showToast(supervisionChoice === "yes" ? "تم اختيار الإشراف — جاري طرح المناقصة" : "تم اختيار التنفيذ بدون إشراف — جاري طرح المناقصة"); setPage("proposalCompare"); }}>اعتماد المستندات وطرح المناقصة ←</button>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // CHANGE ORDER FORM
  // ══════════════════════════════════════
  const ChangeOrder = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("activeDetail")}>→ العودة للمشروع</div>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>أمر تغيير #003</h2>
          <div style={s.badge("#eff6ff", "#1e40af")}>بانتظار موافقة العميل</div>
        </div>
        {/* Info */}
        <div style={s.card}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <div><div style={s.label}>مُقدّم الطلب</div><div style={{ ...s.input, background: "#f1f5f9", fontSize: 12 }}>المقاول — شركة البناء المتحد</div></div>
            <div><div style={s.label}>التاريخ</div><div style={{ ...s.input, background: "#f1f5f9", fontSize: 12 }}>15 مارس 2026</div></div>
          </div>
          <div style={{ marginBottom: 14 }}><div style={s.label}>وصف التغيير</div><div style={{ ...s.input, background: "#f1f5f9", fontSize: 12, lineHeight: 1.7 }}>أثناء الحفر اكتشفنا أن التربة تحتاج تدعيم إضافي. يجب إضافة طبقة خرسانة أساس بسماكة 30 سم إضافية.</div></div>
          <div><div style={s.label}>السبب</div><div style={{ ...s.input, background: "#f1f5f9", fontSize: 12, lineHeight: 1.7 }}>فحص التربة الأولي لم يكشف طبقة رملية على عمق 2 متر. التدعيم ضروري لسلامة الهيكل.</div></div>
        </div>
        {/* Items Table */}
        <div style={s.card}>
          <div style={s.infoTitle}>📋 البنود المتأثرة</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead><tr style={{ background: "#f8fafc" }}>{["النوع", "البند", "الوحدة", "الكمية", "السعر", "الإجمالي"].map((h, i) => <th key={i} style={{ padding: "8px 10px", textAlign: i > 2 ? "center" : "right", color: "#64748b", fontWeight: 600, borderBottom: "1px solid #e2e8f0", fontSize: 11 }}>{h}</th>)}</tr></thead>
            <tbody>{[["إضافة", "خرسانة أساس إضافية", "م³", 75, 45, 3375], ["إضافة", "حديد تسليح إضافي", "طن", 3, 280, 840], ["إضافة", "عمالة حفر وصب", "يوم", 8, 120, 960]].map(([t, d, u, q, p, total], i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "8px 10px", color: "#dc2626", fontWeight: 600 }}>{t}</td>
                <td style={{ padding: "8px 10px" }}>{d}</td><td style={{ padding: "8px 10px", textAlign: "center", color: "#64748b" }}>{u}</td>
                <td style={{ padding: "8px 10px", textAlign: "center" }}>{q}</td><td style={{ padding: "8px 10px", textAlign: "center" }}>{p} د.ك</td>
                <td style={{ padding: "8px 10px", textAlign: "center", fontWeight: 700 }}>{total.toLocaleString()} د.ك</td>
              </tr>))}</tbody>
          </table>
        </div>
        {/* Impact */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
          <div style={{ background: "#fef2f2", borderRadius: 12, padding: 16, textAlign: "center" }}><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>الأثر المالي</div><div style={{ fontSize: 20, fontWeight: 700, color: "#dc2626" }}>+ 5,175 د.ك</div></div>
          <div style={{ background: "#fef2f2", borderRadius: 12, padding: 16, textAlign: "center" }}><div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>الأثر الزمني</div><div style={{ fontSize: 20, fontWeight: 700, color: "#dc2626" }}>+ 12 يوم</div></div>
        </div>
        {/* Summary */}
        <div style={{ ...s.card, background: "#f8fafc" }}>
          {[["العقد الأصلي", "85,000 د.ك"], ["أوامر سابقة (#001+#002)", "+2,300 د.ك"], ["هذا الأمر (#003)", "+5,175 د.ك"]].map(([k, v], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 12, borderBottom: "1px solid #e8ecf1" }}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: i > 0 ? "#dc2626" : "#0f172a" }}>{v}</span></div>)}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0", borderTop: "2px solid #cbd5e1", marginTop: 6, fontSize: 14, fontWeight: 700 }}><span>إجمالي العقد المعدّل</span><span>92,475 د.ك</span></div>
        </div>
        {/* Approval Flow */}
        <div style={s.card}>
          <div style={s.infoTitle}>🔄 مسار الموافقات</div>
          {[
            { name: "المقاول — شركة البناء المتحد", status: "أنشأ الطلب وسعّره — 15 مارس", tag: "تم", tagBg: "#ecfdf5", tagC: "#065f46" },
            { name: "المكتب الهندسي — مكتب الديار", status: "وافق فنياً: التدعيم ضروري — التسعير معقول", tag: "وافق فنياً", tagBg: "#ecfdf5", tagC: "#065f46" },
            { name: `العميل — ${userName || "سالم"}`, status: "بانتظار الموافقة المالية", tag: "بانتظار", tagBg: "#fffbeb", tagC: "#92400e" },
          ].map((st, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: i < 2 ? "1px solid #f1f5f9" : "none", alignItems: "center" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: i === 2 ? "#eff6ff" : "#ecfdf5", color: i === 2 ? "#1e40af" : "#065f46", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{["م", "هـ", "ع"][i]}</div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 600, color: "#0f172a" }}>{st.name}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{st.status}</div></div>
              <div style={s.badge(st.tagBg, st.tagC)}>{st.tag}</div>
            </div>
          ))}
        </div>
        {/* Actions */}
        <div style={{ display: "flex", gap: 12 }}>
          <button style={{ flex: 1, padding: 14, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, fontSize: 14, fontWeight: 600, color: "#dc2626", cursor: "pointer", fontFamily: "inherit" }} onClick={() => { showToast("تم رفض أمر التغيير"); setPage("activeDetail"); }}>رفض التغيير</button>
          <button style={{ ...s.primaryBtn, flex: 2, background: "linear-gradient(135deg,#065f46,#10b981)" }} onClick={() => { showToast("تم اعتماد أمر التغيير"); setPage("activeDetail"); }}>موافقة والتنفيذ ✓</button>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════
  // PROPOSAL COMPARISON (Scalable)
  // ══════════════════════════════════════
  const ProposalCompare = () => {
    const excClass = (n) => n === 0 ? ["#ecfdf5", "#065f46"] : n <= 2 ? ["#fffbeb", "#92400e"] : ["#fef2f2", "#dc2626"];
    const excLabel = (n) => n === 0 ? "لا استثناءات" : n === 1 ? "استثناء واحد" : `${n} استثناءات`;
    const toggleC = (id) => setSelectedContractors(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.size < 4 && n.add(id); return n; });
    const selArr = allProposals.filter(c => selectedContractors.has(c.id));
    const myProposal = contractorProposalSubmitted ? { id: 99, name: userName || "عرضك", type: "مقاول جديد", exp: 0, price: myBoqTotal > 0 ? myBoqTotal : 42500, sqm: myBoqTotal > 0 ? Math.round(myBoqTotal / 250) : 170, dur: 90, exc: "—", excN: 0, guar: "12 شهر", guarM: 12, adv: "10%", advN: myBoqTotal > 0 ? Math.round(myBoqTotal * 0.1) : 4250, meth: "عرض مقدّم عبر المنصة", sched: "10% مقدم / 25% هيكل / 25% بناء / 25% تشطيب / 15% تسليم", notes: "عرض مقدّم من " + (userName || "المقاول"), startDate: "خلال أسبوع", boq: BOQ_ITEMS.map((_, bi) => boqPrices[String(bi + 1)] || 0), isMyProposal: true } : null;
    const allProposals = myProposal ? [...CONTRACTORS_PROPOSALS, myProposal] : CONTRACTORS_PROPOSALS;
    const sorted = [...allProposals].sort((a, b) => compSort === "price" ? a.price - b.price : compSort === "duration" ? a.dur - b.dur : compSort === "exceptions" ? a.excN - b.excN : b.guarM - a.guarM);
    const minPrice = Math.min(...allProposals.map(c => c.price));
    const maxPrice = Math.max(...allProposals.map(c => c.price));
    const minDur = Math.min(...allProposals.map(c => c.dur));
    const maxExc = Math.max(...allProposals.map(c => c.excN));
    return (
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>مقارنة العروض — {projectForm.name || "المشروع"}</h2>
          <div style={s.badge("#eff6ff", "#1e40af")}>{allProposals.length} عروض</div>
        </div>
        {/* Phase Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #e2e8f0", marginBottom: 0 }}>
          {[{ k: 1, l: "ملخص العروض", c: allProposals.length }, { k: 2, l: "مقارنة تفصيلية", c: selectedContractors.size }].map(t => (
            <div key={t.k} onClick={() => setCompPhase(t.k)} style={{ padding: "12px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer", borderBottom: `2px solid ${compPhase === t.k ? "#3b82f6" : "transparent"}`, color: compPhase === t.k ? "#0f172a" : "#94a3b8", transition: "all .15s" }}>{t.l} <span style={{ fontSize: 11, padding: "1px 6px", borderRadius: 10, background: "#f1f5f9" }}>{t.c}</span></div>
          ))}
        </div>
        {/* Phase 1: Cards with Sort */}
        {compPhase === 1 && (
          <div>
            {/* Sort Bar */}
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", background: "#f8fafc", borderRadius: "0 0 12px 12px", marginBottom: 12 }}>
              <span style={{ fontSize: 12, color: "#64748b" }}>ترتيب حسب:</span>
              {[{ k: "price", l: "السعر" }, { k: "duration", l: "المدة" }, { k: "exceptions", l: "الاستثناءات" }, { k: "guarantee", l: "الضمان" }].map(sb => (
                <button key={sb.k} onClick={() => setCompSort(sb.k)} style={{ fontSize: 11, padding: "4px 12px", borderRadius: 8, border: `1px solid ${compSort === sb.k ? "transparent" : "#e2e8f0"}`, background: compSort === sb.k ? "#eff6ff" : "#fff", color: compSort === sb.k ? "#1e40af" : "#64748b", cursor: "pointer", fontFamily: "inherit", fontWeight: compSort === sb.k ? 600 : 400 }}>{sb.l}</button>
              ))}
              <div style={{ marginRight: "auto" }} />
              <span style={{ fontSize: 11, color: "#3b82f6" }}>{selectedContractors.size === 0 ? "اختر 2-4 للمقارنة" : `${selectedContractors.size} مختار`}</span>
              {selectedContractors.size >= 2 && <button onClick={() => setCompPhase(2)} style={{ padding: "5px 16px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>مقارنة ←</button>}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 12 }}>
              {sorted.map(c => (
                <div key={c.id} onClick={() => toggleC(c.id)} style={{ ...s.card, cursor: "pointer", border: selectedContractors.has(c.id) ? "2px solid #3b82f6" : c.isMyProposal ? "2px solid #10b981" : "1px solid #e8ecf1", position: "relative", transition: "all .15s", borderTop: c.isMyProposal ? "3px solid #10b981" : undefined }}>
                  {c.isMyProposal && <div style={{ position: "absolute", top: -1, right: 12, background: "#10b981", color: "#fff", padding: "2px 10px", borderRadius: "0 0 6px 6px", fontSize: 9, fontWeight: 700 }}>عرض المقاول الجديد</div>}
                  {selectedContractors.has(c.id) && <div style={{ position: "absolute", top: 8, left: 8, width: 20, height: 20, borderRadius: "50%", background: "#3b82f6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>✓</div>}
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 2 }}>{c.name}</div>
                  <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 10 }}>{c.type} • {c.exp} سنة</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: c.price === minPrice ? "#065f46" : c.price === maxPrice ? "#dc2626" : "#0f172a", marginBottom: 8 }}>
                    {c.price.toLocaleString()} <span style={{ fontSize: 11, fontWeight: 400, color: "#94a3b8" }}>د.ك</span>
                    {c.price === minPrice && <span style={{ fontSize: 9, background: "#ecfdf5", color: "#065f46", padding: "1px 6px", borderRadius: 4, marginRight: 4 }}>الأقل</span>}
                  </div>
                  {[["المدة", `${c.dur} يوم`, c.dur === minDur ? "#065f46" : null], ["المقدم", c.adv, null], ["الضمان", c.guar.split(" ").slice(0, 2).join(" "), null]].map(([k, v, clr], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", fontSize: 11 }}><span style={{ color: "#94a3b8" }}>{k}</span><span style={{ fontWeight: 600, color: clr || "#0f172a" }}>{v}</span></div>)}
                  <div style={{ ...s.badge(...excClass(c.excN)), marginTop: 6, fontSize: 10 }}>{excLabel(c.excN)}{c.excN === maxExc && c.excN > 0 ? " ⚠️" : ""}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, fontSize: 11, color: "#92400e", padding: "10px 14px", background: "#fffbeb", borderRadius: 8, textAlign: "center" }}>المنصة تعرض البيانات فقط — لا ترتّب ولا توصي. الترتيب لتسهيل القراءة وليس تقييماً.</div>
          </div>
        )}
        {/* Phase 2: Comprehensive Detail Comparison */}
        {compPhase === 2 && (
          <div style={{ overflowX: "auto", marginTop: 16 }}>
            {selArr.length < 2 ? <div style={{ textAlign: "center", padding: 40, color: "#94a3b8" }}>اختر 2-4 عروض من الملخص أولاً</div> : (() => {
              const minP = Math.min(...selArr.map(c => c.price)); const maxP = Math.max(...selArr.map(c => c.price));
              const minD = Math.min(...selArr.map(c => c.dur)); const maxD = Math.max(...selArr.map(c => c.dur));
              const valColor = (v, min, max, lower) => v === (lower ? min : max) ? "#065f46" : v === (lower ? max : min) ? "#dc2626" : "#0f172a";
              const valBg = (v, min, max, lower) => v === (lower ? min : max) ? "#f0fdf4" : v === (lower ? max : min) ? "#fef2f2" : "transparent";
              const thS = { padding: "10px 12px", textAlign: "center", minWidth: 150, borderBottom: "2px solid #e2e8f0", position: "sticky", top: 0, background: "#fff", zIndex: 1 };
              const lbS = { padding: "8px 12px", color: "#64748b", fontWeight: 600, fontSize: 11, background: "#f8fafc", minWidth: 110 };
              const secS = (bg) => ({ padding: "8px 12px", fontWeight: 700, fontSize: 11, background: bg || "#f1f5f9" });
              return (
              <div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, minWidth: 550 }}>
                <thead><tr><th style={{ ...thS, textAlign: "right" }}>معيار التقييم</th>{selArr.map(c => <th key={c.id} style={thS}><div style={{ fontSize: 14, fontWeight: 700 }}>{c.name}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>{c.type} • {c.exp} سنة خبرة</div></th>)}</tr></thead>
                <tbody>
                  {/* Financial */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#eff6ff")}>💰 المعلومات المالية</td></tr>
                  <tr><td style={lbS}>السعر الإجمالي</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", background: valBg(c.price, minP, maxP, true) }}><span style={{ fontSize: 16, fontWeight: 700, color: valColor(c.price, minP, maxP, true) }}>{c.price.toLocaleString()} د.ك</span>{c.price === minP && <div style={{ fontSize: 9, color: "#065f46", fontWeight: 600, marginTop: 2 }}>✓ الأقل</div>}</td>)}</tr>
                  <tr><td style={lbS}>سعر المتر المربع</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center" }}>{c.sqm} د.ك/م²</td>)}</tr>

                  {/* Duration */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#f0fdf4")}>⏱️ المدة والتنفيذ</td></tr>
                  <tr><td style={lbS}>مدة التنفيذ</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", background: valBg(c.dur, minD, maxD, true) }}><span style={{ fontWeight: 700, color: valColor(c.dur, minD, maxD, true) }}>{c.dur} يوم</span>{c.dur === minD && <div style={{ fontSize: 9, color: "#065f46", marginTop: 2 }}>✓ الأسرع</div>}</td>)}</tr>
                  <tr><td style={lbS}>تاريخ البدء</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontSize: 11 }}>{c.startDate || "—"}</td>)}</tr>
                  <tr><td style={lbS}>منهجية التنفيذ</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#475569", lineHeight: 1.6 }}>{c.meth}</td>)}</tr>

                  {/* Exceptions */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#fef2f2")}>⚠️ الاستثناءات — ما لم يشمله العرض (الأخطر)</td></tr>
                  <tr style={{ background: "#fef2f2" }}><td style={{ ...lbS, color: "#dc2626", background: "#fef2f2" }}>مستثنى من العرض</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#dc2626", background: "#fef2f2", lineHeight: 1.6 }}>{c.exc}</td>)}</tr>
                  <tr><td style={lbS}>عدد الاستثناءات</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center" }}><span style={{ ...s.badge(...excClass(c.excN)), fontSize: 11 }}>{excLabel(c.excN)}</span></td>)}</tr>

                  {/* Guarantees */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#f0fdf4")}>🛡️ الضمانات</td></tr>
                  <tr><td style={lbS}>مدة وتغطية الضمان</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#065f46", lineHeight: 1.6 }}>{c.guar}</td>)}</tr>

                  {/* Payment */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#fffbeb")}>💳 جدول الدفع المقترح</td></tr>
                  <tr><td style={lbS}>الدفعات</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontSize: 10, color: "#64748b", lineHeight: 1.8 }}>{c.sched.split(" / ").map((s2, si) => <div key={si}>{s2}</div>)}</td>)}</tr>
                  <tr><td style={lbS}>الدفعة المقدمة</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center" }}><span style={{ ...s.badge(...excClass(c.advN > 8000 ? 4 : c.advN > 5000 ? 2 : 0)), fontSize: 11 }}>{c.adv} — {c.advN.toLocaleString()} د.ك</span></td>)}</tr>

                  {/* BOQ Pricing */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#f0f4ff")}>📊 تسعير جدول الكميات (BOQ) — مقارنة بند ببند</td></tr>
                  <tr style={{ background: "#f8fafc" }}><td style={{ padding: "6px 12px", fontSize: 10, fontWeight: 600, color: "#64748b" }}>البند (الوحدة × الكمية)</td>{selArr.map(c => <td key={c.id} style={{ padding: "6px 12px", textAlign: "center", fontSize: 10, fontWeight: 600, color: "#64748b" }}>سعر الوحدة → الإجمالي</td>)}</tr>
                  {BOQ_ITEMS.map((item, bi) => {
                    const prices = selArr.map(c => c.boq[bi]);
                    const minBP = Math.min(...prices); const maxBP = Math.max(...prices);
                    return (
                    <tr key={bi} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "6px 12px", fontSize: 11, color: "#0f172a" }}><span style={{ fontWeight: 600 }}>{item.desc}</span> <span style={{ color: "#94a3b8" }}>({item.unit} × {item.qty})</span></td>
                      {selArr.map(c => {
                        const up = c.boq[bi]; const total = up * item.qty;
                        return <td key={c.id} style={{ padding: "6px 12px", textAlign: "center", fontSize: 11, background: up === minBP ? "#f0fdf410" : up === maxBP ? "#fef2f210" : "transparent" }}>
                          <span style={{ color: up === minBP ? "#065f46" : up === maxBP ? "#dc2626" : "#0f172a", fontWeight: 600 }}>{up} د.ك</span>
                          <span style={{ color: "#94a3b8", marginRight: 4 }}> → {total.toLocaleString()} د.ك</span>
                        </td>;
                      })}
                    </tr>);
                  })}
                  <tr style={{ background: "#f0f4ff", borderTop: "2px solid #3b82f6" }}><td style={{ padding: "10px 12px", fontWeight: 800, fontSize: 12, color: "#1e40af" }}>مجموع BOQ</td>{selArr.map(c => {
                    const boqTotal = BOQ_ITEMS.reduce((sum, item, bi) => sum + (c.boq[bi] * item.qty), 0);
                    return <td key={c.id} style={{ padding: "10px 12px", textAlign: "center", fontWeight: 800, fontSize: 13, color: "#1e40af" }}>{boqTotal.toLocaleString()} د.ك</td>;
                  })}</tr>

                  {/* Notes */}
                  <tr><td colSpan={selArr.length + 1} style={secS()}>📝 ملاحظات المقاول</td></tr>
                  <tr><td style={lbS}>ملاحظات</td>{selArr.map(c => <td key={c.id} style={{ padding: "8px 12px", textAlign: "center", fontSize: 11, color: "#475569", lineHeight: 1.6 }}>{c.notes}</td>)}</tr>

                  {/* Selection */}
                  <tr><td colSpan={selArr.length + 1} style={secS("#eff6ff")}>✅ اختيار المقاول</td></tr>
                  <tr><td style={lbS}>اعتماد</td>{selArr.map(c => <td key={c.id} style={{ padding: "12px", textAlign: "center" }}><button style={{ padding: "8px 20px", background: "linear-gradient(135deg,#1e3a5f,#3b82f6)", color: "#fff", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }} onClick={() => { setChosenContractor(c); setContractorAwarded(true); showToast(`تم اعتماد عرض ${c.name} — يجب توقيع عقد التنفيذ`); setPage("executionContract"); }}>اعتماد العرض والترسية</button></td>)}</tr>
                </tbody>
              </table>
              <div style={{ marginTop: 12, fontSize: 11, color: "#92400e", padding: "10px 14px", background: "#fffbeb", borderRadius: 8, textAlign: "center" }}>المنصة تعرض البيانات فقط — لا ترتّب ولا تصنّف ولا توصي. القرار لك. الألوان لتسهيل القراءة فقط (🟢 الأقل/الأفضل — 🔴 الأعلى/الأكثر).</div>
              </div>);
            })()}
          </div>
        )}
      </div>
    );
  };

  // ══════════════════════════════════════
  // DIGITAL CONTRACT (Client ↔ Office)
  // ══════════════════════════════════════
  const DigitalContract = () => {
    const o = selectedOffice;
    const bothUploaded = contractOfficeUploaded && contractClientUploaded;
    return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("timeline")}>→ العودة لمسار المشروع</div>
      <div style={{ maxWidth: 650, margin: "0 auto" }}>
        <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#1e3a5f,#0f172a)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>📝</div>
            <div><div style={{ fontSize: 22, fontWeight: 700 }}>عقد التصميم والإشراف الهندسي</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>{projectForm.name || "المشروع"} — {o?.name || "المكتب الهندسي"}</div></div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <span style={s.chip}>📐 {o?.name}</span>
            <span style={s.chip}>👤 {userName}</span>
            <span style={s.chip}>{bothUploaded ? "✅ العقد ساري" : "⏳ بانتظار التوقيع"}</span>
          </div>
        </div>

        {/* Important Notice */}
        <div style={{ background: "#fffbeb", borderRadius: 14, padding: "18px 22px", border: "1px solid #fde68a", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div style={{ fontSize: 22, flexShrink: 0 }}>⚠️</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#92400e", marginBottom: 4 }}>يجب زيارة المكتب الهندسي لتوقيع العقد</div>
            <div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.7 }}>العقد يُوقّع ورقياً بين العميل والمكتب الهندسي. بعد التوقيع، يرفع كل طرف نسخته الموقّعة على المنصة لبدء مرحلة التصميم.</div>
          </div>
        </div>

        {/* Contract Scope */}
        <div style={s.card}>
          <div style={s.infoTitle}>📋 نطاق العقد</div>
          <div style={s.detailGrid}>
            <div style={s.infoCard}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>👤 العميل</div>
              {[["الاسم", userName || "صلاح أنصار الواوان"], ["الهاتف", `+965 ${phone || "9XXX XXXX"}`], ["المشروع", projectForm.name || "بناء سكني"], ["الموقع", projectForm.district || "العارضية"], ["المساحة", (projectForm.area || "400") + " م²"]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
            </div>
            <div style={s.infoCard}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>📐 المكتب الهندسي</div>
              {[["الاسم", o?.name || "—"], ["الترخيص", o?.license || "—"], ["الموقع", o?.location || "—"], ["الخبرة", o?.experience || "—"], ["التقييم", `⭐ ${o?.rating || "—"}`]].map(([k, v], i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600, color: "#0f172a" }}>{v}</span></div>)}
            </div>
          </div>
        </div>

        {/* Services Covered */}
        <div style={s.card}>
          <div style={s.infoTitle}>🔧 الخدمات المشمولة بالعقد</div>
          {[
            { service: "التصميم المعماري", desc: "إعداد المخططات المعمارية (مساقط + واجهات + مقاطع)", included: true },
            { service: "التصميم الإنشائي", desc: "إعداد المخططات الإنشائية (أساسات + أعمدة + أسقف)", included: true },
            { service: "مخططات الكهرباء والسباكة", desc: "تمديدات كهرباء + إنارة + مياه + صرف + تكييف", included: true },
            { service: "جدول الكميات (BOQ)", desc: "جدول كميات مفصّل + مواصفات المواد + شروط المناقصة", included: true },
            { service: "رخص البلدية", desc: "استخراج رخصة البناء من البلدية", included: o?.services?.includes("رخص البلدية") },
            { service: "الإشراف الهندسي", desc: "إشراف على التنفيذ — يُحدد لاحقاً بعد انتهاء التصاميم", included: null },
          ].map((sv, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < 5 ? "1px solid #f1f5f9" : "none" }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: sv.included === true ? "#ecfdf5" : sv.included === false ? "#fef2f2" : "#f1f5f9", color: sv.included === true ? "#065f46" : sv.included === false ? "#dc2626" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{sv.included === true ? "✓" : sv.included === false ? "✕" : "?"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: sv.included === false ? "#94a3b8" : "#0f172a" }}>{sv.service}</div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{sv.desc}</div>
              </div>
              <div style={s.badge(sv.included === true ? "#ecfdf5" : sv.included === false ? "#fef2f2" : "#f1f5f9", sv.included === true ? "#065f46" : sv.included === false ? "#dc2626" : "#94a3b8")}>{sv.included === true ? "مشمول" : sv.included === false ? "غير مشمول" : "يُحدد لاحقاً"}</div>
            </div>
          ))}
        </div>

        {/* Fee Note */}
        <div style={{ ...s.card, border: "1px solid #fde68a", background: "#fffbeb" }}>
          <div style={s.infoTitle}>💰 أتعاب المكتب الهندسي</div>
          <div style={{ fontSize: 13, color: "#92400e", lineHeight: 1.8 }}>
            أتعاب التصميم والإشراف تُتفق عليها مباشرة بين العميل والمكتب الهندسي خارج المنصة. المعتاد في الكويت:
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
            <div style={{ padding: "12px 14px", background: "#fff", borderRadius: 10, border: "1px solid #fde68a", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 2 }}>أتعاب التصميم</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#92400e" }}>3% - 5%</div>
              <div style={{ fontSize: 10, color: "#94a3b8" }}>من قيمة المشروع المقدّرة</div>
            </div>
            <div style={{ padding: "12px 14px", background: "#fff", borderRadius: 10, border: "1px solid #fde68a", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 2 }}>أتعاب الإشراف</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#92400e" }}>3% - 7%</div>
              <div style={{ fontSize: 10, color: "#94a3b8" }}>إذا تم اختيار الإشراف لاحقاً</div>
            </div>
          </div>
          <div style={{ marginTop: 10, fontSize: 11, color: "#b45309", textAlign: "center" }}>المنصة لا تتقاضى أي نسبة — الأتعاب اتفاق مباشر بين الطرفين</div>
        </div>

        {/* Upload Steps */}
        <div style={s.card}>
          <div style={s.infoTitle}>📤 رفع العقد الموقّع</div>
          <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7, marginBottom: 16 }}>بعد التوقيع عند المكتب الهندسي، يرفع كل طرف نسخته. لا يبدأ التصميم إلا بعد رفع النسختين.</div>

          {/* Office Upload */}
          <div style={{ padding: 16, borderRadius: 12, border: `1.5px solid ${contractOfficeUploaded ? "#bbf7d0" : "#e2e8f0"}`, background: contractOfficeUploaded ? "#f0fdf4" : "#fff", marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: contractOfficeUploaded ? "#10b981" : "#f1f5f9", color: contractOfficeUploaded ? "#fff" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>{contractOfficeUploaded ? "✓" : "1"}</div>
                <div><div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>نسخة المكتب الهندسي</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{o?.name}</div></div>
              </div>
              <div style={s.badge(contractOfficeUploaded ? "#ecfdf5" : "#fffbeb", contractOfficeUploaded ? "#065f46" : "#92400e")}>{contractOfficeUploaded ? "✓ تم الرفع" : "بانتظار"}</div>
            </div>
            {contractOfficeUploaded ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "#fff", borderRadius: 8, border: "1px solid #d1fae5" }}>
                <span style={{ fontSize: 20 }}>📄</span>
                <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 600 }}>عقد_تصميم_موقع_مكتب.pdf</div><div style={{ fontSize: 10, color: "#94a3b8" }}>2.1 MB — {new Date().toLocaleDateString("ar-KW")}</div></div>
              </div>
            ) : (
              <div onClick={() => { setContractOfficeUploaded(true); showToast("تم رفع نسخة المكتب الهندسي"); }}
                style={{ border: "2px dashed #cbd5e1", borderRadius: 10, padding: 20, textAlign: "center", cursor: "pointer", transition: "all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b82f6"; e.currentTarget.style.background = "#f0f7ff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>📎</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>رفع نسخة العقد الموقّعة من المكتب</div>
                <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>PDF أو صورة — حد أقصى 10 MB</div>
              </div>
            )}
          </div>

          {/* Client Upload */}
          <div style={{ padding: 16, borderRadius: 12, border: `1.5px solid ${contractClientUploaded ? "#bbf7d0" : "#e2e8f0"}`, background: contractClientUploaded ? "#f0fdf4" : "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: contractClientUploaded ? "#10b981" : "#f1f5f9", color: contractClientUploaded ? "#fff" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>{contractClientUploaded ? "✓" : "2"}</div>
                <div><div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>نسخة العميل</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{userName}</div></div>
              </div>
              <div style={s.badge(contractClientUploaded ? "#ecfdf5" : "#fffbeb", contractClientUploaded ? "#065f46" : "#92400e")}>{contractClientUploaded ? "✓ تم الرفع" : "بانتظار"}</div>
            </div>
            {contractClientUploaded ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "#fff", borderRadius: 8, border: "1px solid #d1fae5" }}>
                <span style={{ fontSize: 20 }}>📄</span>
                <div style={{ flex: 1 }}><div style={{ fontSize: 12, fontWeight: 600 }}>عقد_تصميم_موقع_عميل.pdf</div><div style={{ fontSize: 10, color: "#94a3b8" }}>1.8 MB — {new Date().toLocaleDateString("ar-KW")}</div></div>
              </div>
            ) : (
              <div onClick={() => { setContractClientUploaded(true); showToast("تم رفع نسختك من العقد"); }}
                style={{ border: "2px dashed #cbd5e1", borderRadius: 10, padding: 20, textAlign: "center", cursor: "pointer", transition: "all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#10b981"; e.currentTarget.style.background = "#f0fdf4"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>📎</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>رفع نسختك من العقد الموقّع</div>
                <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>PDF أو صورة — حد أقصى 10 MB</div>
              </div>
            )}
          </div>
        </div>

        {/* Success */}
        {bothUploaded && (
          <div style={{ background: "#f0fdf4", borderRadius: 14, padding: "18px 22px", border: "1px solid #bbf7d0", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 28 }}>🎉</div>
            <div><div style={{ fontSize: 16, fontWeight: 700, color: "#065f46" }}>العقد ساري — المكتب يبدأ التصميم!</div><div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>تم رفع النسختين الموقّعتين. يمكن للمكتب بدء العمل على التصاميم.</div></div>
          </div>
        )}

        <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, borderRadius: 14, opacity: bothUploaded ? 1 : .4 }}
          disabled={!bothUploaded}
          onClick={() => { showToast("تم تفعيل العقد — المكتب يبدأ التصميم!"); setPage("timeline"); }}>
          {bothUploaded ? "تفعيل العقد والانتقال لمرحلة التصميم ←" : "بانتظار رفع النسختين لتفعيل العقد"}
        </button>

        {!bothUploaded && (
          <div style={{ marginTop: 12, padding: "12px 16px", background: "#eff6ff", borderRadius: 10, fontSize: 12, color: "#1e40af", textAlign: "center", lineHeight: 1.6 }}>
            📍 عنوان المكتب: {o?.location || "حولي"} — تواصل مع المكتب لتحديد موعد التوقيع
          </div>
        )}
      </div>
    </div>
  );};

  // ══════════════════════════════════════
  // CONTRACTOR: Dashboard (Full)
  // ══════════════════════════════════════
  // ══════════════════════════════════════
  // CONTRACTOR: Dashboard (Connected)
  // ══════════════════════════════════════
  const hasTender = docsApproved && projectSubmitted && !projectCancelled;
  const hasDirectProject = selectedPath === "direct" && projectSubmitted && !projectCancelled && directStep >= 3;
  const execSigned = execContractUploaded.office && execContractUploaded.client && execContractUploaded.contractor;
  const myBoqTotal = BOQ_ITEMS.reduce((sum, item, bi) => sum + ((boqPrices[String(bi + 1)] || 0) * item.qty), 0);
  const ContractorDash = () => (
    <div style={s.container}>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#92400e,#f59e0b)", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><div style={{ fontSize: 20, fontWeight: 700 }}>{userName || "مؤسسة البناء الذهبي"}</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>مقاول معتمد — {curAccount?.reg || "KW-CON-8834"}</div></div>
        <button style={{ padding: "8px 16px", background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 8, color: "#e2e8f0", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }} onClick={() => setPage("settings")}>⚙️</button>
      </div>
      {contractorAwarded && !execSigned && (
        <div style={{ background: "#f0fdf4", borderRadius: 14, padding: "18px 22px", border: "1px solid #bbf7d0", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 28 }}>🎉</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#065f46" }}>مبروك! تم اعتماد عرضك — {projectForm.name || "مشروع جديد"}</div><div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>الخطوة التالية: توقيع عقد التنفيذ</div></div>
          <button style={{ padding: "8px 18px", background: "#065f46", color: "#fff", border: "none", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => setPage("executionContract")}>توقيع العقد ←</button>
        </div>
      )}
      {execSigned && (
        <div style={{ background: "#eff6ff", borderRadius: 14, padding: "16px 20px", border: "1px solid #bfdbfe", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 22 }}>🏗️</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 700, color: "#1e40af" }}>مشروع جاري — {projectForm.name || "بناء سكني"}</div><div style={{ fontSize: 11, color: "#475569" }}>العقد ساري — يمكنك بدء التنفيذ</div></div>
          <button style={{ padding: "6px 16px", background: "#1e40af", color: "#fff", border: "none", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => setPage("contractorExecution")}>متابعة ←</button>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "طلبات جديدة", count: (hasTender && !contractorProposalSubmitted ? 1 : 0) + (hasDirectProject && directStep < 7 ? 1 : 0) + 3, color: "#3b82f6", icon: "📩", target: "contractorTenders" },
          { label: "عروض مقدّمة", count: contractorProposalSubmitted ? 3 : 2, color: "#f59e0b", icon: "📋", target: contractorProposalSubmitted ? "contractorMyProposals" : null },
          { label: "مشاريع جارية", count: (execSigned ? 1 : 0) + (hasDirectProject && directStep === 9 && !projectDelivered ? 1 : 0) + 1, color: "#8b5cf6", icon: "🏗️", target: hasDirectProject && directStep === 9 && !projectDelivered ? "directFlow" : execSigned ? "contractorExecution" : null },
          { label: "مشاريع مكتملة", count: 5 + (projectDelivered ? 1 : 0), color: "#10b981", icon: "✅" },
        ].map((st, i) => (
          <div key={i} style={{ ...s.card, borderRight: `4px solid ${st.color}`, cursor: st.target ? "pointer" : "default", transition: "all .25s" }} onClick={() => st.target && setPage(st.target)}
            onMouseEnter={e => { if (st.target) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,.08)"; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{st.count}</div><div style={{ fontSize: 24 }}>{st.icon}</div></div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{st.label}</div>
          </div>
        ))}
      </div>
      <div style={s.card}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>آخر المستجدات</h3>
        {hasDirectProject && directStep >= 3 && directStep < 9 && (
          <div onClick={() => setPage("directFlow")} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#fffbeb", borderRadius: 10, border: "2px solid #fde68a", marginBottom: 8, cursor: "pointer" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#f59e0b,#92400e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#fff" }}>{directProjectScope === "structure" ? "🔨" : directProjectScope === "renovation" ? "🔧" : "🎨"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}><span style={{ fontSize: 14, fontWeight: 700, color: "#92400e" }}>{projectForm.name || "مشروع مباشر"} — طلب مباشر!</span><span style={{ background: "#f59e0b", color: "#0f172a", padding: "1px 6px", borderRadius: 4, fontSize: 9, fontWeight: 700 }}>مباشر</span></div>
              <div style={{ fontSize: 12, color: "#475569" }}>{accounts.find(a => a.role === "client")?.name || "عميل"} — {projectForm.district || "—"} — {directProjectScope === "structure" ? "بناء متقطع" : directProjectScope === "renovation" ? "ترميم" : "تشطيبات"}</div>
              <div style={{ fontSize: 11, color: "#92400e", marginTop: 4 }}>{!directContractorAccepted ? "📩 طلب جديد — بانتظار قبولك" : directStep === 3 ? "⏳ قبلت — أعد BOQ" : directStep === 4 ? "📋 العميل يراجع BOQ" : directStep === 5 ? "⏳ بانتظار التسعير منك" : directStep === 6 ? "💰 العميل يراجع السعر" : directStep === 7 ? "📝 بانتظار توقيع العقد" : "🔍 المنصة تتحقق"}</div>
            </div>
            <div style={s.badge("#fffbeb", "#92400e")}>{directStep <= 4 ? "BOQ" : directStep <= 6 ? "تسعير" : "عقد"}</div>
          </div>
        )}
        {hasDirectProject && directStep === 9 && (
          <div onClick={() => setPage("directFlow")} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: projectDelivered ? "#f0fdf4" : "#eff6ff", borderRadius: 10, border: `1px solid ${projectDelivered ? "#bbf7d0" : "#bfdbfe"}`, marginBottom: 8, cursor: "pointer" }}>
            <div style={{ fontSize: 18 }}>{projectDelivered ? "🎉" : "🏗️"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: projectDelivered ? "#065f46" : "#1e40af" }}>{projectForm.name} — {projectDelivered ? "مكتمل!" : "قيد التنفيذ"}</div>
              <div style={{ fontSize: 11, color: "#475569" }}>مشروع مباشر — {execMilestones.filter(m => m.status === "مدفوعة").length}/{execMilestones.length} مراحل مكتملة</div>
              {!projectDelivered && <div style={{ marginTop: 6, height: 4, background: "#e2e8f0", borderRadius: 2 }}><div style={{ width: `${execMilestones.filter(m => m.status === "مدفوعة" || m.status === "معتمد").reduce((s, m) => s + m.pct, 0)}%`, height: "100%", background: "#3b82f6", borderRadius: 2 }} /></div>}
            </div>
            <div style={s.badge(projectDelivered ? "#ecfdf5" : "#eff6ff", projectDelivered ? "#065f46" : "#1e40af")}>{projectDelivered ? "مكتمل ✅" : "متابعة ←"}</div>
          </div>
        )}
        {hasTender && !contractorProposalSubmitted && (
          <div onClick={() => setPage("contractorProposal")} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#f0fdf4", borderRadius: 10, border: "1px solid #bbf7d0", marginBottom: 8, cursor: "pointer" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#10b981,#065f46)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#fff" }}>🆕</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 700, color: "#065f46" }}>{projectForm.name || "بناء سكني"} — مناقصة جديدة!</div><div style={{ fontSize: 12, color: "#475569" }}>{projectForm.district || "العارضية"} — {projectForm.area || "400"} م² — BOQ: 10 بنود</div></div>
            <div style={s.badge("#ecfdf5", "#065f46")}>جديدة 🔥</div>
          </div>
        )}
        {contractorProposalSubmitted && !contractorAwarded && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "#fffbeb", borderRadius: 10, border: "1px solid #fde68a", marginBottom: 8 }}>
            <div style={{ fontSize: 18 }}>⏳</div>
            <div><div style={{ fontSize: 13, fontWeight: 600, color: "#92400e" }}>{projectForm.name || "مشروع"} — عرضك قيد المراجعة</div><div style={{ fontSize: 11, color: "#b45309" }}>قدّمت عرضك بـ {myBoqTotal > 0 ? myBoqTotal.toLocaleString() : "42,500"} د.ك</div></div>
          </div>
        )}
        {[{ name: "ترميم بيت سالم", client: "سالم العبدالله", area: "250 م²", deadline: "25 مارس" }, { name: "بناء فيلا الأحمدي", client: "فهد المطيري", area: "400 م²", deadline: "30 مارس" }].map((t, i) => (
          <div key={i} onClick={() => setPage("contractorTenders")} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 1 ? "1px solid #f1f5f9" : "none", cursor: "pointer" }}>
            <div><div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{t.name}</div><div style={{ fontSize: 11, color: "#64748b" }}>{t.client} — {t.area}</div></div>
            <div style={s.badge("#fffbeb", "#92400e")}>{t.deadline}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const ContractorTenders = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة للوحة التحكم</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>المناقصات المتاحة</h2>
      <p style={{ fontSize: 14, color: "#64748b", marginBottom: 28 }}>مشاريع تنتظر عروضك</p>
      {hasTender && !contractorProposalSubmitted && (
        <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", border: "2px solid #10b981", background: "#f0fdf4" }} onClick={() => setPage("contractorProposal")}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg,#10b981,#065f46)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>🆕</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#065f46", marginBottom: 4 }}>{projectForm.name || "بناء سكني جديد"} — مناقصة جديدة!</div><div style={{ fontSize: 12, color: "#475569" }}>{projectForm.district || "العارضية"} — {projectForm.area || "400"} م² — {projectType || "بناء سكني"} — BOQ: 10 بنود</div></div>
          <div style={{ textAlign: "left" }}><div style={s.badge("#ecfdf5", "#065f46")}>جديدة 🔥</div></div>
        </div>
      )}
      {[{ name: "ترميم بيت سالم", type: "ترميم", client: "سالم العبدالله", area: "250 م²", floors: "دورين", deadline: "25 مارس", icon: "🔧" }, { name: "بناء فيلا الأحمدي", type: "بناء جديد", client: "فهد المطيري", area: "400 م²", floors: "دورين + سرداب", deadline: "30 مارس", icon: "🏠" }, { name: "ترميم شقة حولي", type: "ترميم", client: "أحمد الشمري", area: "150 م²", floors: "شقة", deadline: "1 أبريل", icon: "🔧" }].map((t, i) => (
        <div key={i} style={{ ...s.card, display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all .25s" }} onClick={() => setPage("contractorProposal")}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = "#f59e0b"; }} onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "#e8ecf1"; }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: t.type === "ترميم" ? "linear-gradient(135deg,#f59e0b,#d97706)" : "linear-gradient(135deg,#3b82f6,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0 }}>{t.icon}</div>
          <div style={{ flex: 1 }}><div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{t.name}</div><div style={{ fontSize: 12, color: "#64748b" }}>{t.client} — {t.area} — {t.floors}</div></div>
          <div style={s.badge("#fffbeb", "#92400e")}>{t.deadline}</div>
        </div>
      ))}
    </div>
  );

  const ContractorMyProposals = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 28 }}>العروض المقدّمة</h2>
      {contractorProposalSubmitted && (
        <div style={{ ...s.card, borderRight: `4px solid ${contractorAwarded ? "#10b981" : "#f59e0b"}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{projectForm.name || "بناء سكني"}</div><div style={{ fontSize: 12, color: "#64748b" }}>عرضك: {myBoqTotal > 0 ? myBoqTotal.toLocaleString() : "42,500"} د.ك</div></div>
            <div style={{ textAlign: "left" }}>
              <div style={s.badge(contractorAwarded ? "#ecfdf5" : "#fffbeb", contractorAwarded ? "#065f46" : "#92400e")}>{contractorAwarded ? "✅ مقبول!" : "⏳ قيد المراجعة"}</div>
              {contractorAwarded && <div style={{ fontSize: 11, color: "#065f46", marginTop: 6, fontWeight: 600, cursor: "pointer" }} onClick={() => setPage("executionContract")}>توقيع العقد ←</div>}
            </div>
          </div>
        </div>
      )}
      {[{ name: "ترميم بيت سالم", price: "42,500", status: "قيد المراجعة", c: "#f59e0b" }, { name: "فيلا الأحمدي", price: "95,000", status: "مرفوض", c: "#dc2626" }].map((p, i) => (
        <div key={i} style={{ ...s.card, borderRight: `4px solid ${p.c}`, opacity: p.status === "مرفوض" ? .6 : 1 }}><div style={{ display: "flex", justifyContent: "space-between" }}><div><div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 12, color: "#64748b" }}>{p.price} د.ك</div></div><div style={s.badge(p.c === "#dc2626" ? "#fef2f2" : "#fffbeb", p.c)}>{p.status}</div></div></div>
      ))}
    </div>
  );

  const ContractorProposal = () => {
    const steps = [{ n: 1, l: "العرض الأساسي" }, { n: 2, l: "تسعير البنود" }, { n: 3, l: "مراجعة وإرسال" }];
    const filledCount = BOQ_ITEMS.filter((_, bi) => boqPrices[String(bi + 1)] > 0).length;
    return (
      <div style={s.container}>
        <div style={s.backLink} onClick={() => setPage("contractorTenders")}>→ العودة للمناقصات</div>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 4, textAlign: "center" }}>تقديم عرض — {hasTender ? (projectForm.name || "بناء سكني") : "ترميم بيت سالم"}</h2>
          {hasTender && <p style={{ fontSize: 12, color: "#64748b", textAlign: "center", marginBottom: 16 }}>{projectForm.district || "العارضية"} — {projectForm.area || "400"} م²</p>}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #e2e8f0", marginBottom: 24 }}>
            {steps.map(st => (<div key={st.n} onClick={() => setProposalStep(st.n)} style={{ flex: 1, padding: "10px 8px", textAlign: "center", fontSize: 12, fontWeight: 600, cursor: "pointer", borderBottom: `2px solid ${proposalStep === st.n ? "#3b82f6" : "transparent"}`, color: proposalStep === st.n ? "#0f172a" : proposalStep > st.n ? "#10b981" : "#94a3b8" }}><span style={{ display: "inline-block", width: 20, height: 20, borderRadius: "50%", fontSize: 10, lineHeight: "20px", textAlign: "center", marginLeft: 4, background: proposalStep > st.n ? "#ecfdf5" : proposalStep === st.n ? "#eff6ff" : "#f1f5f9", color: proposalStep > st.n ? "#065f46" : proposalStep === st.n ? "#1e40af" : "#94a3b8" }}>{proposalStep > st.n ? "✓" : st.n}</span> {st.l}</div>))}
          </div>
          {proposalStep === 1 && (<div>
            <div style={s.card}><div style={s.infoTitle}>💰 المعلومات المالية والمدة</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                <div><label style={s.label}>مدة التنفيذ *</label><div style={{ display: "flex" }}><input style={{ ...s.input, borderRadius: "10px 0 0 10px", borderRight: "none" }} type="number" placeholder="90" /><span style={{ padding: "12px 14px", border: "1.5px solid #e2e8f0", borderRadius: "0 10px 10px 0", fontSize: 12, color: "#64748b", background: "#f1f5f9" }}>يوم</span></div></div>
                <div><label style={s.label}>تاريخ البدء</label><input style={s.input} placeholder="خلال أسبوع" /></div></div>
              <div style={{ marginBottom: 14 }}><label style={s.label}>منهجية التنفيذ *</label><textarea style={{ ...s.input, minHeight: 60, fontFamily: "inherit", resize: "vertical" }} placeholder="فريقين يعملون بالتوازي..." /></div></div>
            <div style={s.card}><div style={{ ...s.infoTitle, color: "#dc2626" }}>⚠️ الاستثناءات</div><textarea style={{ ...s.input, minHeight: 50, fontFamily: "inherit", resize: "vertical" }} placeholder="لا يشمل أعمال الحديقة..." /><div style={{ fontSize: 11, color: "#f59e0b", marginTop: 6 }}>يظهر بارز في شاشة المقارنة</div></div>
            <div style={s.card}><div style={s.infoTitle}>🛡️ الضمانات</div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}><div><label style={s.label}>مدة الضمان *</label><div style={{ display: "flex" }}><input style={{ ...s.input, borderRadius: "10px 0 0 10px", borderRight: "none" }} type="number" placeholder="12" /><span style={{ padding: "12px 14px", border: "1.5px solid #e2e8f0", borderRadius: "0 10px 10px 0", fontSize: 12, color: "#64748b", background: "#f1f5f9" }}>شهر</span></div></div><div><label style={s.label}>التغطية *</label><input style={s.input} placeholder="هيكل + تشطيبات + سباكة" /></div></div></div>
          </div>)}
          {proposalStep === 2 && (<div style={s.card}><div style={s.infoTitle}>📊 تسعير بنود BOQ</div>
            <div style={{ padding: "10px 14px", background: "#eff6ff", borderRadius: 8, fontSize: 12, color: "#1e40af", marginBottom: 14 }}>أدخل سعر الوحدة — المبلغ يُحسب تلقائياً</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
              <thead><tr style={{ background: "#f8fafc" }}>{["#", "البند", "الوحدة", "الكمية", "سعر الوحدة", "الإجمالي"].map((h, i) => <th key={i} style={{ padding: "6px 8px", textAlign: i > 2 ? "center" : "right", fontWeight: 600, fontSize: 10, color: "#64748b", borderBottom: "1px solid #e2e8f0" }}>{h}</th>)}</tr></thead>
              <tbody>{BOQ_ITEMS.map((item, bi) => { const key = String(bi+1); const up = boqPrices[key]||0; const total = up * item.qty; return (
                <tr key={bi} style={{ borderBottom: "1px solid #f1f5f9" }}><td style={{ padding: "6px 8px", color: "#94a3b8", fontWeight: 600 }}>{item.n}</td><td style={{ padding: "6px 8px", background: "#f8fafc" }}>{item.desc}</td><td style={{ padding: "6px 8px", textAlign: "center", color: "#64748b", background: "#f8fafc" }}>{item.unit}</td><td style={{ padding: "6px 8px", textAlign: "center", background: "#f8fafc" }}>{item.qty}</td><td style={{ padding: "6px 8px", textAlign: "center" }}><input value={boqPrices[key]||""} onChange={e => setBoqPrices(p => ({...p,[key]:parseFloat(e.target.value)||0}))} style={{ padding: "4px 6px", border: "1px solid #e2e8f0", borderRadius: 4, fontSize: 11, width: 65, textAlign: "center" }} type="number" placeholder="—" /></td><td style={{ padding: "6px 8px", textAlign: "center", fontWeight: 600, color: total > 0 ? "#0f172a" : "#94a3b8" }}>{total > 0 ? total.toLocaleString()+" د.ك" : "—"}</td></tr>);})}</tbody>
              <tfoot><tr style={{ background: "#f0f4ff", borderTop: "2px solid #3b82f6" }}><td colSpan={5} style={{ padding: "10px 8px", fontWeight: 700, fontSize: 12 }}>مجموع ({filledCount}/10)</td><td style={{ padding: "10px 8px", textAlign: "center", fontWeight: 800, fontSize: 13, color: myBoqTotal > 0 ? "#1e40af" : "#94a3b8" }}>{myBoqTotal > 0 ? myBoqTotal.toLocaleString()+" د.ك" : "—"}</td></tr></tfoot>
            </table>
          </div>)}
          {proposalStep === 3 && (<div>
            <div style={{ ...s.card, background: "#f8fafc" }}><div style={s.infoTitle}>📋 مراجعة العرض</div>
              {[["السعر (مجموع BOQ)", myBoqTotal > 0 ? myBoqTotal.toLocaleString()+" د.ك" : "—"], ["بنود مسعّرة", `${filledCount}/10`], ["المشروع", hasTender ? (projectForm.name || "بناء سكني") : "ترميم بيت سالم"]].map(([k,v],i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 12, borderBottom: "1px solid #e8ecf1" }}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span></div>)}
            </div>
            <div style={{ padding: "12px 16px", background: "#fffbeb", borderRadius: 10, border: "1px solid #fde68a", fontSize: 12, color: "#92400e", lineHeight: 1.6, marginBottom: 16 }}>بعد الإرسال لا يمكن التعديل. العميل سيرى تسعير BOQ بالكامل في شاشة المقارنة.</div>
          </div>)}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
            <button style={{ padding: "10px 20px", background: "transparent", border: "none", color: "#64748b", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }} onClick={() => proposalStep > 1 ? setProposalStep(proposalStep-1) : setPage("contractorTenders")}>{proposalStep > 1 ? "→ رجوع" : "→ إلغاء"}</button>
            <button style={{ ...s.primaryBtn, width: "auto", padding: "10px 28px" }} onClick={() => { if (proposalStep < 3) setProposalStep(proposalStep+1); else { setContractorProposalSubmitted(true); showToast("تم إرسال العرض! سيظهر في مقارنة العميل 🎉"); setPage("dashboard"); setProposalStep(1); }}}>{proposalStep === 3 ? "إرسال العرض ✓" : "التالي ←"}</button>
          </div>
        </div>
      </div>
    );
  };

  const ContractorExecution = () => (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("dashboard")}>→ العودة</div>
      <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#1e3a5f,#0f172a)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}><div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🏗️</div><div><div style={{ fontSize: 22, fontWeight: 700 }}>{projectForm.name || "بناء سكني"} — قيد التنفيذ</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>💰 {myBoqTotal > 0 ? myBoqTotal.toLocaleString() : "42,500"} د.ك — المكتب: {selectedOffice?.name}</div></div></div>
      </div>
      <div style={{ ...s.infoCard, marginBottom: 20 }}><div style={s.infoTitle}>📋 مراحل التنفيذ</div>
        {["التجهيز والحفر", "الأساسات", "الهيكل الخرساني", "البناء والجدران", "الكهرباء والسباكة", "التشطيبات", "التسليم النهائي"].map((m, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: i === 0 ? "#eff6ff" : "#f8fafc", color: i === 0 ? "#1e40af" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{i+1}</div>
            <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: i === 0 ? "#0f172a" : "#94a3b8" }}>{m}</div>
            <div style={s.statusBadge(i === 0 ? "جاري" : "لم تبدأ")}><div style={{ width: 6, height: 6, borderRadius: "50%", background: i === 0 ? "#3b82f6" : "#cbd5e1" }} />{i === 0 ? "جاري" : "لم تبدأ"}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <button style={{ ...s.primaryBtn, background: "linear-gradient(135deg,#065f46,#10b981)" }} onClick={() => showToast("تم رفع تقرير التقدم")}>📋 رفع تقرير تقدم</button>
        <button style={{ padding: 14, background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }} onClick={() => showToast("تم طلب اعتماد المرحلة")}>✓ طلب اعتماد مرحلة</button>
      </div>
    </div>
  );

  const ExecutionContract = () => { const c = chosenContractor; const allUp = execContractUploaded.office && execContractUploaded.client && execContractUploaded.contractor; return (
    <div style={s.container}>
      <div style={s.backLink} onClick={() => setPage("timeline")}>→ العودة لمسار المشروع</div>
      <div style={{ maxWidth: 650, margin: "0 auto" }}>
        <div style={{ ...s.detailHeader, background: "linear-gradient(135deg,#065f46,#10b981)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}><div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>📝</div><div><div style={{ fontSize: 22, fontWeight: 700 }}>عقد التنفيذ</div><div style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>{projectForm.name || "المشروع"} — {c?.name || "المقاول"}</div></div></div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><span style={s.chip}>👤 {userName}</span><span style={s.chip}>🏗️ {c?.name}</span><span style={s.chip}>📐 {selectedOffice?.name}</span><span style={s.chip}>💰 {c ? c.price.toLocaleString()+" د.ك" : "—"}</span><span style={s.chip}>{allUp ? "✅ ساري" : "⏳ بانتظار"}</span></div>
        </div>
        <div style={{ background: "#fffbeb", borderRadius: 14, padding: "16px 20px", border: "1px solid #fde68a", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 12 }}><div style={{ fontSize: 20 }}>⚠️</div><div><div style={{ fontSize: 14, fontWeight: 700, color: "#92400e", marginBottom: 4 }}>يُوقّع بحضور ٣ أطراف</div><div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.7 }}>العقد يُوقّع عند المكتب الهندسي بحضور العميل + المقاول + المكتب. بعد التوقيع، يرفع كل طرف نسخته.</div></div></div>
        <div style={s.card}><div style={s.infoTitle}>📋 ملخص</div>
          {[["العميل", userName], ["المقاول", c?.name||"—"], ["المكتب المشرف", selectedOffice?.name||"—"], ["قيمة العقد", c ? c.price.toLocaleString()+" د.ك" : "—"], ["المدة", (c?.dur||"—")+" يوم"], ["الضمان", c?.guar||"—"]].map(([k,v],i) => <div key={i} style={s.infoItem}><span style={{ color: "#64748b" }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span></div>)}
          {c?.exc && c.exc !== "لا استثناءات" && <div style={{ padding: "8px 12px", background: "#fef2f2", borderRadius: 8, border: "1px solid #fecaca", marginTop: 8, fontSize: 12, color: "#dc2626" }}>⚠️ غير مشمول: {c.exc}</div>}
        </div>
        <div style={s.card}><div style={s.infoTitle}>📤 رفع العقد (٣ نسخ)</div>
          {[{ key: "office", label: "نسخة المكتب", sub: selectedOffice?.name }, { key: "client", label: "نسخة العميل", sub: userName }, { key: "contractor", label: "نسخة المقاول", sub: c?.name }].map((p, i) => (
            <div key={i} style={{ padding: 14, borderRadius: 12, border: `1.5px solid ${execContractUploaded[p.key] ? "#bbf7d0" : "#e2e8f0"}`, background: execContractUploaded[p.key] ? "#f0fdf4" : "#fff", marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: execContractUploaded[p.key] ? 0 : 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 28, height: 28, borderRadius: "50%", background: execContractUploaded[p.key] ? "#10b981" : "#f1f5f9", color: execContractUploaded[p.key] ? "#fff" : "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{execContractUploaded[p.key] ? "✓" : i+1}</div><div><div style={{ fontSize: 13, fontWeight: 600 }}>{p.label}</div><div style={{ fontSize: 10, color: "#94a3b8" }}>{p.sub}</div></div></div>
                <div style={s.badge(execContractUploaded[p.key] ? "#ecfdf5" : "#fffbeb", execContractUploaded[p.key] ? "#065f46" : "#92400e")}>{execContractUploaded[p.key] ? "✓ تم" : "بانتظار"}</div>
              </div>
              {!execContractUploaded[p.key] && <div onClick={() => { setExecContractUploaded(prev => ({...prev,[p.key]:true})); showToast("تم رفع "+p.label); }} style={{ border: "2px dashed #cbd5e1", borderRadius: 8, padding: 16, textAlign: "center", cursor: "pointer" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "#10b981"; e.currentTarget.style.background = "#f0fdf4"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "#cbd5e1"; e.currentTarget.style.background = "transparent"; }}><div style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>📎 رفع النسخة الموقّعة</div></div>}
            </div>))}
        </div>
        {allUp && <div style={{ background: "#f0fdf4", borderRadius: 14, padding: "18px 22px", border: "1px solid #bbf7d0", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}><div style={{ fontSize: 28 }}>🎉</div><div><div style={{ fontSize: 16, fontWeight: 700, color: "#065f46" }}>عقد التنفيذ ساري!</div><div style={{ fontSize: 12, color: "#475569" }}>المقاول يمكنه بدء التنفيذ.</div></div></div>}
        <button style={{ ...s.primaryBtn, padding: 16, fontSize: 16, opacity: allUp ? 1 : .4 }} disabled={!allUp} onClick={() => { showToast("تم تفعيل العقد — بدء التنفيذ!"); setPage("timeline"); }}>{allUp ? "تفعيل وبدء التنفيذ ←" : "بانتظار رفع النسخ الثلاث"}</button>
      </div>
    </div>
  );};

  // ══════════════════════════════════════
  // ROUTER
  // ══════════════════════════════════════
  const pages = {
    dashboard: role === "client" ? Dashboard : role === "office" ? OfficeDash : ContractorDash,
    chooseType: ChooseType, choosePath: ChoosePath, directContractors: DirectContractors, directContractorDetail: DirectContractorDetail, directFlow: DirectFlow, offices: Offices, officeDetail: OfficeDetail,
    createProject: CreateProject, timeline: Timeline, activeRequests: ActiveRequests, activeDetail: ActiveDetail,
    completedRequests: CompletedRequests, completedDetail: CompletedDetail, settings: Settings,
    notifications: Notifications, supervisionDecision: SupervisionDecision, changeOrder: ChangeOrder,
    proposalCompare: ProposalCompare, digitalContract: DigitalContract, executionContract: ExecutionContract,
    officeIncoming: OfficeIncoming, officeReqDetail: OfficeReqDetail, officeDesign: OfficeDesign, officeSupervision: OfficeSupervision,
    contractorTenders: ContractorTenders, contractorProposal: ContractorProposal, contractorMyProposals: ContractorMyProposals,
    contractorExecution: ContractorExecution,
  };
  const Page = pages[page] || Dashboard;

  return (
    <div style={s.app}><style>{CSS}</style>{Toast()}
      {Header()}
      {Page()}
    </div>
  );
}
