export default function Footer() {
  return (
    <footer className="w-full bg-neutral-900 text-neutral-200 select-none mt-20 pt-10 pb-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between gap-12 pb-8 border-b border-neutral-700">
          {/* Brand and call to action */}
          <div className="flex-1 min-w-[200px]">
            <div className="text-2xl font-extrabold text-yellow-400 mb-2 select-text">Jobhook</div>
            <p className="text-neutral-400 mb-5">Connecting talent with opportunity.<br />Join Jobhook and build your future.</p>
            <a
              href="/auth/register"
              className="inline-block mt-2 px-6 py-2 bg-yellow-400 hover:bg-yellow-300 text-neutral-900 font-bold rounded-full transition"
            >
              Get Started
            </a>
          </div>
          {/* Footer navigation sections */}
          <div className="flex flex-1 flex-wrap gap-12 justify-between text-sm">
            {/* Product */}
            <div>
              <div className="font-bold text-neutral-200 mb-3">Product</div>
              <ul className="space-y-2">
                <li><a href="/jobs" className="hover:text-yellow-400 transition">Browse Jobs</a></li>
                <li><a href="/auth/register" className="hover:text-yellow-400 transition">Post a Job</a></li>
                <li><a href="/dashboard/jobseeker" className="hover:text-yellow-400 transition">Jobseeker Portal</a></li>
                <li><a href="/dashboard/employer" className="hover:text-yellow-400 transition">Employer Dashboard</a></li>
              </ul>
            </div>
            {/* Company */}
            <div>
              <div className="font-bold text-neutral-200 mb-3">Company</div>
              <ul className="space-y-2">
                <li><a href="/about" className="hover:text-yellow-400 transition">About</a></li>
                <li><a href="/contact" className="hover:text-yellow-400 transition">Contact</a></li>
                <li><a href="/careers" className="hover:text-yellow-400 transition">Careers</a></li>
                <li><a href="/partners" className="hover:text-yellow-400 transition">Partners</a></li>
              </ul>
            </div>
            {/* Resources */}
            <div>
              <div className="font-bold text-neutral-200 mb-3">Resources</div>
              <ul className="space-y-2">
                <li><a href="/blog" className="hover:text-yellow-400 transition">Blog</a></li>
                <li><a href="/faq" className="hover:text-yellow-400 transition">FAQ</a></li>
                <li><a href="/privacy" className="hover:text-yellow-400 transition">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-yellow-400 transition">Terms of Service</a></li>
              </ul>
            </div>
            {/* Social */}
            <div>
              <div className="font-bold text-neutral-200 mb-3">Connect</div>
              <ul className="flex gap-4 mt-1">
                <li>
                  <a href="https://twitter.com/" target="_blank" rel="noopener" aria-label="Twitter" className="hover:text-yellow-400 transition">
                    <svg className="w-5 h-5 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.608 1.794-1.574 2.163-2.723-.95.564-2.003.974-3.127 1.195-.897-.959-2.178-1.559-3.594-1.559-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-.422.722-.666 1.561-.666 2.475 0 1.708.87 3.214 2.188 4.099-.807-.026-1.566-.247-2.229-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.693.188-1.452.232-2.224.084.627 1.956 2.444 3.377 4.604 3.417-2.07 1.623-4.678 2.348-7.29 2.04C2.292 21.319 5.02 22 7.726 22c9.142 0 14.307-7.721 13.995-14.646.962-.689 1.797-1.56 2.459-2.549z"/></svg>
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn" className="hover:text-yellow-400 transition">
                    <svg className="w-5 h-5 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.805-1.75-1.797 0-.993.784-1.797 1.75-1.797s1.75.804 1.75 1.797c0 .992-.784 1.797-1.75 1.797zm13.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.872-3.063-1.872 0-2.159 1.46-2.159 2.969v5.698h-3v-10h2.881v1.367h.041c.401-.761 1.377-1.561 2.833-1.561 3.028 0 3.588 1.993 3.588 4.584v5.61z"/></svg>
                  </a>
                </li>
                <li>
                  <a href="https://github.com/" target="_blank" rel="noopener" aria-label="GitHub" className="hover:text-yellow-400 transition">
                    <svg className="w-5 h-5 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297C5.375.297 0 5.654 0 12.297c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.264.793-.582 0-.288-.011-1.247-.016-2.262-3.338.724-4.042-1.415-4.042-1.415-.547-1.387-1.335-1.756-1.335-1.756-1.09-.75.083-.735.083-.735 1.204.084 1.84 1.231 1.84 1.231 1.07 1.838 2.807 1.307 3.495.998.108-.775.417-1.307.76-1.607-2.665-.3-5.467-1.356-5.467-6.035 0-1.332.469-2.423 1.236-3.277-.124-.303-.535-1.523.117-3.176 0 0 1.008-.329 3.301 1.251a11.478 11.478 0 013.002-.404c1.019.004 2.047.138 3.001.404 2.291-1.58 3.297-1.251 3.297-1.251.653 1.653.243 2.873.12 3.176.77.854 1.234 1.945 1.234 3.277 0 4.689-2.807 5.732-5.479 6.028.43.369.823 1.096.823 2.213 0 1.597-.015 2.887-.015 3.282 0 .322.19.696.799.579C20.565 22.092 24 17.592 24 12.297 24 5.654 18.627.297 12 .297z"/></svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Copyright/secondary footer */}
        <div className="pt-8 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-neutral-400 border-t border-neutral-800 mt-8">
          <div>
            © 2025 Jobhook &nbsp;•&nbsp; All rights reserved.
          </div>
          <div>
            Made with <span className="text-pink-400">♥</span> by Jobhook Team
          </div>
        </div>
      </div>
    </footer>
  );
}
