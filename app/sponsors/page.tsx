import Image from 'next/image'
import Link from 'next/link'
import HeaderServer from '@/components/ui/HeaderServer'
import Footer from '@/components/ui/Footer'

export const metadata = {
  title: 'Sponsors · Philadelphia Little Quakers',
  description: 'Thank you to the corporate sponsors who help power 74+ years of Philadelphia Little Quakers football.',
}

type Sponsor = {
  name: string
  url: string
  logo?: string         // path under /public/sponsors/
  darkBg?: boolean      // true = logo designed for dark background (e.g. PaddyWhacks)
}

const SPONSORS: Sponsor[] = [
  { name: 'JKJ Insurance',          url: 'https://www.jkj.com',             logo: '/sponsors/jkj.jpg' },
  { name: 'David Auto',             url: 'https://www.drivedavid.com',       logo: '/sponsors/david-auto.jpg' },
  { name: 'IFS Softeon',            url: 'https://www.softeon.com',         logo: '/sponsors/softeon.svg' },
  { name: '2nd Family Home Care',   url: 'https://2ndfamily.com',           logo: '/sponsors/2ndfamily.svg' },
  { name: 'Ehmke Manufacturing',    url: 'https://www.ehmkemanufacturing.com', logo: '/sponsors/ehmke.png' },
  { name: 'Shragher Chiropractic',  url: 'https://shragherchiropractic.com', logo: '/sponsors/shragher.png' },
  { name: 'Monarch Elite Training Academy', url: 'https://www.monarchelitetraining.com', logo: '/sponsors/monarch.jpg' },
  { name: 'Shoreline Electric',     url: 'https://shorelineelect.com',     logo: '/sponsors/shoreline.jpg' },
  { name: "PaddyWhacks Bar & Grill", url: 'https://www.paddywhackspub.com', logo: '/sponsors/paddywhacks.png', darkBg: true },
  { name: 'Believe & Achieve Foundation',   url: 'https://www.believeandachievefoundation.org', logo: '/sponsors/believe-achieve.png' },
]

export default function SponsorsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeaderServer />
      <main className="flex-1">

        {/* HERO */}
        <section className="bg-[#0A0A0A] text-white py-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[#B8962A] font-bold uppercase tracking-widest text-sm mb-4">
              #OpportunityKnocks
            </p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95] mb-6">
              Thank You to Our Sponsors
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              The Philadelphia Little Quakers run on the generosity of our corporate partners. For 74+ years, this program has been free for every family that walks through our doors. That only happens because of the companies below.
            </p>
          </div>
        </section>

        {/* LOGO GRID */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {SPONSORS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block no-underline"
                >
                  <div
                    className={`
                      aspect-[4/3] rounded-2xl border-2 border-gray-200
                      flex items-center justify-center p-8
                      transition-all duration-200
                      hover:border-[#B8962A] hover:shadow-lg
                      ${s.darkBg ? 'bg-[#0A0A0A]' : 'bg-white'}
                    `}
                  >
                    {s.logo ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={s.logo}
                          alt={`${s.name} logo`}
                          fill
                          className="object-contain"
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                        />
                      </div>
                    ) : (
                      <span className="text-center font-black text-2xl md:text-3xl text-[#0A0A0A] leading-tight tracking-tight">
                        {s.name}
                      </span>
                    )}
                  </div>
                  <p className="text-center mt-3 text-sm font-semibold text-gray-600 group-hover:text-[#B8962A] transition-colors">
                    {s.name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#F5F4F0] py-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#B8962A] font-bold uppercase tracking-widest text-sm mb-4">
              Become a Sponsor
            </p>
            <h2 className="text-3xl md:text-5xl font-black leading-tight mb-6">
              Join the Companies Behind the Quakers
            </h2>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              Your business can be part of a 74-year Philadelphia legacy. Little Quakers sponsorship puts your brand in front of hundreds of families, players, and alumni, including NFL names like Matt Ryan and Marvin Harrison Jr. More importantly, it keeps this program free for every kid who wants to play.
            </p>
            <Link href="/contact" className="btn-primary text-lg px-10 py-4">
              Contact Us About Sponsorship →
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
