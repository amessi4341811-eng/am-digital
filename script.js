const projects = {
  wedding: {
    emoji: "💍",
    name: "دعوة فرح رقمية",
    desc: "دعوة زفاف رقمية فاخرة مع موسيقى وعد تنازلي وتفاصيل الحفل — بدل الكروت الورقية بشكل احترافي ومميز",
    price: "من ٨٩ج",
    preview: "1دعوة فرح (1).html"
  },
  biolink: {
    emoji: "🔗",
    name: "Bio Link احترافي",
    desc: "صفحة روابط شخصية تجمع كل حساباتك في مكان واحد — مثالية للسوشيال ميديا والبيزنس",
    price: "من ٤٩ج",
    preview: "Bio Link.html"
  },
  menu: {
    emoji: "🍽️",
    name: "منيو مطعم رقمي",
    desc: "منيو رقمي احترافي للمطاعم مع QR Code وزرار طلب واتساب مباشر — بديل المنيو الورقي",
    price: "من ٨٩ج",
    preview: "Grilled meats (1).html"
  },
  smartlife: {
    emoji: "💡",
    name: "Smart Life",
    desc: "صفحة تطبيق Smart Life احترافية مع عرض المميزات والخدمات بشكل جذاب ومنظم",
    price: "من ٩٩ج",
    preview: "SmartLife.html"
  },
  designer: {
    emoji: "🎨",
    name: "موقع مصمم ديكور",
    desc: "موقع شخصي لمصمم الديكور مع بورتفوليو وعرض الأعمال والتواصل — يعكس احترافيتك",
    price: "من ١٢٩ج",
    preview: "designer (1).html"
  },
  english: {
    emoji: "🇬🇧",
    name: "كورس إنجليزي 7 أيام",
    desc: "خطة انغماس إنجليزية مكثفة لمدة 7 أيام — تعلم سريع وفعال بأسلوب تفاعلي ممتع",
    price: "من ٦٩ج",
    preview: "english-immersion-7days-1.html"
  },
  coding: {
    emoji: "💻",
    name: "كورس برمجة",
    desc: "كورس برمجة تفاعلي احترافي مع دروس منظمة وتمارين عملية للمبتدئين والمتوسطين",
    price: "من ٩٩ج",
    preview: "program.html"
  },
  birthday: {
    emoji: "🎂",
    name: "دعوة عيد ميلاد",
    desc: "دعوة عيد ميلاد رقمية مبهجة مع موسيقى وتأثيرات — اجعل اليوم لا يُنسى",
    price: "من ٥٩ج",
    preview: "bd.html"
  },
  photo: {
    emoji: "📸",
    name: "كورس فوتوغرافيا",
    desc: "كورس تصوير فوتوغرافي شامل مع دروس نظرية وعملية — من المبتدئ للمحترف",
    price: "من ٨٩ج",
    preview: "فوتوغرافيا_كورس.html"
  },
  summary: {
    emoji: "📄",
    name: "ملخص دراسي",
    desc: "ملخص مادة دراسية منظم وتفاعلي — يساعد الطلاب على المذاكرة بشكل أسهل وأسرع",
    price: "من ٣٩ج",
    preview: "photo.html"
  },
  personal: {
    emoji: "🌐",
    name: "موقع شخصي",
    desc: "موقع شخصي احترافي يعرض مهاراتك وأعمالك وطريقة التواصل معك — هويتك الرقمية",
    price: "من ١٤٩ج",
    preview: "website.html"
  },
  portfolio: {
    emoji: "🏛️",
    name: "صفحة بورتفوليو",
    desc: "صفحة بورتفوليو تجمع كل مشاريعك الرقمية في مكان واحد — اعرض شغلك باحترافية",
    price: "من ١٢٩ج",
    preview: "websites.html"
  },
  grilled: {
    emoji: "🍖",
    name: "منيو مشويات",
    desc: "موقع منيو مشويات فاخر مع عرض الأصناف والأسعار وطلب مباشر عبر واتساب",
    price: "من ٨٩ج",
    preview: "mashweyat.html"
  },
  business: {
    emoji: "🏪",
    name: "صفحة بيزنس",
    desc: "صفحة بيزنس احترافية لعرض خدماتك ومنتجاتك والتواصل مع العملاء بشكل مميز",
    price: "من ٩٩ج",
    preview: "mossad.html"
  }
};

const wa = "201507213419";

function openModal(key) {
  playClick();
  const p = projects[key];
  if (!p) return;
  document.getElementById("modal-emoji").textContent = p.emoji;
  document.getElementById("modal-name").textContent = p.name;
  document.getElementById("modal-desc").textContent = p.desc;
  document.getElementById("modal-price-box").textContent = p.price;
  document.getElementById("modal-preview").href = p.preview;
  const msg = "مرحباً يا أحمد 👋\nأنا مهتم بخدمة " + p.name + " (" + p.price + ")\nممكن تعرفني أكتر؟ 😊";
  document.getElementById("modal-order").href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(msg);
  document.getElementById("modal-overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("active");
  document.body.style.overflow = "auto";
}

document.getElementById("modal-overlay").addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

function orderPackage(name) {
  playClick();
  const msg = "مرحباً يا أحمد 👋\nأنا مهتم بالباقة " + name + "\nممكن تعرفني أكتر؟ 😊";
  window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(msg), "_blank");
}

function playClick() {
  try {
    const ctx = new(window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.setValueAtTime(600, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    o.start(ctx.currentTime);
    o.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

// جزيئات
const p = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const el = document.createElement('div');
  el.className = 'particle';
  const size = Math.random() * 4 + 1;
  el.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + Math.random() * 100 + "%;background:" + (Math.random() > 0.5 ? '#00c8c8' : '#a0ffff') + ";animation-duration:" + (Math.random() * 15 + 10) + "s;animation-delay:" + (Math.random() * 10) + "s;opacity:0.3;";
  p.appendChild(el);
}