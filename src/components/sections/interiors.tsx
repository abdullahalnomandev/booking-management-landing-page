"use client";

import { type CSSProperties, useState } from "react";
import { ArrowRight, Scan } from "lucide-react";
import { Modal } from "antd";
import { asset, interiors } from "@/data/gallery-assets";
import "@/styles/interiors-section.css";
import { siteConfig } from "@/lib/site";

/** Desktop placement in vw — left, top, width. Height follows each image's ratio.
 * Keep every photo between 5vw and 95vw so it lines up with the header gutter. */
const PHOTO_LAYOUT = [
  { x: 5, y: 0, w: 40.5 },
  { x: 65, y: 36.6, w: 25.4 },
  { x: 6, y: 56.3, w: 47.6 },
  { x: 5, y: 123.2, w: 42.8 },
  { x: 68.2, y: 112.5, w: 26.8 },
] as const;

const copy = [
  {
    className: "interior-copy interior-copy--1",
    text: "Every residence is thoughtfully crafted around light, proportion, and timeless materials. From expansive living spaces to serene private retreats, each detail creates an atmosphere of effortless sophistication above it.",
  },
  {
    className: "interior-copy interior-copy--2",
    text: "From bespoke finishes to panoramic city views, every space is designed to elevate the everyday. Warm materials, considered proportions, and refined craftsmanship come together to create residences that feel as exceptional as the city beyond them.",
  },
  {
    className: "interior-copy interior-copy--3",
    text: "Thoughtful interiors, refined materials, and breathtaking views come together in spaces designed for modern living at its highest level.",
  },
];

const ratio = (size: string) => size.replace(/\s*×\s*/, " / ");

export function Interiors() {
  const [gallery, setGallery] = useState<string | null>(null);

  return (
    <>
      <section className="interiors" id="works">
        <h2>
          {siteConfig.brandName} is shaped by places where structure, light, and
          craft come together — the kind of spaces and streets you remember long
          after you leave.
        </h2>

        <div className="interior-stage">
          <div className="interior-watermark" aria-hidden>
            <span>
              Local
              <br />
              Way Italy
            </span>
          </div>

          {interiors.map(([name, size, image], i) => {
            const { x, y, w } = PHOTO_LAYOUT[i];
            return (
              <figure
                key={image}
                className="interior-photo"
                style={
                  {
                    "--x": `${x}vw`,
                    "--y": `${y}vw`,
                    "--w": `${w}vw`,
                    "--ratio": ratio(size),
                  } as CSSProperties
                }
              >
                <img src={asset(image)} alt={name} loading="lazy" />
                <figcaption className="interior-card">
                  <span className="interior-card__name">{name}</span>
                  <span className="interior-card__more">
                    <span className="interior-card__inner">
                      <span className="interior-card__size">
                        <Scan aria-hidden />
                        {size.replace("×", "x")}
                      </span>
                      <button
                        type="button"
                        className="interior-card__button"
                        onClick={() => setGallery(image)}
                      >
                        View Gallery
                        <span aria-hidden>
                          <ArrowRight />
                        </span>
                      </button>
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}

          {copy.map(({ className, text }) => (
            <p key={className} className={className}>
              {text}
            </p>
          ))}
        </div>
      </section>

      <Modal
        open={gallery !== null}
        onCancel={() => setGallery(null)}
        footer={null}
        centered
        width="90vw"
        title={<span className="sr-only">Interior gallery</span>}
        classNames={{ container: "gallery-dialog" }}
        destroyOnHidden
      >
        {gallery && (
          <img
            className="gallery-dialog__image"
            src={asset(gallery)}
            alt="Residence interior"
          />
        )}
      </Modal>
    </>
  );
}
