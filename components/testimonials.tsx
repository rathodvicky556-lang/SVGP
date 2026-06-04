export default function Testimonials() {
  return (
    <section className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="pb-4 font-nacelle text-3xl font-semibold text-[#4A2E2B] md:text-4xl">
              अभ्यासासोबतच कला आणि क्रीडा क्षेत्रातील प्रगती
            </h2>
            <p className="text-lg text-slate-700/90">
              विद्यार्थ्यांच्या सुप्त गुणांना वाव देण्यासाठी आमच्याकडे क्रीडा, संगीत, नृत्य आणि वक्तृत्व स्पर्धांचे वर्षभर आयोजन केले जाते.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">🎵 संगीत आणि वादन</h3>
              <p className="text-slate-700">
                गायन, तबला आणि हार्मोनियमचे शास्त्रोक्त शिक्षण.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">⚽ क्रीडा विभाग</h3>
              <p className="text-slate-700">
                मैदानी खेळ जसे की खो-खो, कबड्डी, फुटबॉल आणि बुद्धीबळ (Chess) यांचे प्रशिक्षण.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">🗣️ वक्तृत्व आणि अभिनय</h3>
              <p className="text-slate-700">
                स्टेज डेअरिंग वाढवण्यासाठी विशेष सांस्कृतिक कार्यक्रम.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
