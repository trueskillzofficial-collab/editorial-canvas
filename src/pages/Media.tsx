import { useState } from "react";
import Layout from "@/components/layout/Layout";
import SectionBlock from "@/components/sections/SectionBlock";
import MediaCard from "@/components/cards/MediaCard";
import VideoModal from "@/components/sections/VideoModal";
import PhotoGallery, { type GalleryPhoto } from "@/components/sections/PhotoGallery";
import { getMediaItems } from "@/lib/data";
import type { MediaItem } from "@/lib/types";

import rotary from "@/assets/eventi/rotary_2026.jpg";
import manifestoAlatri from "@/assets/eventi/manifesto_alatri.jpg";
import presComePer from "@/assets/eventi/pres_come_per_acqua_cupa.jpg";
import presLibroMuseo from "@/assets/eventi/pres_libro_museo.jpg";
import presParzanese from "@/assets/eventi/pres_parzanese.jpg";
import presSolstizio from "@/assets/eventi/pres_solstizio.jpg";
import presVulneraBiogem from "@/assets/eventi/pres_vulnera_biogem.jpg";
import presVulneraGrottaminarda from "@/assets/eventi/pres_vulnera_grottaminarda.jpg";
import presAltraFacciaLuna from "@/assets/eventi/pres_altra_faccia_luna.jpg";
import presFiaccola from "@/assets/eventi/pres_fiaccola.jpg";
import presOde from "@/assets/eventi/pres_ode.jpg";
import teatroGiuliettaRomeo1 from "@/assets/eventi/teatro_giulietta_romeo_1.jpg";
import teatroGiuliettaRomeo2 from "@/assets/eventi/teatro_giulietta_romeo_2.jpg";
import teatroIlMulatto from "@/assets/eventi/teatro_il_mulatto.jpg";
import teatroSpiaggeLuce from "@/assets/eventi/teatro_spiagge_luce.jpg";
import premioFragmina from "@/assets/bio/premio_fragmina_verzella.jpg";
import premioMurazzi from "@/assets/bio/premio_murazzi.jpg";
import premioFortunaBari from "@/assets/bio/premio_fortuna_bari.jpg";
import premioSilarus from "@/assets/bio/premio_silarus.jpg";
import firenzePalazzoVecchio from "@/assets/bio/firenze_palazzo_vecchio.jpg";
import istitutoPolacco from "@/assets/bio/istituto_polacco.jpg";
import circoloLettori from "@/assets/bio/circolo_lettori.jpg";
import conSantinato from "@/assets/bio/con_santinato.jpg";
import conCovotta from "@/assets/bio/con_covotta.jpg";
import conVitoMelito from "@/assets/bio/con_vito_melito.jpg";

const presentazioni: GalleryPhoto[] = [
  { src: presComePer, width: 1600, height: 1200, alt: "Presentazione di Come per acqua cupa", caption: "Presentazione di “Come per acqua cupa”" },
  { src: presFiaccola, width: 1600, height: 1200, alt: "Presentazione dell'ode E la fiaccola … vive!", caption: "Presentazione dell'ode “E la fiaccola … vive!”, con i proff. Maresca e Vernacchia" },
  { src: presVulneraBiogem, width: 902, height: 436, alt: "Presentazione di Vulnera Temporis a Biogem", caption: "“Vulnera Temporis” a Biogem" },
  { src: presVulneraGrottaminarda, width: 1080, height: 810, alt: "Presentazione di Vulnera Temporis a Grottaminarda", caption: "“Vulnera Temporis” a Grottaminarda" },
  { src: presAltraFacciaLuna, width: 1600, height: 902, alt: "Presentazione di L'altra faccia della luna a Biogem", caption: "“L'altra faccia della luna” a Biogem" },
  { src: presParzanese, width: 1034, height: 776, alt: "Presentazione dell'opera su Parzanese", caption: "Presentazione dell'opera su Pietro Paolo Parzanese" },
  { src: presSolstizio, width: 1600, height: 997, alt: "Presentazione Solstizio con Fernando e Nicola", caption: "Presentazione “Solstizio”" },
  { src: presOde, width: 1600, height: 1200, alt: "Presentazione di un'ode dedicata", caption: "Presentazione di un'ode dedicata" },
  { src: presLibroMuseo, width: 1600, height: 1200, alt: "Presentazione di un libro al museo", caption: "Presentazione di un libro al museo" },
  { src: rotary, width: 1600, height: 1200, alt: "Incontro Rotary 2026 su letteratura, vita e umanità", caption: "Incontro Rotary: letteratura, vita e umanità" },
  { src: manifestoAlatri, width: 878, height: 1240, alt: "Manifesto del viaggio nei dintorni di Alatri", caption: "Manifesto “Viaggio nei dintorni”, Alatri" },
];

