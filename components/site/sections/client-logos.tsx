
import Image from 'next/image';

const clients = [
  { name: 'Lulu International', logo: '/images/lulu-logo.webp' },
];

export function ClientLogosSection() {
  return (
    <section aria-labelledby="client-logos-title" className="border-b border-border bg-white py-12 sm:py-16">
      <div className="container-wide text-center">
        <h2 id="client-logos-title" className="heading-md">Our Clients</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-4">
          {clients.map(({ name, logo }) => (
            <li key={name} className="grid h-28 w-40 place-items-center rounded-xl border border-border bg-white p-3 sm:h-32 sm:w-48">
              <Image src={logo} alt={name} width={1042} height={1042} className="h-full max-h-24 w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

