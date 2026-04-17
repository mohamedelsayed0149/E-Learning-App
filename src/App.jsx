const services = [
  {
    icon: '</>',
    title: 'Web Development',
    description:
      'Fast, responsive, and modern websites built with the latest technologies.',
  },
  {
    icon: '▢',
    title: 'Mobile Development',
    description:
      'Beautiful and powerful mobile apps for iOS and Android platforms.',
  },
  {
    icon: '◍',
    title: 'Digital Solutions',
    description: 'Smart systems and custom software that solve real business problems.',
  },
]

const projects = [
  {
    title: 'Online Marketing Dashboard',
    description:
      'Developed a custom analytics dashboard to track marketing performance.',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Built a robust and user-friendly online store for a growing brand.',
  },
  {
    title: 'Fintech Mobile App',
    description: 'Created an innovative mobile app for managing finances on the go.',
  },
]

const testimonials = [
  {
    name: 'Anna Williams',
    role: 'Founder, Tech Solutions',
    body: 'ZAKYD transformed our idea into a fully functional application.',
  },
  {
    name: 'Michael Chen',
    role: 'CEO, Innovatech',
    body: 'The ZAKYD team delivered exceptional results, on time and on budget.',
  },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="text-3xl font-extrabold tracking-tight text-blue-700">Z<span className="text-indigo-500">K</span>YD</div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {['Home', 'Services', 'About', 'Contact'].map((link) => (
            <a
              className={`transition hover:text-indigo-600 ${
                link === 'Home' ? 'border-b-2 border-indigo-500 pb-1 text-indigo-600' : ''
              }`}
              href="#"
              key={link}
            >
              {link}
            </a>
          ))}
        </nav>
        <button className="button-primary">Get Started</button>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <div>
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
        <section className="grid gap-10 pb-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="section-badge">Build. Innovate. Grow.</span>
            <h1 className="mt-4 text-5xl font-extrabold leading-tight text-slate-900">
              We Build Digital <span className="bg-gradient-to-r from-blue-600 to-violet-500 bg-clip-text text-transparent">Solutions</span>{' '}
              That Work.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Zakyd helps businesses turn ideas into powerful digital products with clean code and great design.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button className="button-primary">Get Started</button>
              <button className="text-sm font-semibold text-slate-900">▶ See How it Works</button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 border-t border-slate-200 pt-6">
              {[
                ['50+', 'Projects Completed'],
                ['20+', 'Happy Clients'],
                ['99%', 'Client Satisfaction'],
              ].map(([value, label]) => (
                <div className="border-r border-slate-200 pr-4 last:border-r-0" key={label}>
                  <p className="text-4xl font-bold text-slate-900">{value}</p>
                  <p className="text-sm text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-10 text-center shadow-card">
            <div className="text-7xl font-black tracking-tight text-blue-700">
              Z<span className="text-indigo-500">K</span>
            </div>
            <p className="mt-3 text-5xl font-bold tracking-wide text-blue-800">ZAKYD</p>
          </div>
        </section>

        <section className="py-8 text-center">
          <span className="section-badge">Our Services</span>
          <h2 className="mt-4 text-5xl font-bold text-slate-900">What We Do</h2>
          <p className="mt-3 text-lg text-slate-600">We provide end-to-end digital solutions to help your business grow.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article className="card text-left" key={service.title}>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl font-bold text-indigo-600">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-slate-600">{service.description}</p>
                <button className="mt-5 text-sm font-semibold text-indigo-600">Learn More →</button>
              </article>
            ))}
          </div>
        </section>

        <section className="py-8 text-center">
          <span className="section-badge">Recent Projects</span>
          <h2 className="mt-4 text-5xl font-bold text-slate-900">Our Latest Projects</h2>
          <p className="mt-3 text-lg text-slate-600">Here are some of our recent software development projects.</p>
          <div className="mt-10 grid gap-5 text-left md:grid-cols-3">
            {projects.map((project) => (
              <article className="card overflow-hidden" key={project.title}>
                <div className="h-40 rounded-xl bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-500" />
                <h3 className="mt-4 text-3xl font-bold text-slate-900">{project.title}</h3>
                <p className="mt-2 text-slate-600">{project.description}</p>
                <button className="mt-4 text-sm font-semibold text-indigo-600">View Case Study →</button>
              </article>
            ))}
          </div>
        </section>

        <section className="py-8 text-center">
          <span className="section-badge">Client Testimonials</span>
          <h2 className="mt-4 text-5xl font-bold text-slate-900">What Our Clients Say</h2>
          <p className="mt-3 text-lg text-slate-600">Trusted by businesses worldwide.</p>
          <div className="mt-10 grid gap-5 text-left md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <article className="card" key={testimonial.name}>
                <h3 className="text-3xl font-bold text-slate-900">{testimonial.name}</h3>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
                <p className="mt-4 text-slate-700">{testimonial.body}</p>
                <p className="mt-4 text-indigo-500">★★★★★</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-8 rounded-3xl bg-gradient-to-r from-indigo-100 via-indigo-50 to-white p-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-5xl font-bold text-slate-900">Ready to Start Your Next Project?</h2>
            <p className="mt-3 text-lg text-slate-600">Let’s work together and build something amazing.</p>
            <button className="button-primary mt-7">Get Started</button>
          </div>
          <div className="h-56 rounded-3xl bg-white/80 p-6 shadow-card">
            <div className="flex h-full items-end justify-end rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 p-6">
              <span className="text-4xl font-black text-blue-700">ZK</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-4">
          <div>
            <div className="text-3xl font-extrabold text-blue-700">ZAKYD</div>
            <p className="mt-3 text-slate-600">Building digital products that drive success.</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li>Home</li>
              <li>Services</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Services</h3>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li>Web Development</li>
              <li>Mobile Development</li>
              <li>Digital Solutions</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Follow Us</h3>
            <p className="mt-3 text-slate-600">LinkedIn · GitHub · Twitter</p>
          </div>
        </div>
        <div className="mx-auto w-full max-w-6xl border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
          © 2026 Zakyd. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
