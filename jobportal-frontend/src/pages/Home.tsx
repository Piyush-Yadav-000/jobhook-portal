import Marquee from "react-fast-marquee";

export default function Home() {
  return (
    <div className="bg-white w-full min-h-screen px-2 pt-6 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-center min-h-[580px] rounded-2xl bg-white shadow-lgpx-6 sm:px-12 py-16 gap-10">
          <div className="flex-1 space-y-5 md:pr-6">
            <div className="flex gap-2 items-center select-none">
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-400"></span>
              <span className="text-xl font-semibold text-gray-500">Jobhook</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              Connecting Talent<br />
              with Opportunities
            </h1>
            <p className="mt-2 text-lg text-gray-600 max-w-[38ch]">
              Our platform is designed to connect talented individuals like you with a vast array of job openings across various industries and sectors.
            </p>
            <div className="flex flex-col md:flex-row gap-3 items-center mt-4">
              <a href="/jobs" className="px-7 py-3 bg-yellow-400 hover:bg-yellow-500 font-bold rounded-full shadow transition text-gray-900 text-lg">
                Start Exploring Jobs
              </a>
              <span className="text-sm text-gray-400">or</span>
              <a href="/auth/register" className="px-7 py-3 border-2 border-yellow-400 hover:bg-yellow-50 rounded-full font-semibold text-gray-700 text-lg transition">
                Get Started
              </a>
            </div>
            <div className="flex gap-2 items-center mt-5">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" className="w-7 h-7 rounded-full border-2 border-yellow-400" />
              <img src="https://randomuser.me/api/portraits/women/43.jpg" alt="" className="w-7 h-7 rounded-full border-2 border-yellow-400" />
              <span className="ml-2 text-sm text-gray-500">100k+ Satisfied Users</span>
            </div>
          </div>

          {/* Visual mockup box on right */}
          <div className="flex-1 flex  items-center">
            <div className="px-10 py- flex flex-col justify-start items-center min-w-[390px] max-w-3xl md:max-w-sm">
              <img
                alt="Talented job seeker"
                className="w-80 h-80 object-cover mb-2 mx-auto"
                src="https://png.pngtree.com/png-clipart/20250126/original/pngtree-professional-3d-businessman-character-design-in-formal-suit-png-image_20341392.png"
                height={100} />
              <div className="text-2xl font-extrabold font-sans text-gray-800 mb-5 text-center w-full">
                What type of job are you looking for ?
              </div>
              <div className="flex gap-3 flex-wrap justify-center w-full">
                <span className="px-4 py-1.5 rounded-xl bg-white shadow-md text-gray-800 font-semibold text-sm transition hover:bg-green-50">Design</span>
                <span className="px-4 py-1.5 rounded-xl bg-white shadow-md text-gray-800 font-semibold text-sm transition hover:bg-green-50">Development</span>
                <span className="px-4 py-1.5 rounded-xl bg-white shadow-md text-gray-800 font-semibold text-sm transition hover:bg-green-50">Sales</span>
              </div>
            </div>
          </div>

        </div>

        {/* Marquee: Company logos */}
        <div className="w-full mt-25">
          <Marquee gradient={false} speed={50}>
            <div className="flex items-center gap-16">
              <img src="https://cdn.worldvectorlogo.com/logos/oracle-6.svg" alt="Oracle" className="h-8  hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/facebook-5.svg" alt="Facebook" className="h-7  hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/google-1-1.svg" alt="Google" className="h-7  hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/spotify-2.svg" alt="Spotify" className="h-8 hover:grayscale-0 transition" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" className="h-8  hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/microsoft-6.svg" alt="Microsoft" className="h-6 hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/github-icon-1.svg" alt="Github" className="h-7  hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/logo-amazon.svg" alt="Amazon" className="h-7  hover:grayscale-0 transition" />
              <img src="https://cdn.worldvectorlogo.com/logos/intel-7.svg" alt="Intel" className="h-7 hover:grayscale-0 transition pr-9" />
            </div>
          </Marquee>
        </div>

        {/* Steps Section */}
        <div className="mt-40 text-center p-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">Easy to Use, Easy to Apply</h2>
          <div className="text-gray-400 mb-10">How it works</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 mt-8 relative">

            {/* Step 1 */}
            <div className="rounded-2xl bg-purple-50 p-12 shadow hover:shadow-xl border border-purple-200 transition flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-4 shadow-md">1</div>
              <div className="font-semibold text-lg text-purple-900 mb-1">Sign Up For Jobhook</div>
              <div className="text-sm text-gray-500 mb-3">Create your free account in seconds and unlock curated job listings.</div>
              <input className="w-full bg-white border border-gray-300 px-3 py-2 rounded-lg mb-2 focus:ring-2 focus:ring-purple-200" placeholder="Email" />
              <button className="w-full mt-1 bg-purple-600 hover:bg-purple-700 text-white rounded-lg py-2 font-bold transition">Register</button>
            </div>

            {/* Arrow for desktop */}
            <div className="hidden sm:block absolute left-1/3 top-1/2 -translate-y-1/2">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path stroke="#cdcde6" strokeWidth="3" strokeLinecap="round" d="M10 20h20m0 0l-6-6m6 6l-6 6" /></svg>
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl bg-pink-50 p-8 shadow hover:shadow-xl border border-pink-200 transition flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-pink-500 text-white flex items-center justify-center text-2xl font-bold mb-4 shadow-md">2</div>
              <div className="font-semibold text-lg text-pink-900 mb-1">Find a job you <span className="italic">like</span></div>
              <div className="text-sm text-gray-500 mb-3">Browse curated openings and search by title, skills, or company filters.</div>
              <input className="w-full bg-white border border-gray-300 px-3 py-2 rounded-lg mb-2 focus:ring-2 focus:ring-pink-200" placeholder="Search for Jobs..." />
              <button className="w-full mt-1 bg-pink-600 hover:bg-pink-700 text-white rounded-lg py-2 font-bold transition">Search</button>
            </div>

            {/* Arrow for desktop */}
            <div className="hidden sm:block absolute left-2/3 top-1/2 -translate-y-1/2">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path stroke="#f6cd70" strokeWidth="3" strokeLinecap="round" d="M10 20h20m0 0l-6-6m6 6l-6 6" /></svg>
            </div>

            {/* Step 3 */}
            <div className="rounded-2xl bg-yellow-50 p-8 shadow hover:shadow-xl border border-yellow-200 transition flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-yellow-400 text-gray-900 flex items-center justify-center text-2xl font-bold mb-4 shadow-md">3</div>
              <div className="font-semibold text-lg text-yellow-800 mb-1">Apply to your choice</div>
              <div className="text-sm text-gray-600 mb-3">Submit with 1-click, track interviews, and get hired faster.</div>
              <button className="w-full mt-6 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg py-2 font-bold transition">Apply Now</button>
            </div>
          </div>
        </div>


        {/* Trusted By Section */}
        <div className="mt-28 text-center p-16">
          <h3 className="text-2xl md:text-5xl font-bold text-gray-900 mb-3">Trusted by leading companies</h3>
          <p className="text-gray-500 mb-8">Companies that rely on Jobhook for the best talent and hiring matches.</p>
          <div className="flex flex-wrap justify-center gap-10 items-center opacity-90">
            <img src="https://cdn.worldvectorlogo.com/logos/google-cloud-1.svg" alt="Google" className="h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" className="h-8" />
            <img src="https://cdn.worldvectorlogo.com/logos/aws-2.svg" alt="AWS" className="h-8" />
            <img src="https://cdn.worldvectorlogo.com/logos/microsoft-6.svg" alt="Microsoft" className="h-8 rounded" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png" alt="Google Cloud" className="h-8" />
            <img src="https://cdn.worldvectorlogo.com/logos/linkedin-logo-2013-1.svg" alt="LinkedIn" className="h-8 rounded" />
            <img src="https://cdn.worldvectorlogo.com/logos/uber-2.svg" alt="Uber" className="h-7" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="Nike" className="h-8" />
          </div>
        </div>

        {/* Featured Jobs Section */}
        <div className="mt-32 max-w-5xl mx-auto text-center">
          <h1 className="text-2xl md:text-5xl font-bold text-gray-900 mb-4">Featured Opportunities</h1>
          <p className="text-gray-600 mb-10">Some of the hottest jobs open right now – apply fast to boost your career!</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-9">
            <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:bg-yellow-50 transition flex flex-col items-start">
              <div className="mb-3 px-3 py-1 rounded text-xs bg-pink-100 text-pink-700 font-semibold">Hybrid</div>
              <div className="font-bold text-lg text-gray-800 mb-1">Product Designer</div>
              <div className="text-sm text-gray-500 mb-4">Spotify • Bengaluru, India</div>
              <div className="flex gap-2 mb-2">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold">Full-Time</span>
                <span className="bg-gray-200 text-gray-900 px-2 py-1 rounded text-xs font-semibold">₹12L – ₹20L</span>
              </div>
              <button className="mt-2 ml-auto px-5 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-full transition">Apply</button>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:bg-purple-50 transition flex flex-col items-start">
              <div className="mb-3 px-3 py-1 rounded text-xs bg-purple-100 text-purple-700 font-semibold">Remote</div>
              <div className="font-bold text-lg text-gray-800 mb-1">Backend Developer</div>
              <div className="text-sm text-gray-500 mb-4">Amazon • Pune, India</div>
              <div className="flex gap-2 mb-2">
                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs font-semibold">Full-Time</span>
                <span className="bg-gray-200 text-gray-900 px-2 py-1 rounded text-xs font-semibold">₹15L – ₹28L</span>
              </div>
              <button className="mt-2 ml-auto px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full transition">Apply</button>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:bg-green-50 transition flex flex-col items-start">
              <div className="mb-3 px-3 py-1 rounded text-xs bg-green-100 text-green-700 font-semibold">Onsite</div>
              <div className="font-bold text-lg text-gray-800 mb-1">Growth Analyst</div>
              <div className="text-sm text-gray-500 mb-4">LinkedIn • Hyderabad, India</div>
              <div className="flex gap-2 mb-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-semibold">Internship</span>
                <span className="bg-gray-200 text-gray-900 px-2 py-1 rounded text-xs font-semibold">₹20k/month</span>
              </div>
              <button className="mt-2 ml-auto px-5 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition">Apply</button>
            </div>
          </div>


          {/* Testimonials Section */}
          <div className="mt-32 pb-24 p-12 relative bg-gradient-to-br from-yellow-50/80 via-white to-purple-50/60 rounded-3xl shadow-inner">
            {/* Decorative SVG background graphics */}
            <svg viewBox="0 0 100 100" className="hidden md:block absolute -left-20 top-16 w-32 h-32 opacity-40">
              ircle cx="50" cy="50" r="48" fill="#f6cd70"
            </svg>
            <svg viewBox="0 0 100 100" className="hidden md:block absolute -right-20 bottom-8 w-40 h-40 opacity-25">
              <rect x="10" y="10" width="80" height="80" fill="#d1bbfb" rx="24" />
            </svg>

            <div className="max-w-5xl mx-auto text-center relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Check Our Reviews</h3>
              <p className="text-gray-600 mb-12">Hear what real users and partners say about Jobhook</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-2">
                {/* Testimonial 1 */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col items-center relative overflow-visible">
                  <img
                    src="https://randomuser.me/api/portraits/men/36.jpg"
                    alt="reviewer"
                    className="w-24 h-24 object-cover rounded-full border-4 border-yellow-300 shadow-lg -mt-16 mb-2"
                  />
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) =>
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955
              6.561.955-4.756 4.635 1.122 6.545z" />
                      </svg>
                    )}
                  </div>
                  <p className="font-medium text-lg text-gray-800 mb-2">
                    “The smartest way I’ve found my last 2 jobs — super simple and great company matches.”
                  </p>
                  <div className="text-sm text-gray-500">— Ankit Patel, Product Designer</div>
                </div>
                {/* Testimonial 2 */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col items-center relative overflow-visible">
                  <img
                    src="https://randomuser.me/api/portraits/women/51.jpg"
                    alt="reviewer"
                    className="w-24 h-24 object-cover rounded-full border-4 border-pink-300 shadow-lg -mt-16 mb-2"
                  />
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) =>
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955
              6.561.955-4.756 4.635 1.122 6.545z" />
                      </svg>
                    )}
                  </div>
                  <p className="font-medium text-lg text-gray-800 mb-2">
                    “We’ve hired exceptional remote engineers with Jobhook — our time to hire dropped 75%.”
                  </p>
                  <div className="text-sm text-gray-500">— Priya Menon, Tech Recruiter (Meta)</div>
                </div>
                {/* Testimonial 3 */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col items-center relative overflow-visible">
                  <img
                    src="https://randomuser.me/api/portraits/men/89.jpg"
                    alt="reviewer"
                    className="w-24 h-24 object-cover rounded-full border-4 border-green-300 shadow-lg -mt-16 mb-2"
                  />
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) =>
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955
              6.561.955-4.756 4.635 1.122 6.545z" />
                      </svg>
                    )}
                  </div>
                  <p className="font-medium text-lg text-gray-800 mb-2">
                    “Best career portal for graduates. I got my first interview within a week!”
                  </p>
                  <div className="text-sm text-gray-500">— Ramesh Kumar, UI/UX Fresher</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>


  );
}
