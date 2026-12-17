"use client";

import { useLinkStatus } from "next/link";

/**
 * Le témoin d'attente d'une pastille : quand la page suivante tarde, il marque
 * la pastille (`data-pending`) et le CSS la garde retournée en la faisant pulser
 * (spec 0002, AC-5). Il ne s'allume pas si la page était préchargée.
 */
const PillAttente = () => {
  const { pending } = useLinkStatus();
  return (
    <span
      className="flip-pill__attente"
      aria-hidden="true"
      data-pending={pending ? "" : undefined}
    />
  );
};

export default PillAttente;
