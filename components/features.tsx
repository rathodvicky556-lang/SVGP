export default function Features() {
  return (
    <section className="bg-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-4 text-center md:pb-12">
            <h2 className="pb-4 font-nacelle text-3xl font-semibold text-white md:text-4xl">
              भव्य परिसर आणि जागतिक दर्जाच्या सुविधा
            </h2>
            <p className="text-lg text-slate-300/90">
              आम्ही विद्यार्थ्यांच्या राहण्याची, खाण्याची आणि आरोग्याची संपूर्ण काळजी घेतो. घरगुती वातावरणात मुले सुरक्षितपणे शिकतात.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="surface-card-dark rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-amber-200">🛏️ सुरक्षित वसतिगृह (Hostel)</h3>
              <p className="text-slate-300">
                प्रत्येक विद्यार्थ्यासाठी स्वतंत्र बेड आणि स्वच्छ, हवेशीर खोल्या.
              </p>
            </article>
            <article className="surface-card-dark rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-amber-200">🍲 सकस आणि सुग्रास आहार (Mess)</h3>
              <p className="text-slate-300">
                तज्ज्ञांच्या देखरेखीखाली तयार केलेले पौष्टिक आणि शाकाहारी भोजन.
              </p>
            </article>
            <article className="surface-card-dark rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-amber-200">🧘 योग आणि ध्यान (Yoga Hall)</h3>
              <p className="text-slate-300">
                शारीरिक आणि मानसिक आरोग्यासाठी रोज सकाळी योगासने आणि ध्यान.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
