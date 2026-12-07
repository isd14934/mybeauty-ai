

"use client";

import { useState } from "react";

export default function ConsultationPage() {
  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [category, setCategory] = useState("skin");
  const [skinType, setSkinType] = useState("");
  const [hairType, setHairType] = useState("");
  const [goal, setGoal] = useState("");

  const ar = language === "ar";

  const submitForm = () => {
    alert(
      ar
        ? "تم تسجيل اختياراتك بنجاح! سنضيف التحليل الذكي في الخطوة القادمة."
        : "Your choices have been saved! AI analysis will be added next."
    );
  };

  return (
    <main className="consultation-page" dir={ar ? "rtl" : "ltr"}>
      <header className="consultation-header">
        <a href="/">✦ MyBeauty AI</a>
        <button onClick={() => setLanguage(ar ? "en" : "ar")}>
          {ar ? "English" : "العربية"}
        </button>
      </header>

      <section className="consultation-content">
        <span className="consultation-label">
          MYBEAUTY AI · PERSONAL CARE
        </span>

        <h1>
          {ar
            ? "اكتشف روتين العناية المناسب لك"
            : "Discover your personal care routine"}
        </h1>

        <p>
          {ar
            ? "أجب عن بعض الأسئلة البسيطة لنساعدك في اختيار روتين العناية المناسب."
            : "Answer a few simple questions to discover a care routine that suits your needs."}
        </p>

        <div className="consultation-card">
          <h2>{ar ? "1. ماذا تريد أن تستكشف؟" : "1. What would you like to explore?"}</h2>

          <div className="choice-grid">
            {[
              ["skin", "🌸", "العناية بالبشرة", "Skincare"],
              ["hair", "🌿", "العناية بالشعر", "Haircare"],
              ["personal", "✨", "العناية الشخصية", "Personal care"],
              ["style", "🎨", "تنسيق المظهر", "Personal style"],
            ].map(([value, emoji, arabic, english]) => (
              <button
                key={value}
                className={`choice ${category === value ? "selected" : ""}`}
                onClick={() => setCategory(value)}
              >
                <span>{emoji}</span>
                {ar ? arabic : english}
              </button>
            ))}
          </div>

          {category === "skin" && (
            <>
              <h2>{ar ? "2. ما نوع بشرتك؟" : "2. What is your skin type?"}</h2>
              <select value={skinType} onChange={(e) => setSkinType(e.target.value)}>
                <option value="">{ar ? "اختر نوع البشرة" : "Choose skin type"}</option>
                <option value="dry">{ar ? "جافة" : "Dry"}</option>
                <option value="oily">{ar ? "دهنية" : "Oily"}</option>
                <option value="combination">{ar ? "مختلطة" : "Combination"}</option>
                <option value="sensitive">{ar ? "حساسة" : "Sensitive"}</option>
                <option value="normal">{ar ? "عادية" : "Normal"}</option>
                <option value="unknown">{ar ? "لا أعرف" : "Not sure"}</option>
              </select>
            </>
          )}

          {category === "hair" && (
            <>
              <h2>{ar ? "2. ما طبيعة شعرك؟" : "2. What is your hair type?"}</h2>
              <select value={hairType} onChange={(e) => setHairType(e.target.value)}>
                <option value="">{ar ? "اختر طبيعة الشعر" : "Choose hair type"}</option>
                <option value="straight">{ar ? "ناعم" : "Straight"}</option>
                <option value="wavy">{ar ? "متموج" : "Wavy"}</option>
                <option value="curly">{ar ? "مجعد" : "Curly"}</option>
                <option value="coily">{ar ? "شديد التجعد" : "Coily"}</option>
                <option value="unknown">{ar ? "لا أعرف" : "Not sure"}</option>
              </select>
            </>
          )}

          <h2>{ar ? "3. ما هدفك من العناية؟" : "3. What is your care goal?"}</h2>
          <select value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="">{ar ? "اختر هدفك" : "Choose your goal"}</option>
            <option value="hydration">{ar ? "الترطيب" : "Hydration"}</option>
            <option value="daily-care">{ar ? "العناية اليومية" : "Daily care"}</option>
            <option value="shine">{ar ? "النضارة والاهتمام بالمظهر" : "Freshness and self-care"}</option>
            <option value="simple-routine">{ar ? "روتين بسيط" : "A simple routine"}</option>
          </select>

          <button className="submit-consultation" onClick={submitForm}>
            {ar ? "إرسال الإجابات" : "Submit answers"} →
          </button>
        </div>

        <a className="back-home" href="/">
          {ar ? "العودة إلى الصفحة الرئيسية" : "Back to home"}
        </a>
      </section>
    </main>
  );
}
