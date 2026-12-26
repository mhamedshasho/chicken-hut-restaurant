import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpLeft, Clock3, Facebook, Instagram, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

const phone = "+963993354919";
const items = [
  { id: 1, group: "crispy", name: "بروستد دجاج كامل", detail: "دجاج بروستد مع البطاطا وكريم الثوم والكولسلو.", label: "بروستد", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85", alt: "وجبة دجاج بروستد" },
  { id: 2, group: "crispy", name: "نصف وجبة بروستد", detail: "نصف دجاجة بروستد مع البطاطا وكريم الثوم والكولسلو.", label: "بروستد", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85", alt: "قطع دجاج مقرمشة" },
  { id: 3, group: "crispy", name: "وجبة الكريسبي", detail: "شرائح دجاج كريسبي مع البطاطا والصلصات.", label: "كريسبي", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85", alt: "وجبة دجاج كريسبي" },
  { id: 4, group: "crispy", name: "وجبة الدبوس", detail: "قطع دبوس الدجاج مع البطاطا والإضافات.", label: "وجبة دجاج", image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=85", alt: "وجبة دبوس الدجاج" },
  { id: 5, group: "crispy", name: "وجبة سمك فيليه", detail: "سمك فيليه مقلي يقدم كوجبة.", label: "سمك", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85", alt: "طبق سمك فيليه" },
  { id: 6, group: "shawarma", name: "شاورما دجاج", detail: "لفات شاورما دجاج على الطريقة السورية.", label: "شاورما", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85", alt: "ساندويش شاورما" },
  { id: 7, group: "shawarma", name: "وجبة شاورما عربي", detail: "شاورما دجاج تقدم كوجبة مع الإضافات.", label: "شاورما عربي", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=900&q=85", alt: "طبق شاورما عربي" },
  { id: 8, group: "sandwich", name: "سندويشة الغواصة", detail: "سندويشة الغواصة من خيارات المطعم المميزة.", label: "سندويشات", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=900&q=85", alt: "سندويشة دجاج" },
  { id: 9, group: "sandwich", name: "زنجر حبش مدخن وجبنة", detail: "زنجر دجاج مع الحبش المدخن والجبنة.", label: "زنجر", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85", alt: "برغر زنجر" },
  { id: 10, group: "sandwich", name: "اسكالوب بالجبنة والفطر", detail: "اسكالوب دجاج مع الجبنة والفطر.", label: "وجبة غربية", image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=85", alt: "طبق دجاج مقرمش" },
  { id: 11, group: "sandwich", name: "برغر دجاج وكرانش", detail: "خيارات برغر الدجاج والكرانش.", label: "برغر", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85", alt: "برغر دجاج" },
  { id: 12, group: "sandwich", name: "فاهيتا وشيش طاووق", detail: "سندويشات ووجبات فاهيتا وشيش طاووق.", label: "سندويشات", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=900&q=85", alt: "سندويشة دجاج" }
];
const filters = [{ id: "all", label: "كل الأصناف" }, { id: "crispy", label: "بروستد ووجبات" }, { id: "shawarma", label: "شاورما" }, { id: "sandwich", label: "سندويشات وبرغر" }];

function Photo(props) {
  const [state, setState] = useState("loading");
  return <div className={"photo " + (props.className || "")}>
    {state === "loading" && <span className="photo-state">جارٍ تحميل الصورة…</span>}
    {state === "error" ? <span className="photo-state">الصورة غير متاحة حالياً</span> :
      <img src={props.src} alt={props.alt} loading={props.priority ? "eager" : "lazy"} fetchPriority={props.priority ? "high" : "auto"} onLoad={() => setState("ready")} onError={() => setState("error")} />}
  </div>;
}
function Dish({ item }) {
  return <article className="dish-card">
    <Photo src={item.image} alt={item.alt} />
    <div className="dish-copy"><div className="dish-title"><h3>{item.name}</h3><span>{item.label}</span></div><p>{item.detail}</p></div>
  </article>;
}
function Heading({ eyebrow, title, detail }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{detail && <p>{detail}</p>}</div>;
}

export default function App() {
  const root = useRef(null);
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState("loading");
  const [menuItems, setMenuItems] = useState([]);
  useEffect(() => {
    let live = true;
    Promise.resolve(items).then((data) => {
      if (live) { setMenuItems(data); setStatus(data.length ? "ready" : "empty"); }
    }).catch(() => { if (live) setStatus("error"); });
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 22, opacity: 0, duration: .75, stagger: .08, ease: "power3.out", clearProps: "all" });
      gsap.from(".hero-visual", { y: 25, opacity: 0, duration: .9, delay: .25, ease: "power3.out", clearProps: "all" });
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(entry.target, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: "power2.out", clearProps: "all" });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: .12 });
      root.current.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, root);
    return () => ctx.revert();
  }, []);
  const shown = menuItems.filter((item) => filter === "all" || item.group === filter);
  function retry() {
    setStatus("loading");
    Promise.resolve(items).then((data) => { setMenuItems(data); setStatus(data.length ? "ready" : "empty"); }).catch(() => setStatus("error"));
  }
  useEffect(() => {\n    if (!menuOpen) return;\n    const onKeyDown = (event) => { if (event.key === "Escape") setMenuOpen(false); };\n    window.addEventListener("keydown", onKeyDown);\n    return () => window.removeEventListener("keydown", onKeyDown);\n  }, [menuOpen]);\n\n  function closeNav() { setMenuOpen(false); }

  return <div ref={root}>
    <div className="topbar"><div className="container topbar-inner"><span>كوخ الدجاج — الجميلية، حلب · منذ 2011</span><a href={"tel:" + phone} dir="ltr">للطلب: +963 993 354 919</a></div></div>
    <header className="header"><div className="container nav">
      <a className="brand" href="#home" aria-label="كوخ الدجاج"><span className="brand-mark">CH</span><span><strong>كوخ الدجاج</strong><small>CHICKEN HUT · ALEPPO</small></span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav id="main-nav" className={menuOpen ? "nav-links open" : "nav-links"}>
        <a href="#home" onClick={closeNav}>الرئيسية</a><a href="#menu" onClick={closeNav}>قائمة الطعام</a><a href="#about" onClick={closeNav}>عن المطعم</a><a href="#location" onClick={closeNav}>الموقع</a><a href="#contact" onClick={closeNav}>التواصل</a>
      </nav>
      <a className="button button-outline header-cta" href="#location">موقع المطعم</a>
    </div></header>
    <main>
      <section className="hero" id="home"><div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow">كوخ الدجاج في حلب</span><h1>قرمشة تحبّوها،<br /><em>وطعم بيرجعكم.</em></h1>
          <p className="hero-lead">أشهى بروستد، شاورما حلبية أصيلة، ووجبات سريعة في قلب حلب. نستقبلكم في الجميلية للجلوس داخل المطعم أو الطلبات الخارجية والتوصيل.</p>
          <div className="hero-actions"><a className="button button-primary" href="#menu">اكتشفوا قائمة الطعام</a><a className="button button-text" href={"tel:" + phone}><Phone size={17} /> اتصلوا للطلب</a></div>
          <div className="hero-facts"><div><strong>منذ 2011</strong><span>مطعم في قلب حلب</span></div><div><strong>خيارات متعددة</strong><span>وجبات وسندويشات متنوعة</span></div></div>
        </div>
        <div className="hero-visual"><Photo className="hero-photo" priority src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1400&q=88" alt="وجبة دجاج مقرمش مع البطاطا — صورة توضيحية" />
          <div className="hero-caption"><small>CHICKEN HUT · ALEPPO</small><strong>وجبتكم المفضلة بانتظاركم</strong></div>
          <div className="location-note"><MapPin size={19} /><span><strong>الجميلية — مجمع الأوقاف</strong><small>قرب فيكتور وساحة سعد الله الجابري</small></span></div>
        </div>
      </div></section>
      <section className="feature-section"><div className="container feature-grid">
        <article className="feature-card reveal"><b>01</b><h3>بروستد وكريسبي</h3><p>بروستد كامل ونصف، كريسبي، دبوس وسمك فيليه.</p></article>
        <article className="feature-card reveal"><b>02</b><h3>شاورما حلبية</h3><p>لفات شاورما سورية وأطباق شاورما عربي.</p></article>
        <article className="feature-card reveal"><b>03</b><h3>سندويشات مميزة</h3><p>الغواصة، زنجر، برغر، فاهيتا وشيش طاووق.</p></article>
        <article className="feature-card reveal"><b>04</b><h3>جلسات وطلبات</h3><p>جلسات داخلية وخارجية، سفري وتوصيل وطلبات مجموعات.</p></article>
      </div></section>
      <section className="menu-section section-space" id="menu"><div className="container">
        <Heading eyebrow="قائمة الطعام" title="اختاروا وجبتكم المفضلة" detail="من البروستد الكامل والنصف إلى الشاورما والسندويشات والوجبات الغربية. الصور توضيحية؛ يرجى التواصل لتأكيد الأسعار والتوفر." />
        <div className="filters" role="group" aria-label="تصفية قائمة الطعام">{filters.map((item) => <button key={item.id} type="button" className={filter === item.id ? "filter active" : "filter"} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div>
        {status === "loading" && <div className="dish-grid" aria-label="تحميل القائمة">{[1,2,3,4,5,6].map((n) => <div className="skeleton" key={n} />)}</div>}
        {status === "error" && <div className="state-panel" role="alert"><h3>تعذّر تحميل قائمة الطعام</h3><p>حدث خطأ أثناء تجهيز القائمة.</p><button className="button button-outline" onClick={retry}>إعادة المحاولة</button></div>}
        {status === "empty" && <div className="state-panel"><h3>القائمة غير متاحة حالياً</h3><p>يمكنكم الاتصال بالمطعم للاستفسار عن الأصناف.</p></div>}
        {status === "ready" && <><div className="dish-grid">{shown.map((item) => <Dish item={item} key={item.id} />)}</div>{shown.length === 0 && <div className="state-panel"><h3>لا توجد أصناف في هذا التصنيف</h3><p>اختاروا تصنيفاً آخر لعرض الأصناف المتاحة.</p></div>}</>}
        <p className="menu-note">الصور المعروضة للتوضيح وليست صوراً موثقة لأطباق المطعم. لا تتوفر أسعار مؤكدة ضمن هذه الصفحة.</p>
      </div></section>
      <section className="about-section section-space" id="about"><div className="container about-grid">
        <Photo className="about-photo" src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85" alt="مائدة طعام — صورة توضيحية" />
        <div className="about-copy reveal"><span className="eyebrow">عن كوخ الدجاج</span><h2>نكهات دجاج متنوعة<br />في قلب الجميلية.</h2>
          <p>Chicken Hut | كوخ الدجاج للوجبات السريعة، وجهة معروفة في وسط حلب منذ عام 2011، بالقرب من فيكتور وجامع الصديق. يقدم المطعم البروستد الحلال، الوجبات المقرمشة، سندويشات الغواصة وأطباق الشاورما. تتوفر خيارات الجلوس داخل المطعم وخارجه، والطلبات الخارجية والتوصيل.</p>
          <p>العنوان في حي الجميلية، شارع جامع الصديق، مقابل الجامع مباشرةً، ضمن مجمع الأوقاف، وعلى بُعد خطوات من محيط فيكتور وساحة سعد الله الجابري.</p>
          <div className="about-points"><span>تأسس عام 2011</span><span>جلسات داخلية وخارجية</span><span>طلبات سفري وتوصيل</span><span>خدمة مجموعات ومناسبات</span></div>
        </div>
      </div></section>
      <section className="location-section section-space" id="location"><div className="container">
        <Heading eyebrow="زورونا في حلب" title="فرع الجميلية" detail="في حي الجميلية، مقابل جامع الصديق مباشرةً، بالقرب من فيكتور وساحة سعد الله الجابري." />
        <div className="location-grid">
          <article className="branch-card"><div className="branch-meta"><span>الفرع الرئيسي</span><span>AL JAMILIYA</span></div><h3>الجميلية — مجمع الأوقاف</h3>
            <p>شارع جامع الصديق، مقابل جامع الصديق مباشرةً، مجمع الأوقاف، قرب فيكتور وساحة سعد الله الجابري، حلب.</p>
            <div className="phone-list"><a href="tel:+963993354919">+963 993 354 919 — موبايل / واتساب</a><a href="tel:+963212229729">021 2229729</a><a href="tel:+963212229730">021 2229730</a></div>
            <div className="branch-actions"><a className="button button-outline" href="https://www.google.com/maps/search/?api=1&query=Chicken+Hut+Al+Jamiliya+Aleppo" target="_blank" rel="noreferrer">الاتجاهات على الخرائط <ArrowUpLeft size={17} /></a><a className="button button-text" href={"tel:" + phone}><Phone size={17} /> اتصال مباشر</a></div>
          </article>
          <aside className="hours-card"><div className="hours-title"><Clock3 size={20} /><strong>أوقات الدوام</strong></div><p>قد تتغير الأوقات في العطل والمناسبات؛ يُفضّل التأكد هاتفياً.</p>
            <div className="hours-row"><span>السبت والاثنين – الخميس</span><strong>10:00 ص – 11:00 م</strong></div><div className="hours-row"><span>الجمعة والأحد</span><strong>10:30 ص – 11:00 م</strong></div>
          </aside>
        </div>
        <div className="details-strip">
          <div><span>تقييم Google المذكور</span><strong>4.2 / 5</strong><small>أكثر من 169 مراجعة</small></div>
          <div><span>توصيات Facebook</span><strong>92%</strong><small>بحسب البيانات المقدمة</small></div>
          <div><span>متوسط سعر الوجبة</span><strong>24,000 – 60,000 ل.س</strong><small>سعر تقريبي قابل للتغيير</small></div>
          <div><span>الدفع والطعام</span><strong>طعام حلال · نقداً</strong><small>يرجى التأكد من المطعم</small></div>
        </div>
        <div className="service-notes"><p><strong>الخدمات:</strong> جلسات عائلية داخلية مكيّفة، جلسات خارجية، خدمة طاولات، سفري، توصيل، وتجهيز طلبات المجموعات والمناسبات.</p><p><strong>مواقف السيارات:</strong> تتوفر مواقف شارع مجانية بالقرب من المطعم، وقد تكون مزدحمة في المساء. يُنصح بالاتصال مسبقاً في أوقات الذروة.</p></div>
      </div></section>
      <section className="contact-section section-space" id="contact"><div className="container contact-grid">
        <div className="contact-copy reveal"><span className="eyebrow">للطلب والاستفسار</span><h2>وجبتكم على بُعد اتصال.</h2><p>اتصلوا بالمطعم للاستفسار عن الأسعار والتوفر والطلبات الكبيرة. يتوفر التوصيل عبر الهاتف ومنصتي طلباتك بلس وBeeOrder.</p>
          <div className="contact-actions"><a className="button button-outline" href="https://wa.me/963993354919" target="_blank" rel="noreferrer"><MessageCircle size={18} /> واتساب</a><a className="button button-text" href={"tel:" + phone}><Phone size={18} /> +963 993 354 919</a></div><div className="delivery-partners"><span>متوفر أيضاً عبر</span><b>طلباتك بلس</b><b>BeeOrder · بي أوردر</b></div>
        </div>
        <div className="social-card reveal"><h3>تابعوا كوخ الدجاج</h3><p>تابعوا آخر الصور والمنشورات والعروض عبر صفحات المطعم.</p>
          <a href="https://www.facebook.com/ChikenHut/" target="_blank" rel="noreferrer"><span><Facebook /></span><b>Facebook<small>Chicken Hut | Aleppo</small></b></a>
          <a href="https://www.instagram.com/chickenhut.aleppo/" target="_blank" rel="noreferrer"><span><Instagram /></span><b>Instagram<small>@chickenhut.aleppo</small></b></a>
        </div>
      </div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><strong>كوخ الدجاج · Chicken Hut</strong><div className="footer-links"><a href="#menu">قائمة الطعام</a><a href="#location">الموقع</a><a href="#contact">التواصل</a></div><span>© {new Date().getFullYear()} CHICKEN HUT · ALEPPO</span><span>تصميم وتطوير <a href="https://github.com/mhamedshasho" target="_blank" rel="noreferrer">Redro</a></span></div></footer>
    <a className="floating-contact" href="https://wa.me/963993354919" target="_blank" rel="noreferrer" aria-label="التواصل عبر واتساب"><MessageCircle size={23} /></a>
  </div>;
}
