const FACTS = [
  { b: "2014", label: "Founded in Lagos" },
  { b: "5", label: "Licences and memberships" },
  { b: "Air · Sea · Road", label: "One partner for every mode" },
  { b: "24/7", label: "Online booking and tracking" },
];

export function Facts() {
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 px-5 md:px-7 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <div
            key={f.label}
            className={`border-border px-4 md:px-6 max-md:pt-7 max-md:pb-8 md:py-10 ${i % 2 === 1 ? "border-r-0" : ""} lg:border-r lg:last:border-r-0`}
          >
            <p className="block text-[26px] md:text-4xl font-extrabold leading-[1.1] tracking-tighter md:tracking-[-.035em] text-navy">
              {f.b}
            </p>
            <span className="block mt-1 text-[14.5px] text-gray-600">{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
