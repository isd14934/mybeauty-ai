"use client";

import { useState } from "react";

type Language = "en" | "ar";

const copy = {
  en: {
    navSkin: "Skin care",
    navHair: "Hair care",
    navAbout: "How it works",
    signIn: "Sign in",
    eyebrow: "YOUR PERSONAL BEAUTY COMPANION",
    titleA: "Feel good in",
    titleB: "your own skin.",
    intro:
      "Thoughtful, personalized guidance for your skincare, haircare and everyday self-care routine.",
    start: "Start your free consultation",
    learn: "Explore how it works",
    note: "A few simple questions. A routine made around your needs.",
    trusted: "A more personal approach to everyday care",
    skinTitle: "Skin care",
    skinText: "Build a simple routine around your skin's needs.",
    hairTitle: "Hair care",
    hairText: "Explore care ideas for your hair type and routine.",
    styleTitle: "Everyday care",
    styleText: "Practical tips to help you feel your best.",
    howTitle: "A little more personal. A lot more useful.",
    step1: "Tell us about your routine",
    step1Text: "Answer a few optional questions about your preferences and goals.",
    step2: "Choose what to share",
    step2Text: "You can use the questionnaire without a photo. Image sharing is optional.",
    step3: "Get your care guide",
    step3Text: "Receive clear, practical suggestions you can review and adjust.",
    footer: "Beauty is personal. Your care should be too.",
    modalTitle: "Your beauty journey starts here",
    modalText: "The guided consultation is coming in the next build step.",
    close: "Got it",
    language: "العربية",
  },
  ar: {
    navSkin: "العناية بالبشرة",
    navHair: "العناية بالشعر",
    navAbout: "كيف يعمل",
    signIn: "تسجيل الدخول",
    eyebrow: "رفيقك الشخصي للعناية والجمال",
    titleA: "اعتنِ بنفسك،",
    titleB: "بطريقتك الخاصة.",
    intro:
      "إرشادات شخصية ومدروسة للعناية بالبشرة والشعر وروتين العناية اليومية.",
    start: "ابدأ استشارتك المجانية",
    learn: "اكتشف كيف يعمل",
    note: "بضعة أسئلة بسيطة، وروتين يُبنى حول احتياجاتك.",
    trusted: "عناية يومية أكثر ملاءمة لك",
    skinTitle: "العناية بالبشرة",
    skinText: "أنشئ روتيناً بسيطاً يناسب احتياجات بشرتك.",
    hairTitle: "العناية بالشعر",
    hairText: "اكتشف أفكاراً للعناية تناسب طبيعة شعرك وروتينك.",
    styleTitle: "العناية اليومية",
    styleText: "نصائح عملية تساعدك على الاهتمام بنفسك.",
    howTitle: "عناية شخصية أكثر. وفائدة أكبر.",
    step1: "أخبرنا عن روتينك",
    step1Text: "أجب عن بعض الأسئلة الاختيارية حول تفضيلاتك وأهدافك.",
    step2: "اختر ما تريد مشاركته",
    step2Text: "يمكنك استخدام الاستبيان دون صورة. مشاركة الصور اختيارية.",
    step3: "احصل على دليل العناية",
    step3Text: "استلم اقتراحات واضحة وعملية يمكنك مراجعتها وتعديلها.",
    footer: "الجمال أمر شخصي، والعناية يجب أن تكون كذلك.",
    modalTitle: "رحلتك في العناية تبدأ من هنا",
    modalText: "سنضيف الاستشارة التفاعلية في الخطوة البرمجية القادمة.",
    close: "حسناً",
    language: "English",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [showModal, setShowModal] = useState(false);
  const t = copy[lang];
  const rtl = lang === "ar";

  return (
    <main dir={rtl ? "rtl" : "ltr"} lang={lang}>
      <header className="topbar">
        <a className="brand" href="#" aria-label="MyBeauty AI home">
          <span className="brand-mark">✦</span>
          <span>MyBeauty <b>AI</b></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#skin">{t.navSkin}</a>
          <a href="#hair">{t.navHair}</a>
          <a href="#how">{t.navAbout}</a>
        </nav>
        <div className="nav-actions">
          <button className="language" onClick={() => setLang(lang === "en" ? "ar" : "en")}>
            {t.language}
          </button>
          <button className="signin" onClick={() => setShowModal(true)}>{t.signIn}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span />{t.eyebrow}</div>
          <h1>{t.titleA}<br /><em>{t.titleB}</em></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-buttons">
            <button className="primary-button" onClick={() => setShowModal(true)}>
              {t.start}<span aria-hidden="true"> ↗</span>
            </button>
            <a className="text-button" href="#how">{t.learn} <span>→</span></a>
          </div>
          <p className="small-note"><span>✧</span>{t.note}</p>
        </div>
        <div className="hero-art" aria-label="Abstract beauty and skincare illustration">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-leaf leaf-one" />
          <div className="art-leaf leaf-two" />
          <div className="art-bottle">
            <div className="bottle-cap" />
            <div className="bottle-label"><span>MY</span><b>BEAUTY</b><small>daily care</small></div>
          </div>
          <div className="art-stone stone-one" />
          <div className="art-stone stone-two" />
          <div className="art-caption">A ritual, made for you <span>✦</span></div>
        </div>
      </section>

      <section className="trust-strip">
        <span>✦</span>{t.trusted}<span>✦</span>
      </section>

      <section className="services section-wrap" id="skin">
        <div className="section-heading">
          <span className="eyebrow">{rtl ? "اكتشف خدماتنا" : "EXPLORE YOUR CARE"}</span>
          <h2>{rtl ? "كل ما تحتاجه لعنايتك، في مكان واحد" : "Your care, all in one place."}</h2>
        </div>
        <div className="service-grid">
          <article className="service-card skin-card">
            <div className="service-icon">✧</div>
            <span className="card-number">01 / SKIN</span>
            <h3>{t.skinTitle}</h3><p>{t.skinText}</p>
            <a href="#how" aria-label={t.skinTitle}>↗</a>
          </article>
          <article className="service-card hair-card" id="hair">
            <div className="service-icon">〰</div>
            <span className="card-number">02 / HAIR</span>
            <h3>{t.hairTitle}</h3><p>{t.hairText}</p>
            <a href="#how" aria-label={t.hairTitle}>↗</a>
          </article>
          <article className="service-card daily-card">
            <div className="service-icon">✿</div>
            <span className="card-number">03 / YOU</span>
            <h3>{t.styleTitle}</h3><p>{t.styleText}</p>
            <a href="#how" aria-label={t.styleTitle}>↗</a>
          </article>
        </div>
      </section>

      <section className="how-section" id="how">
        <div className="how-inner">
          <div>
            <span className="eyebrow">{rtl ? "ببساطة" : "SIMPLE BY DESIGN"}</span>
            <h2>{t.howTitle}</h2>
          </div>
          <div className="steps">
            <div className="step"><span>01</span><div><h3>{t.step1}</h3><p>{t.step1Text}</p></div></div>
            <div className="step"><span>02</span><div><h3>{t.step2}</h3><p>{t.step2Text}</p></div></div>
            <div className="step"><span>03</span><div><h3>{t.step3}</h3><p>{t.step3Text}</p></div></div>
          </div>
        </div>
      </section>

      <footer><a className="brand" href="#"><span className="brand-mark">✦</span><span>MyBeauty <b>AI</b></span></a><p>{t.footer}</p><small>© 2026 MyBeauty AI</small></footer>

      {showModal && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowModal(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
            <span className="modal-star">✦</span>
            <h2 id="modal-title">{t.modalTitle}</h2>
            <p>{t.modalText}</p>
            <button className="primary-button" onClick={() => setShowModal(false)}>{t.close}</button>
          </div>
        </div>
      )}
    </main>
  );
}
