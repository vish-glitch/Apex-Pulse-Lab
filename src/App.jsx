export default function ApexPulseLabWebsite() {
  const transformationPhysics = [
    'Consistency compounds.',
    'Weekly wins build momentum.',
    'Structure removes guesswork.',
    'Systems outperform motivation.',
  ];

  const weeklyPath = [
    {
      week: 'Week 1',
      title: 'Assessment & Calibration',
      desc: 'Body analysis, onboarding strategy call, goal mapping, recovery & lifestyle audit.',
      unlock: 'Transformation Blueprint Unlocked',
    },
    {
      week: 'Week 2–3',
      title: 'Momentum Phase',
      desc: 'Nutrition targets, workout system, app onboarding, consistency scoring begins.',
      unlock: 'Streak System Activated',
    },
    {
      week: 'Week 4–6',
      title: 'Gamified Progression',
      desc: 'Mid-week follow-up calls, analytics tracking, physique check-ins, habit multipliers.',
      unlock: 'Level Up Achieved',
    },
    {
      week: 'Week 7–9',
      title: 'Body Recomposition',
      desc: 'Advanced progression, adherence optimization, physique refinement protocols.',
      unlock: 'Elite Phase Unlocked',
    },
    {
      week: 'Week 10–12',
      title: 'Peak Transformation',
      desc: 'Final optimization, transformation reveal, strategy calls, long-term sustainability plan.',
      unlock: 'Apex Transformation Complete',
    },
  ];

  const testimonials = [
    {
      name: 'Shree Ram',
      role: 'IT Professional',
      result: '-12 KG FAT LOSS',
      quote: 'Lost fat, rebuilt confidence.',
      image: '/mnt/data/Screenshot 2026-05-15 003112.png',
    },
    {
      name: 'Lavanya',
      role: 'Home Maker',
      result: '-7 KG FAT LOSS',
      quote: 'Consistency finally became easy.',
      image: '/mnt/data/Screenshot 2026-05-15 003118.png',
    },
    {
      name: 'Tarun',
      role: 'College Student',
      result: '+5 KG LEAN MUSCLE',
      quote: 'Gained muscle, built discipline.',
      image: '/mnt/data/Screenshot 2026-05-15 003125.png',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(0,180,255,0.15),transparent_35%),radial-gradient(circle_at_bottom,rgba(0,140,255,0.12),transparent_40%)]" />

      <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-[0.25em] text-cyan-300">
              APEX PULSE LAB
            </h1>
            <p className="text-xs text-white/50 tracking-[0.2em] uppercase">
              By Vishvaa Srinivasan
            </p>
          </div>

          <a
            href="https://wa.me/918925792002?text=Hi%20Apex%20Pulse%20Lab%2C%20I%20want%20to%20know%20more%20about%20the%20coaching%20program."
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-cyan-400 text-black font-bold hover:scale-105 transition-all duration-300"
          >
            Talk To Our Team
          </a>
        </div>
      </nav>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 text-sm mb-8">
                <div className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />
                The Transformation Journey
              </div>

              <h2 className="text-5xl md:text-8xl font-black leading-[0.88] uppercase mb-8">
                WHY MOST PEOPLE
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-300 to-orange-400">
                  NEVER REACH
                </span>
                THEIR GOAL BODY.
              </h2>

              <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
                Most people are not lazy. They just don't have a system built for real life.
              </p>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-cyan-400/20 blur-3xl opacity-40 group-hover:opacity-60 transition-all duration-500" />

              <div className="relative overflow-hidden rounded-[40px] border border-cyan-400/20 bg-white/5 backdrop-blur-2xl min-h-[720px]">
                {/* Replace this src with your final graded hero image */}
                <img
                  src="YOUR_HERO_IMAGE_HERE"
                  alt="Apex Pulse Lab Hero"
                  className="w-full h-full object-cover object-center opacity-90 group-hover:scale-[1.02] transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          <div className="space-y-32">
            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
              <div className="space-y-8 sticky top-32 self-start">
                <div className="text-cyan-300 uppercase tracking-[0.3em] text-sm">
                  Problem 01
                </div>

                <h3 className="text-5xl font-black leading-tight">
                  “I don’t know
                  <span className="block text-white/50">what to eat or how to train.”</span>
                </h3>

                <p className="text-white/65 text-xl leading-relaxed">
                  Indian clients are overloaded with conflicting advice, random diets, and unsustainable workout plans.
                </p>
              </div>

              <div className="rounded-[40px] border border-red-400/20 bg-gradient-to-b from-red-500/10 to-transparent backdrop-blur-2xl p-10 min-h-[420px] flex items-center justify-center">
                <div className="space-y-6 w-full">
                  <div className="h-5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-1/4 bg-gradient-to-r from-red-300 to-orange-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    {['Keto', 'Intermittent Fasting', 'Bro Split', 'Cardio Only'].map((item, index) => (
                      <div
                        key={index}
                        className="p-5 rounded-2xl bg-black/40 border border-white/10 text-white/70"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
              <div className="order-2 lg:order-1 rounded-[40px] border border-orange-400/20 bg-gradient-to-b from-orange-500/10 to-transparent backdrop-blur-2xl p-10 min-h-[420px] flex items-center justify-center">
                <div className="space-y-6 w-full">
                  <div className="flex justify-between text-white/50 text-sm uppercase tracking-[0.2em]">
                    <span>Work</span>
                    <span>Family</span>
                    <span>Stress</span>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
                    <div className="text-5xl font-black text-orange-300 mb-4">24/7</div>
                    <div className="text-white/70 text-xl">
                      Busy schedules leave no energy to think about fitness.
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2 space-y-8 sticky top-32 self-start">
                <div className="text-cyan-300 uppercase tracking-[0.3em] text-sm">
                  Problem 02
                </div>

                <h3 className="text-5xl font-black leading-tight">
                  “Life feels
                  <span className="block text-white/50">too busy to stay consistent.”</span>
                </h3>

                <p className="text-white/65 text-xl leading-relaxed">
                  Most programs are not designed around real Indian schedules, travel, work pressure, and family responsibilities.
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
              <div className="space-y-8 sticky top-32 self-start">
                <div className="text-cyan-300 uppercase tracking-[0.3em] text-sm">
                  Problem 03
                </div>

                <h3 className="text-5xl font-black leading-tight">
                  “I quit after
                  <span className="block text-white/50">2 weeks.”</span>
                </h3>

                <p className="text-white/65 text-xl leading-relaxed">
                  Motivation fades quickly when there’s no accountability, no structure, and no visible progress.
                </p>
              </div>

              <div className="rounded-[40px] border border-yellow-400/20 bg-gradient-to-b from-yellow-500/10 to-transparent backdrop-blur-2xl p-10 min-h-[420px] flex items-center justify-center">
                <div className="w-full space-y-8">
                  <div className="text-center text-6xl font-black text-yellow-300">
                    DAY 14
                  </div>

                  <div className="h-5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-1/3 bg-gradient-to-r from-yellow-300 to-orange-300" />
                  </div>

                  <div className="text-center text-white/60 text-xl">
                    Motivation crashes without systems.
                  </div>
                </div>
              </div>
            </div>

            <div className="relative py-32">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_50%)]" />

              <div className="relative text-center max-w-5xl mx-auto mb-24">
                <div className="text-cyan-300 uppercase tracking-[0.3em] text-sm mb-6">
                  Introducing
                </div>

                <h2 className="text-6xl md:text-8xl font-black leading-[0.9] uppercase mb-8">
                  THE
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
                    APEX PULSE SYSTEM
                  </span>
                </h2>

                <p className="text-xl text-white/65 leading-relaxed max-w-3xl mx-auto">
                  A premium transformation operating system designed to simplify fitness, build momentum, and help clients transform sustainably at their own pace.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {[
                  {
                    title: 'Professional nutrition & workout guidance based on your lifestyle',
                    image:
                      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop',
                  },
                  {
                    title: 'Weekly strategy calls + mid-week accountability calls',
                    image:
                      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
                  },
                  {
                    title: 'Progress tracking via premium app analytics',
                    image:
                      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
                  },
                  {
                    title: 'Small weekly goals that keep you motivated',
                    image:
                      'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
                  },
                  {
                    title: 'Progress at your own sustainable pace',
                    image:
                      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop',
                  },
                  {
                    title: 'Healthy transformations built for long-term consistency',
                    image:
                      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-[32px] border border-cyan-400/20 bg-white/5 backdrop-blur-2xl p-8 hover:-translate-y-2 transition-all duration-300 min-h-[340px]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-all duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />

                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 font-black text-xl mb-6 backdrop-blur-xl">
                        0{index + 1}
                      </div>

                      <div className="text-white text-2xl leading-relaxed font-semibold max-w-xs">
                        {item.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-cyan-300 uppercase tracking-[0.3em] text-sm mb-4">
              Transformation Reveals
            </p>

            <h2 className="text-5xl font-black mb-6">Real Results. Real People.</h2>

            <p className="text-white/65 text-lg">
              Structured systems. Sustainable transformations.
            </p>
          </div>

          <div className="rounded-[40px] border border-cyan-400/20 bg-gradient-to-b from-cyan-400/10 to-transparent backdrop-blur-2xl p-8 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <div className="text-cyan-300 uppercase tracking-[0.2em] text-sm mb-4">
                14 Day Guarantee
              </div>

              <h3 className="text-4xl font-black mb-4">
                100% Money Back Guarantee.
              </h3>

              <p className="text-white/65 text-lg max-w-2xl leading-relaxed">
                If you don’t genuinely like the program within the first 14 days, you get a full refund. No risk. No pressure.
              </p>
            </div>

            <div className="text-7xl font-black text-cyan-300">
              14D
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-24">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="rounded-[36px] border border-white/10 bg-white/5 overflow-hidden hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative h-[420px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  <div className="absolute top-5 left-5 px-4 py-2 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 text-xs uppercase tracking-[0.2em]">
                    Transformation Reveal
                  </div>

                  <div className="absolute bottom-5 right-5 px-4 py-2 rounded-full bg-cyan-400 text-black font-black text-sm">
                    {item.result}
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-2xl italic text-white/90 mb-6">
                    “{item.quote}”
                  </p>

                  <h3 className="text-2xl font-black">{item.name}</h3>
                  <p className="text-white/50">{item.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-cyan-300 uppercase tracking-[0.3em] text-sm mb-4">
              What You Get
            </p>

            <h2 className="text-5xl font-black mb-6">
              Premium Coaching. Structured Systems.
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-cyan-300 uppercase tracking-[0.2em] text-sm mb-3">Tier 01</p>
                  <h3 className="text-5xl font-black">CORE</h3>
                  <p className="text-white/60 mt-3">Perfect to get started & build momentum.</p>
                </div>
              </div>

              <div className="mb-10">
                <div className="text-6xl font-black text-cyan-300">₹4,000</div>
                <div className="text-white/50 mt-2">Per Month</div>
              </div>

              <div className="space-y-5 text-white/70">
                <p>• 1:1 Direct Access to Coach Vishvaa</p>
                <p>• Custom Diet Plan via WhatsApp</p>
                <p>• Personalized Workout Plan</p>
                <p>• Regular Progress Check-ins & Motivation</p>
              </div>
            </div>

            <div className="relative rounded-[36px] border border-cyan-400/30 bg-gradient-to-b from-cyan-400/10 to-white/5 backdrop-blur-2xl p-10 overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.15)]">
              <div className="absolute top-6 right-6 px-5 py-2 rounded-full bg-cyan-300 text-black font-bold text-sm">
                BEST VALUE
              </div>

              <div className="mb-10">
                <p className="text-cyan-300 uppercase tracking-[0.2em] text-sm mb-3">Tier 02</p>
                <h3 className="text-5xl font-black">ELITE</h3>
                <p className="text-white/60 mt-3">The complete 3-month transformation system.</p>
              </div>

              <div className="mb-10">
                <div className="text-6xl font-black text-cyan-300">₹10,000</div>
                <div className="text-white/50 mt-2">3 Months · One-time Payment</div>
              </div>

              <div className="space-y-5 text-white/70 mb-10">
                <p>• 1:1 Coaching by Coach Vishvaa</p>
                <p>• Doctor Consultation Included</p>
                <p>• Certified Nutritionist Support</p>
                <p>• Premium App Tracking System</p>
                <p>• Advanced Analytics & Accountability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_50%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 mb-8">
            Limited Spots Available
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-[0.95] mb-8">
            Ready To Enter
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
              Apex Pulse Lab?
            </span>
          </h2>

          <p className="text-xl text-white/65 leading-relaxed max-w-2xl mx-auto mb-10">
            This is where structure replaces confusion and consistency becomes inevitable.
          </p>

          <a
            href="https://wa.me/918925792002?text=Hi%20Apex%20Pulse%20Lab%2C%20I%20want%20to%20know%20more%20about%20the%20coaching%20program."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-cyan-400 text-black text-lg font-black hover:scale-105 transition-all duration-300"
          >
            Talk To Our Team
          </a>
        </div>
      </section>
    </div>
  );
}
