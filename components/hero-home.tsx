import Image from "next/image"; // Import the Next.js Image component
import VideoThumb from "@/public/images/hero-image-01.jpg";
// import ModalVideo from "@/components/modal-video"; // Remove the unused import

export default function HeroHome() {
  return (
    <section className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-20">
            <h1
              className="pb-5 font-nacelle text-4xl font-semibold text-[#4A2E2B] md:text-5xl"
              data-aos="fade-up"
            >
              श्री विठ्ठल गुरुकुल, पंढरपूर
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-4 text-lg text-slate-700"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                इयत्ता ५ वी ते १० वी | निवासी शाळा | सेमी-इंग्रजी माध्यम
              </p>
              <p
                className="mb-8 text-base text-slate-600"
                data-aos="fade-up"
                data-aos-delay={300}
              >
                "इथला संस्कार, तिथला आधार." आपल्या पाल्याच्या उज्ज्वल भविष्यासाठी आणि सर्वांगीण विकासासाठी एक आदर्श निवासी शाळा. शैक्षणिक उत्कृष्टतेसोबतच उत्तम संस्कारांची खात्री.
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <a
                    className="btn mb-4 w-full text-white shadow-sm sm:mb-0 sm:w-auto"
                    href="#0"
                  >
                    <span className="relative inline-flex items-center">
                      आजच प्रवेश निश्चित करा ➔
                    </span>
                  </a>
                </div>
                <div data-aos="fade-up" data-aos-delay={600}>
                  <a
                    className="btn btn-secondary relative w-full text-[#4A2E2B] sm:ml-4 sm:w-auto"
                    href="#0"
                  >
                    अधिक माहिती
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Replaced ModalVideo with a static Image component */}
          <div className="flex justify-center" data-aos="fade-up" data-aos-delay={800}>
            <Image
              src={VideoThumb}
              width={1104}
              height={576}
              alt="School Campus"
              className="rounded-3xl shadow-2xl"
              priority // This tells Next.js to load this image early for better performance
            />
          </div>

        </div>
      </div>
    </section>
  );
}