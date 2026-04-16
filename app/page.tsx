export default function AgadirVipTravelLandingPage() {
  const floatingOrbs = [
    'top-24 left-[8%] h-40 w-40',
    'top-[18rem] right-[10%] h-72 w-72',
    'bottom-24 left-[18%] h-56 w-56',
    'bottom-[10%] right-[22%] h-44 w-44',
  ];
  const services = [
    {
      title: 'Transferts aéroport VIP',
      description:
        'Accueil personnalisé à l’aéroport d’Agadir Al Massira avec prise en charge rapide, discrète et confortable.',
    },
    {
      title: 'Chauffeur privé',
      description:
        'Mise à disposition d’un chauffeur professionnel pour vos déplacements d’affaires, privés ou touristiques.',
    },
    {
      title: 'Excursions sur mesure',
      description:
        'Parcours personnalisés à Agadir, Taghazout, Taroudant, Paradise Valley, Essaouira et dans toute la région.',
    },
    {
      title: 'Transport corporate & événements',
      description:
        'Solutions premium pour entreprises, hôtels, mariages, séminaires et délégations VIP.',
    },
  ];

  const fleet = [
    'Mercedes Vito',
    'Fiat',
    'Skoda Superb',
    'Véhicules climatisés et entretenus',
  ];

  const destinations = [
    'Agadir Centre',
    'Taghazout',
    'Tamraght',
    'Taroudant',
    'Paradise Valley',
    'Essaouira',
    'Marrakech sur demande',
  ];

  const testimonials = [
    {
      name: 'Sophie L.',
      text: 'Service irréprochable, véhicule très confortable et chauffeur ponctuel. Une vraie expérience VIP à Agadir.',
    },
    {
      name: 'Karim A.',
      text: 'Nous avons réservé plusieurs transferts pour des clients premium. Très professionnel et toujours fiable.',
    },
    {
      name: 'Emily R.',
      text: 'Perfect for airport pickup and private tours. Smooth communication and excellent hospitality.',
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.08),transparent_30%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_30%)]" />
        {floatingOrbs.map((orb, index) => (
          <div
            key={index}
            className={`absolute rounded-full bg-amber-400/10 blur-3xl animate-pulse ${orb}`}
            style={{ animationDuration: `${4 + index * 2}s` }}
          />
        ))}
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Agadir VIP Travel</p>
            <h1 className="text-lg font-semibold">Transport & Voyages Premium</h1>
          </div>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#flotte" className="transition hover:text-white">Flotte</a>
            <a href="#destinations" className="transition hover:text-white">Destinations</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-2xl bg-amber-400 px-4 py-2 text-sm font-semibold text-neutral-950 shadow-lg transition hover:scale-[1.02]"
          >
            Réserver
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:80px_80px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_25%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">Agadir & Région</p>
            <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
              Voyagez avec élégance, confort et discrétion.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 md:text-lg">
              Société spécialisée dans le transport VIP, les transferts aéroport, les excursions privées et les déplacements sur mesure à Agadir et dans toute la région.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-amber-400 px-6 py-3 font-semibold text-neutral-950 shadow-xl transition hover:scale-[1.02]"
              >
                Demander un devis
              </a>
              <a
                href="#services"
                className="rounded-2xl border border-white/15 px-6 py-3 font-medium text-white/90 transition hover:border-white/30 hover:bg-white/5"
              >
                Découvrir nos services
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/65">
              <span>✔ Disponible 24/7</span>
              <span>✔ Chauffeurs professionnels</span>
              <span>✔ Service premium</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <p className="text-sm text-amber-400">Transferts premium</p>
              <h3 className="mt-2 text-2xl font-semibold">Aéroport, hôtel, riad, business</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Une prise en charge fluide pour vos arrivées, départs et rendez-vous importants.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:mt-12">
              <p className="text-sm text-amber-400">Expérience sur mesure</p>
              <h3 className="mt-2 text-2xl font-semibold">Tourisme privé & déplacements VIP</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Des solutions adaptées à chaque client, avec un haut niveau de confort et de confidentialité.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:col-span-2">
              <p className="text-sm text-amber-400">Pourquoi nous choisir</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="text-sm text-white/65">Réservation et assistance</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">100%</p>
                  <p className="text-sm text-white/65">Service personnalisé</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">VIP</p>
                  <p className="text-sm text-white/65">Confort, ponctualité, discrétion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Nos services</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Des prestations haut de gamme pour tous vos déplacements</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-xl transition hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="flotte" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Notre flotte</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Des véhicules pensés pour le confort et l’image</h2>
            <p className="mt-4 max-w-xl text-white/70">
              Nous mettons à disposition une flotte sélectionnée pour répondre aux exigences d’une clientèle premium, touristique et professionnelle.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {fleet.map((item) => (
              <div
                key={item}
                className="rounded-[1.75rem] border border-white/10 bg-neutral-900/90 p-5 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-neutral-900"
              >
                <p className="font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Destinations</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Nous desservons Agadir et les plus belles destinations de la région</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <div
              key={destination}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 text-white/90 shadow-lg"
            >
              {destination}
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Témoignages</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Ce que disent nos clients</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-[2rem] border border-white/10 bg-neutral-900 p-6 shadow-xl">
                <p className="text-sm leading-6 text-white/75">“{testimonial.text}”</p>
                <p className="mt-4 font-semibold text-amber-400">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-400">Contact</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Réservez votre trajet ou demandez un devis personnalisé</h2>
            <p className="mt-4 max-w-xl text-white/70">
              Contactez-nous pour un transfert aéroport, une mise à disposition avec chauffeur ou une excursion privée à Agadir et dans la région.
            </p>
            <div className="mt-8 space-y-3 text-white/80">
              <p><span className="font-semibold">Téléphone :</span> +212 6 XX XX XX XX</p>
              <p><span className="font-semibold">WhatsApp :</span> +212 6 XX XX XX XX</p>
              <p><span className="font-semibold">Email :</span> contact@agadirviptravel.com</p>
              <p><span className="font-semibold">Zone desservie :</span> Agadir, Souss-Massa et sur demande partout au Maroc</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl">
            <form className="grid gap-4">
              <input
                type="text"
                placeholder="Nom complet"
                className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 outline-none transition placeholder:text-white/35 focus:border-amber-400"
              />
              <input
                type="text"
                placeholder="Téléphone / WhatsApp"
                className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 outline-none transition placeholder:text-white/35 focus:border-amber-400"
              />
              <input
                type="email"
                placeholder="Email"
                className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 outline-none transition placeholder:text-white/35 focus:border-amber-400"
              />
              <textarea
                placeholder="Décrivez votre besoin"
                rows={5}
                className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 outline-none transition placeholder:text-white/35 focus:border-amber-400"
              />
              <button
                type="button"
                className="rounded-2xl bg-amber-400 px-5 py-3 font-semibold text-neutral-950 transition hover:scale-[1.01]"
              >
                Envoyer la demande
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/50">
        © 2026 Agadir VIP Travel — Transport & voyages premium à Agadir et région.
      </footer>
    </div>
  );
}