const premiIncontri: GalleryPhoto[] = [
  { src: premioFragmina, width: 306, height: 456, alt: "Nicola Prebenna a Verzella per il 1° Premio a Fragmina", caption: "1° Premio per “Fragmina”, Verzella (CT)" },
  { src: premioMurazzi, width: 1600, height: 1066, alt: "Con il Presidente del Premio I Murazzi, S. Gros-Pietro", caption: "Con il Presidente del Premio I Murazzi, S. Gros-Pietro" },
  { src: firenzePalazzoVecchio, width: 1600, height: 2844, alt: "Premiato a Firenze, Palazzo Vecchio", caption: "Premiato a Firenze, Palazzo Vecchio" },
  { src: conSantinato, width: 1600, height: 1066, alt: "Al Circolo dei Lettori di Torino con il poeta A. Santinato", caption: "Torino, Circolo dei Lettori, con il poeta A. Santinato" },
  { src: circoloLettori, width: 872, height: 654, alt: "Al Circolo dei Lettori con M.L. De Stefano, traduttrice, e amici", caption: "Al Circolo dei Lettori, con M.L. De Stefano, traduttrice, e amici" },
  { src: premioSilarus, width: 1600, height: 960, alt: "Targa del Premio Silarus 2018", caption: "Premio Silarus, 2018" },
  { src: conCovotta, width: 1080, height: 603, alt: "Con Andrea Covotta", caption: "Con Andrea Covotta" },
  { src: istitutoPolacco, width: 490, height: 654, alt: "All'Istituto Polacco con Krupka e Di Lieto", caption: "All'Istituto Polacco, con Krupka e Di Lieto" },
  { src: premioFortunaBari, width: 960, height: 1600, alt: "Premio Fortuna d'Autore a Bari con G. Angeli", caption: "Premio Fortuna d'Autore, Bari, con G. Angeli" },
  { src: conVitoMelito, width: 1200, height: 1600, alt: "Di ritorno da un premio vinto dal maratoneta Vito Melito", caption: "Di ritorno da un premio vinto dal maratoneta Vito Melito" },
];

const teatro: GalleryPhoto[] = [
  { src: teatroSpiaggeLuce, width: 386, height: 515, alt: "Rappresentazione teatrale Le spiagge della luce", caption: "“Le spiagge della luce”" },
  { src: teatroGiuliettaRomeo1, width: 964, height: 1218, alt: "Rappresentazione teatrale Giulietta e Romeo", caption: "“Giulietta e Romeo” di P.P. Parzanese" },
  { src: teatroGiuliettaRomeo2, width: 870, height: 1250, alt: "Rappresentazione teatrale Giulietta e Romeo", caption: "“Giulietta e Romeo” di P.P. Parzanese" },
  { src: teatroIlMulatto, width: 1222, height: 1133, alt: "Rappresentazione teatrale Il Mulatto", caption: "“Il Mulatto”" },
];

const Media = () => {
  const items = getMediaItems();
  const [activeVideo, setActiveVideo] = useState<MediaItem | null>(null);

  return (
    <Layout>
      <SectionBlock title="Eventi & Media" subtitle="Interviste, presentazioni, eventi e contenuti video">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <MediaCard key={item.id} item={item} index={i} onPlay={setActiveVideo} />
          ))}
        </div>
      </SectionBlock>

      <SectionBlock variant="alternate" title="Presentazioni" subtitle="Momenti dalle presentazioni delle opere">
        <PhotoGallery photos={presentazioni} />
      </SectionBlock>

      <SectionBlock title="Premi e incontri" subtitle="Riconoscimenti, amici e compagni di strada">
        <PhotoGallery photos={premiIncontri} />
      </SectionBlock>

      <SectionBlock variant="alternate" title="Teatro Parzanesiano" subtitle="Le opere teatrali di Pietro Paolo Parzanese in scena">
        <PhotoGallery photos={teatro} columns="columns-1 sm:columns-2 lg:columns-4" />
      </SectionBlock>

      <VideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </Layout>
  );
};

export default Media;
