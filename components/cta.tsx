export default function Cta() {
  return (
    <section className="bg-[#FDF8F2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-4xl space-y-12">
            <div className="text-center">
              <h2 className="pb-4 font-nacelle text-3xl font-semibold text-[#4A2E2B] md:text-4xl">
                प्रवेश सुरू - पालकांसाठी सुवर्ण संधी!
              </h2>
              <p className="text-lg text-slate-700/90">
                शैक्षणिक वर्ष २०२६-२७ साठी मर्यादित जागा शिल्लक. पालकांच्या आर्थिक सुलभतेसाठी आम्ही घेऊन आलो आहोत सोपे टप्पे.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <article className="surface-card rounded-3xl p-6">
                <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">प्रवेशावेळी</h3>
                <p className="text-slate-700">
                  फक्त ५०% फी भरून आपल्या पाल्याचा प्रवेश निश्चित करा.
                </p>
              </article>
              <article className="surface-card rounded-3xl p-6">
                <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">दिवाळी सुट्टीत</h3>
                <p className="text-slate-700">
                  उर्वरित ५०% फी जेव्हा बाळ दिवाळीच्या सुट्टीत घरी येईल तेव्हा भरा.
                </p>
              </article>
              <article className="surface-card rounded-3xl p-6">
                <h3 className="mb-3 text-xl font-semibold text-[#4A2E2B]">महत्त्वाची तारीख</h3>
                <p className="text-slate-700">
                  २ जून २०२६ पूर्वी आपला प्रवेश निश्चित करणे आवश्यक आहे.
                </p>
              </article>
            </div>
            <div className="surface-card rounded-3xl p-6">
              <div className="text-center">
                <p className="mb-3 text-sm text-slate-500">
                  📞 Contact details for parents to reach our admissions team.
                </p>
                <h2 className="pb-4 text-2xl font-semibold text-[#4A2E2B]">आजच भेट द्या किंवा संपर्क करा</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-2 font-semibold text-[#4A2E2B]">पत्ता</h3>
                  <p className="text-slate-700">कुर्डूवाडी रोड, तीन रस्ता चौक, पंढरपूर.</p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-[#4A2E2B]">संपर्क अधिकारी</h3>
                  <p className="text-slate-700">📞 प्रा. नवनाथ बावचे सर – ०८३२९१९५९५०</p>
                  <p className="text-slate-700">📞 प्रा. वर्षा बावचे मॅडम – ९१७०३३२४९९</p>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <a
                  className="btn w-full justify-center text-white sm:w-auto"
                  href="tel:+918329195950"
                >
                  फोन करा
                </a>
                <a
                  className="btn w-full justify-center text-white sm:w-auto"
                  href="https://www.google.com/maps/search/%E0%A4%95%E0%A5%81%E0%A4%B0%E0%A4%A1%E0%A5%82%E0%A4%B5%E0%A4%BE%E0%A4%A1%E0%A5%80+%E0%A4%B0%E0%A5%8B%E0%A4%A1,+%E0%A4%A4%E0%A4%BF%E0%A4%A8+%E0%A4%B0%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%BE+%E0%A4%9A%E0%A5%8C%E0%A4%95,+%E0%A4%AA%E0%A4%A8%E0%A4%A5%E0%A4%B0%E0%A4%AA%E0%A5%82%E0%A4%B0"
                  target="_blank"
                  rel="noreferrer"
                >
                  गूगल मॅपवर रस्ता पाहा
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
