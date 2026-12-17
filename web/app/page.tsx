import "./styles/accueil.css";
import FaitsAccueil from "@/components/layout/accueil/FaitsAccueil";
import HerosAccueil from "@/components/layout/accueil/HerosAccueil";
import ListeProjets from "@/components/layout/accueil/ListeProjets";
import MethodeAccueil from "@/components/layout/accueil/MethodeAccueil";

/** L'accueil (spec 0003) : une pile de cartes, reprise de la maquette validée. */
export default function Home() {
  return (
    <div className="page-cartes">
      <HerosAccueil />
      <ListeProjets />
      <MethodeAccueil />
      <FaitsAccueil />
    </div>
  );
}
