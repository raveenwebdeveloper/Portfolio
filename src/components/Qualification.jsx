export default function Qualification() {
  const qualifications = [
    {
      title: "10th",
      school: "Guru Ravindranath Tagore PUB SR SEC SCH",
      location: "Taranagar (Churu)",
    },
    {
      title: "12th",
      school: "Surabhi SR SRE SCH Radhakishanpura (Sikar)",
      location: "Science (PCM)",
    },
    {
      title: "BCA",
      school: "Appearing BCA 3rd Year",
      location: "Global University, Jaipur",
    },
  ];

  return (
    <section id="qualification" className="section">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14 text-white">
        Qualification
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {qualifications.map((q) => (
          <div
            key={q.title}
            className="group bg-slate-900/90 text-center rounded-2xl p-8
                       border border-slate-800
                       shadow-[0_20px_40px_rgba(0,0,0,0.35)]
                       hover:-translate-y-2 hover:border-teal-400
                       transition duration-300"
          >
            <div
              className="w-16 h-16 mx-auto mb-6 rounded-full
                         bg-slate-800 flex items-center justify-center
                         group-hover:bg-teal-500 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-white group-hover:text-slate-950 transition"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">{q.title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{q.school}</p>
            <p className="text-slate-400 text-sm mt-2">{q.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
