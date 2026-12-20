import type { JSX } from "react";
import type { PokemonTCG } from "@pokelib/pokemon-tcg-sdk-typescript";

type CardGridProps = {
  cardCollection: PokemonTCG.ICard[];
};

function formatPrices(card: PokemonTCG.ICard): string {
  const prices = card.tcgplayer?.prices;
  if (!prices) return "";

  const price = (label: string, value?: number | null): string =>
    value == null ? "" : `${label}: $${value.toFixed(2)}`;

  return [
    price("h", prices.normal?.high),
    price("m", prices.normal?.market),
    price("foil.h", prices.holofoil?.high),
    price("foil.m", prices.holofoil?.market),
  ]
    .filter(Boolean)
    .join(" | ");
}

export function CardGrid({
  cardCollection,
}: Readonly<CardGridProps>): JSX.Element {
  const total = cardCollection.length;

  return (
    <ul className="card-grid">
      {cardCollection.map((card, index) => {
        const dex = card.nationalPokedexNumbers?.[0];
        const number = card.set.printedTotal
          ? `${card.number}/${card.set.printedTotal}`
          : card.number;
        const year = card.set.releaseDate.slice(0, 4);
        const prices = formatPrices(card);
        const artist = card.artist ? ` illustrated by ${card.artist}` : "";
        const firstRow = index < 6;

        return (
          <li key={card.id}>
            <div>
              <span>{`${dex ? `#${dex} ` : ""}(${number})`}</span>
              <span>{`©${year} [${total - index}/${total}]`}</span>
            </div>
            {prices && <p>{prices}</p>}
            <a href={`/card/${card.id}`}>
              <img
                src={card.images.small}
                alt={`${card.name} card from ${card.set.name}${artist}`}
                width={245}
                height={342}
                loading={firstRow ? "eager" : "lazy"}
                fetchPriority={firstRow ? "high" : "low"}
                decoding="async"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
