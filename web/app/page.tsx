import "./styles/accueil.css";
import HerosAccueil from "@/components/layout/accueil/HerosAccueil";

/** L'accueil (spec 0003) : une pile de cartes, reprise de la maquette validée. */
export default function Home() {
  return (
    <div className="page-cartes">
      <HerosAccueil />
    </div>
  );
}
