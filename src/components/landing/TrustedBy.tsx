export function TrustedBy() {
  const companies = [
    { name: 'Google', logo: 'https://www.google.com/favicon.ico' },
    { name: 'Microsoft', logo: 'https://www.microsoft.com/favicon.ico' },
    { name: 'Amazon', logo: 'https://www.amazon.com/favicon.ico' },
    { name: 'Meta', logo: 'https://www.meta.com/favicon.ico' },
    { name: 'Apple', logo: 'https://www.apple.com/favicon.ico' },
    { name: 'Netflix', logo: 'https://www.netflix.com/favicon.ico' },
  ];

  return (
    <section className="py-16 bg-white border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-zinc-500 mb-8">
          Trusted by students from leading companies and universities
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((company) => (
            <div
              key={company.name}
              className="flex items-center gap-2 text-zinc-400 hover:text-zinc-600 transition-colors grayscale hover:grayscale-0"
            >
              <img src={company.logo} alt={company.name} className="w-6 h-6" />
              <span className="text-lg font-semibold">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
