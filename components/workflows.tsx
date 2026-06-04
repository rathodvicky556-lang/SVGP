export default function Workflows() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
            <h2 className="pb-4 font-nacelle text-3xl font-semibold text-[#4A2E2B] md:text-4xl">
              आमची ठळक वैशिष्ट्ये
            </h2>
            <p className="text-lg text-slate-700/90">
              आम्ही विद्यार्थ्यांच्या उज्ज्वल भविष्यासाठी शैक्षणिक गुणवत्ता, स्पर्धा तयारी आणि संस्कार यांचा समतोल राखतो.
            </p>
          </div>
          <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">🎓 १००% निकाल</h3>
              <p className="text-slate-700">
                आमची एसएससी (SSC) बोर्ड परीक्षेची १००% निकालाची उत्तम परंपरा.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">🏆 स्पर्धा परीक्षा तयारी</h3>
              <p className="text-slate-700">
                नेहमीच्या अभ्यासासोबतच IIT Foundation, NMMS आणि नवोदय परीक्षांचे विशेष मार्गदर्शन.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">🧘 संस्कारयुक्त शिक्षण</h3>
              <p className="text-slate-700">
                मुलांमध्ये नैतिक मूल्ये आणि शिस्त रुजवण्यासाठी विशेष वर्ग.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">💻 आधुनिक शिक्षण</h3>
              <p className="text-slate-700">
                संगणक लॅब (Computer Lab) आणि स्पोकन इंग्लिशवर (Spoken English) विशेष भर.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
