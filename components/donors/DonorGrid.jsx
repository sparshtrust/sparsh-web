import Image from "@/components/ui/ImageSpinner";
import { donorWall } from "@/lib/content/donors";
import { getDonors } from "@/sanity/lib/donors";

// Cream rounded panel with a 5-column grid of logo cards (2 columns on phones).
// Card = 284:248; the logo sits in a 200x200 area (24px / 42px padding at 1920).
export default async function DonorGrid() {
  const donors = await getDonors();
  return (
    <section aria-label={donorWall.title} className="rounded-42 bg-primary-white py-[var(--section-pad)] text-primary-green max-mob:rounded-[22px]">
      <ul className="container-site grid max-w-[calc(1516*var(--u))] grid-cols-5 gap-24 max-tab:grid-cols-3 max-tab:gap-[16px] max-tab:max-w-[700px] max-mob:max-w-none max-mob:grid-cols-2 max-mob:gap-x-[16px] max-mob:gap-y-[30px]">
        {donors.map((d) => (
          <li
            key={d.id}
            // No logo: a name card, with the faint dove-and-hands mark behind the name
            style={d.logo ? undefined : { backgroundImage: "url('/backgrounds/donor-card.png')", backgroundSize: "auto 92%", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}
            className="grid aspect-[284/248] place-items-center rounded-12 border-primary-green bg-white px-[calc(42/284*100%)] py-[calc(24/284*100%)] max-mob:border max-mob:rounded-[12px]"
          >
            {d.logo ? (
              <Image spinner={false} src={d.logo} alt={d.name} width={354} height={354} sizes="(max-width: 680px) 45vw, 200px" className="aspect-square h-auto w-full object-contain" />
            ) : (
              <p className="relative text-balance text-center font-medium leading-tight text-[clamp(14px,calc(var(--u)*20),20px)]">{d.name}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
