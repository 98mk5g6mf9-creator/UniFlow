const chatItems = [
  {
    name: "Giulia R.",
    text: "Le parti sulla responsabilità sembrano ricorrenti agli ultimi appelli.",
  },
  {
    name: "Alessandro M.",
    text: "Ho caricato gli appunti aggiornati del professore nella sezione note.",
  },
  {
    name: "Sara B.",
    text: "Il riepilogo sulle obbligazioni aiuta molto per i punti più tecnici.",
  },
];

export default function FloatingCommunityPanel() {
  return (
    <div className="absolute right-[-2%] top-[26%] w-[34%] min-w-[250px] max-w-[330px] rotate-[6deg] rounded-[2.3rem] border border-white/85 bg-[rgba(255,255,255,0.78)] p-4 shadow-[0_34px_80px_rgba(76,98,85,0.20)] backdrop-blur-xl md:p-5">
      <div className="rounded-[1.9rem] border border-[#e0e7e2] bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(249,251,249,0.96))] p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[1.1rem] font-semibold text-[#2c2f2c]">
            Chat della community
          </h3>
          <span className="h-2.5 w-2.5 rounded-full bg-[#88ab9c]" />
        </div>

        <div className="mt-4 inline-flex rounded-full bg-[#edf3ef] px-3 py-1.5 text-[0.72rem] text-[#6b7d73]">
          9 online
        </div>

        <div className="mt-4 space-y-3">
          {chatItems.map((item, index) => (
            <div
              key={item.name}
              className="rounded-2xl border border-[#e6ece7] bg-white/90 px-3 py-3"
            >
              <div className="text-sm font-medium text-[#333733]">{item.name}</div>
              <p className="mt-1 text-[0.82rem] leading-6 text-[#707571]">
                {item.text}
              </p>
              <div className="mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-[#a0a49f]">
                {index === 0 ? "5:00 PM" : index === 1 ? "5:08 PM" : "5:19 PM"}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-full border border-[#e3e8e4] bg-[#fbfcfb] px-4 py-3 text-sm text-[#9aa19b]">
          Scrivi un messaggio...
        </div>
      </div>
    </div>
  );
}
