import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpLeft, Clock3, Facebook, Instagram, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

const phone = "+963993354919";
const items = [
  { id: 1, group: "crispy", name: "وجبة البروستد", detail: "دجاج مقرمش مع البطاطا وكريم الثوم والكولسلو.", label: "الأكثر طلباً", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85", alt: "وجبة بروستد دجاج" },
  { id: 2, group: "crispy", name: "وجبة الكريسبي", detail: "قطع دجاج فيليه مقرمشة مع البطاطا والصلصات.", label: "وجبات الدجاج", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85", alt: "قطع دجاج كريسبي" },
  { id: 3, group: "crispy", name: "وجبة الدبوس", detail: "وجبة دجاج مع الإضافات والصلصات.", label: "وجبات الدجاج", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85", alt: "وجبة دجاج" },
  { id: 4, group: "shawarma", name: "شاورما دجاج", detail: "شاورما بلفّات أو كوجبة عربي مع الثوم والبطاطا.", label: "شاورما", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=85", alt: "ساندويش شاورما دجاج" },
  { id: 5, group: "sandwich", name: "سندويشة الغواصة", detail: "من السندويشات المعروفة لدى كوخ الدجاج.", label: "اختيار مميز", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=900&q=85", alt: "سندويشة دجاج" },
  { id: 6, group: "sandwich", name: "برغر وزنجر", detail: "خيارات برغر الدجاج والزنجر مع إضافات متنوعة.", label: "برغر وسندويشات", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85", alt: "برغر دجاج" },
  { id: 7, group: "sandwich", name: "فاهيتا وشيش طاووق", detail: "سندويشات ووجبات دجاج غربية.", label: "سندويشات", image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=900&q=85", alt: "ساندويش دجاج" },
  { id: 8, group: "crispy", name: "اسكالوب بالجبنة والفطر", detail: "اسكالوب دجاج مع الجبنة والفطر.", label: "وجبة خاصة", image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=85", alt: "قطع دجاج مقلية" }
];
const filters = [{ id: "all", label: "كل الأصناف" }, { id: "crispy", label: "بروستد وكريسبي" }, { id: "shawarma", label: "شاورما" }, { id: "sandwich", label: "سندويشات وبرغر" }];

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
  function closeNav() { setMenuOpen(false); }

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
          <p className="hero-lead">من البروستد المقرمش والشاورما الحلبية إلى وجبات الكريسبي والبرغر والسندويشات المميزة؛ أهلاً بكم في كوخ الدجاج بالجميلية.</p>
          <div className="hero-actions"><a className="button button-primary" href="#menu">اكتشفوا قائمة الطعام</a><a className="button button-text" href={"tel:" + phone}><Phone size={17} /> اتصلوا للطلب</a></div>
          <div className="hero-facts"><div><strong>منذ 2011</strong><span>خبرة في وجبات الدجاج</span></div><div><strong>خيارات متعددة</strong><span>وجبات وسندويشات متنوعة</span></div></div>
        </div>
        <div className="hero-visual"><Photo className="hero-photo" priority src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1400&q=88" alt="وجبة دجاج مقرمش مع البطاطا — صورة توضيحية" />
          <div className="hero-caption"><small>CHICKEN HUT · ALEPPO</small><strong>وجبتكم المفضلة بانتظاركم</strong></div>
          <div className="location-note"><MapPin size={19} /><span><strong>الجميلية — مجمع الأوقاف</strong><small>شارع جامع الصديق، مقابل الجامع</small></span></div>
        </div>
      </div></section>
      <section className="feature-section"><div className="container feature-grid">
        <article className="feature-card reveal"><b>01</b><h3>بروستد وكريسبي</h3><p>وجبات دجاج مقرمشة مع البطاطا والصلصات.</p></article>
        <article className="feature-card reveal"><b>02</b><h3>شاورما حلبية</h3><p>لفات شاورما ووجبات عربي مع كريم الثوم.</p></article>
        <article className="feature-card reveal"><b>03</b><h3>سندويشات مميزة</h3><p>الغواصة، فاهيتا، شيش طاووق وبرغر الدجاج.</p></article>
        <article className="feature-card reveal"><b>04</b><h3>جلسات وطلبات</h3><p>تناول داخل المطعم أو سفري وطلبات توصيل.</p></article>
      </div></section>
      <section className="menu-section section-space" id="menu"><div className="container">
        <Heading eyebrow="قائمة الطعام" title="اختاروا وجبتكم المفضلة" detail="مجموعة من الأصناف المذكورة ضمن قائمة المطعم. الصور توضيحية، والأسعار والتوفر يُؤكَّدان من المطعم مباشرة." />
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
          <p>كوخ الدجاج للوجبات السريعة في حلب، المعروف باسم Chicken Hut، يقدم تشكيلة من البروستد والكريسبي والشاورما والسندويشات ووجبات الدجاج.</p>
          <p>يقع الفرع في شارع جامع الصديق ضمن مجمع الأوقاف، مقابل جامع الصديق. تعرّفوا على خيارات الجلوس والطلبات الخارجية والتوصيل عبر التواصل المباشر مع المطعم.</p>
          <div className="about-points"><span>تأسس عام 2011</span><span>جلسات داخل المطعم</span><span>طلبات سفري وتوصيل</span><span>تشكيلة متنوعة من وجبات الدجاج</span></div>
        </div>
      </div></section>
      <section className="location-section section-space" id="location"><div className="container">
        <Heading eyebrow="زورونا في حلب" title="فرع الجميلية" detail="الموقع وأرقام التواصل كما وردت في المعلومات المتاحة للموقع." />
        <div className="location-grid">
          <article className="branch-card"><div className="branch-meta"><span>الفرع الرئيسي</span><span>AL JAMILIYA</span></div><h3>الجميلية — مجمع الأوقاف</h3>
            <p>شارع جامع الصديق، مقابل جامع الصديق، ضمن مجمع الأوقاف، حلب.</p>
            <div className="phone-list"><a href="tel:+963993354919">+963 993 354 919 — موبايل / واتساب</a><a href="tel:+963212229729">021 2229729</a><a href="tel:+963212229730">021 2229730</a></div>
            <div className="branch-actions"><a className="button button-outline" href="https://www.google.com/maps/search/?api=1&query=Chicken+Hut+Al+Jamiliya+Aleppo" target="_blank" rel="noreferrer">الاتجاهات على الخرائط <ArrowUpLeft size={17} /></a><a className="button button-text" href={"tel:" + phone}><Phone size={17} /> اتصال مباشر</a></div>
          </article>
          <aside className="hours-card"><div className="hours-title"><Clock3 size={20} /><strong>أوقات العمل المنشورة</strong></div><p>قد تتغير الأوقات في العطل والمناسبات؛ يُفضّل التأكد هاتفياً.</p>
            <div className="hours-row"><span>السبت والاثنين – الخميس</span><strong>10:00 – 23:00</strong></div><div className="hours-row"><span>الجمعة والأحد</span><strong>10:30 – 23:00</strong></div>
          </aside>
        </div>
      </div></section>
      <section className="contact-section section-space" id="contact"><div className="container contact-grid">
        <div className="contact-copy reveal"><span className="eyebrow">للطلب والاستفسار</span><h2>وجبتكم على بُعد اتصال.</h2><p>اتصلوا بالمطعم للاستفسار عن الأسعار والتوفر والطلبات الكبيرة. ساعات العمل وطرق التوصيل قابلة للتغيير، لذا يُرجى التأكد مباشرة.</p>
          <div className="contact-actions"><a className="button button-outline" href="https://wa.me/963993354919" target="_blank" rel="noreferrer"><MessageCircle size={18} /> واتساب</a><a className="button button-text" href={"tel:" + phone}><Phone size={18} /> +963 993 354 919</a></div>
        </div>
        <div className="social-card reveal"><h3>تابعوا كوخ الدجاج</h3><p>الصور والمنشورات والعروض عبر الصفحات الرسمية.</p>
          <a href="https://www.facebook.com/ChikenHut/" target="_blank" rel="noreferrer"><span><Facebook /></span><b>Facebook<small>Chicken Hut | Aleppo</small></b></a>
          <a href="https://www.instagram.com/chickenhut.aleppo/" target="_blank" rel="noreferrer"><span><Instagram /></span><b>Instagram<small>@chickenhut.aleppo</small></b></a>
        </div>
      </div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><strong>كوخ الدجاج · Chicken Hut</strong><div className="footer-links"><a href="#menu">قائمة الطعام</a><a href="#location">الموقع</a><a href="#contact">التواصل</a></div><span>© {new Date().getFullYear()} CHICKEN HUT · ALEPPO</span><span>تصميم وتطوير <a href="https://github.com/mhamedshasho" target="_blank" rel="noreferrer">Redro</a></span></div></footer>
    <a className="floating-contact" href="https://wa.me/963993354919" target="_blank" rel="noreferrer" aria-label="التواصل عبر واتساب"><MessageCircle size={23} /></a>
  </div>;
}
