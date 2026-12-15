import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Photo Credits' };

const commonsPhotos = [
  ['Fiber laser cutting machine', 'Beamer_2000w_Fiber_Laser_Cutting_Machine.jpg', 'Mh9t9', 'by-sa/4.0'],
  ['Horizontal panel saw', 'Dornbirn-Plattenaufteilsaege-Schelling-05.jpg', 'Asurnipal', 'by-sa/4.0'],
  ['Edge banding machine in use', 'Edge_banding_a_workpiece_on_the_edge_banding_machine.jpg', 'Akpeski', 'by-sa/4.0'],
  ['Open veneer press', 'Furnierpresse_geöffnet.jpg', 'Volker hemavom', 'by-sa/4.0'],
  ['Cam fastener and dowel', 'Excentrique_et_goujon.JPG', 'Bourrichon', 'by-sa/3.0'],
  ['Suramya pooja mandir', 'Suramya-brown-pooja-mandir.webp', 'Jatinjoshi872', 'by-sa/4.0'],
  ['Traditional pooja room', 'Traditional_Pooja_Room.jpg', 'ChitraHK', 'zero/1.0'],
] as const;

export default function PhotoCreditsPage() {
  return (
    <section className="bg-brand-wash py-16 sm:py-24">
      <div className="container-wide">
        <h1 className="heading-lg">Photo Credits</h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Product and process photographs from Pexels and Wikimedia Commons are illustrative references.
          The Wikimedia Commons files were resized and converted to WebP. The licenses below apply to the corresponding images.
        </p>
        <ul className="site-card mt-8 grid max-w-3xl gap-4 p-5 text-sm sm:p-7">
          {commonsPhotos.map(([title, file, author, license]) => (
            <li key={file}>
              <a className="font-semibold text-primary-dark underline underline-offset-4" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`}>{title}</a>
              {' by '}{author}{' · '}
              <a className="underline underline-offset-4" href={
                license === 'zero/1.0'
                  ? 'https://creativecommons.org/publicdomain/zero/1.0/'
                  : `https://creativecommons.org/licenses/${license}/`
              }>{license === 'zero/1.0' ? 'CC0 1.0' : `CC BY-SA ${license.split('/')[1]}`}</a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm">
          Additional stock photography is used under the <a className="font-semibold text-primary-dark underline underline-offset-4" href="https://www.pexels.com/license/">Pexels license</a>.
        </p>
      </div>
    </section>
  );
}
