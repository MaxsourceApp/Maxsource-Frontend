"use client";

import { useLayoutEffect, useRef, useState } from "react";
import SwipeCarousel from "../common/SwipeCarousel";

interface WhatWeDoCard {
  id: number;
  content: string;
}

function addCardActions(content: string) {
  return content.replace(
    /<h6\b[^>]*>\s*<a\b([^>]*)>\s*Learn more\s*<\/a>\s*<\/h6>/i,
    (_markup, attributes: string) => {
      const classAttribute = /\bclass\s*=\s*(["'])(.*?)\1/i.exec(attributes);
      const learnMoreAttributes = classAttribute
        ? attributes.replace(
            classAttribute[0],
            `class=${classAttribute[1]}${classAttribute[2]} what-we-do__learn-more${classAttribute[1]}`,
          )
        : `${attributes} class="what-we-do__learn-more"`;

      return `<div class="what-we-do__cta"><a${learnMoreAttributes}>Learn more</a><a class="what-we-do__discuss button" href="/contact">Discuss On A Call</a></div>`;
    },
  );
}

export default function WhatWeDoCards({ cards }: { cards: WhatWeDoCard[] }) {
  const [activeCardId, setActiveCardId] = useState(cards[0]?.id ?? 1);
  const [orderedCards, setOrderedCards] = useState(cards);
  const cardElements = useRef(new Map<number, HTMLElement>());
  const previousPositions = useRef<Map<number, DOMRect> | null>(null);

  useLayoutEffect(() => {
    const previous = previousPositions.current;
    previousPositions.current = null;
    if (!previous || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    orderedCards.forEach((card) => {
      const element = cardElements.current.get(card.id);
      const previousPosition = previous.get(card.id);
      if (!element || !previousPosition) {
        return;
      }

      const currentPosition = element.getBoundingClientRect();
      const translateX = previousPosition.left - currentPosition.left;
      const translateY = previousPosition.top - currentPosition.top;
      if (translateX === 0 && translateY === 0) {
        return;
      }

      element.animate(
        [
          { transform: `translate(${translateX}px, ${translateY}px)` },
          { transform: "translate(0, 0)" },
        ],
        { duration: 460, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    });
  }, [orderedCards]);

  function activateCard(cardId: number) {
    const activeIndex = orderedCards.findIndex((card) => card.id === activeCardId);
    const selectedIndex = orderedCards.findIndex((card) => card.id === cardId);
    if (activeIndex !== -1 && selectedIndex !== -1 && activeIndex !== selectedIndex) {
      previousPositions.current = new Map(
        orderedCards.flatMap((card) => {
          const element = cardElements.current.get(card.id);
          return element ? [[card.id, element.getBoundingClientRect()] as const] : [];
        }),
      );
      const nextCards = [...orderedCards];
      [nextCards[activeIndex], nextCards[selectedIndex]] = [
        nextCards[selectedIndex],
        nextCards[activeIndex],
      ];
      setOrderedCards(nextCards);
    }
    setActiveCardId(cardId);
  }

  return (
    <SwipeCarousel
      resetKey={activeCardId}
      className="what-we-do__grid"
      label="Services"
    >
      {orderedCards.map((card) => {
        const isActive = card.id === activeCardId;
        const numberMarkup =
          !isActive
            ? `<span class="what-we-do__card-number" aria-hidden="true">${String(card.id).padStart(2, "0")}</span>`
            : "";

        return (
          <article
            className={`what-we-do__card${isActive ? " what-we-do__card--active" : ""}`}
            data-card-id={card.id}
            key={card.id}
            ref={(element) => {
              if (element) {
                cardElements.current.set(card.id, element);
              } else {
                cardElements.current.delete(card.id);
              }
            }}
            onClick={(event) => {
              if (window.matchMedia("(max-width: 760px)").matches) {
                return;
              }

              const target = event.target;
              if (target instanceof Element) {
                const link = target.closest("a");
                if (
                  link &&
                  link.getAttribute("href") !== "#" &&
                  !link.querySelector("img")
                ) {
                  return;
                }
                if (link) {
                  event.preventDefault();
                }
              }
              activateCard(card.id);
            }}
            dangerouslySetInnerHTML={{
              __html: `${numberMarkup}${addCardActions(card.content)}`,
            }}
          />
        );
      })}
    </SwipeCarousel>
  );
}
