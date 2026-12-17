import { Box, keyframes } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

// Files live in public/images/slides. Add, remove or replace entries here.
// Use `fit: "contain"` for a photo on black that must not be cropped.
const SLIDES = [
  { src: "/images/slides/pamp-fortuna-bar.jpg", alt: "PAMP Suisse Lady Fortuna 100g gold bar" },
  { src: "/images/slides/gold-bars-stacked.jpg", alt: "Stacked 1kg fine gold bullion bars" },
  { src: "/images/slides/swiss-minted-bars.jpg", alt: "Swiss minted 999.9 fine gold bars" },
  { src: "/images/slides/pamp-bars-collection.jpg", alt: "PAMP Suisse minted and cast gold bars" },
  { src: "/images/slides/kilo-cast-gold-bars.jpg", alt: "1000g fine gold cast bars" },
  { src: "/images/slides/fine-gold-bars.jpg", alt: "Fine 999.9 gold bars" },
];

const DELAY = 4000; // time each slide rests, in ms
const FADE = 1200; // cross-fade between slides, in ms

const SWIPER_MODULES = [Autoplay, EffectFade, Pagination];
const FADE_EFFECT = { crossFade: true };
const AUTOPLAY_CONFIG = { delay: DELAY, disableOnInteraction: false };
const PAGINATION_CONFIG = { clickable: true };
const SWIPER_STYLE = { width: "100%", height: "100%" };

// A band of gold light that sweeps across the slide as it appears.
const shine = keyframes`
  from { transform: translateX(-120%); }
  to { transform: translateX(320%); }
`;

const slideSx = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  backgroundColor: "#000",
  // Slow zoom while the slide is showing. It resets only after fading out.
  "& img": {
    transform: "scale(1)",
    transition: `transform 0s linear ${FADE}ms`,
  },
  ".swiper-slide-active & img": {
    transform: "scale(1.06)",
    transition: `transform ${DELAY + FADE}ms ease-out`,
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "35%",
    background:
      "linear-gradient(105deg, transparent 20%, rgba(255, 237, 165, 0.35) 50%, transparent 80%)",
    transform: "translateX(-120%)",
    pointerEvents: "none",
  },
  ".swiper-slide-active &::after": {
    animation: `${shine} 1.6s ease-in-out 0.8s`,
  },
};

const GoldSlider = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        borderRadius: "1.5vw",
        overflow: "hidden",
        border: "1px solid rgba(200, 160, 80, 0.55)",
        boxShadow: "0 0.8vw 2.5vw rgba(0, 0, 0, 0.45)",
        "--swiper-pagination-color": "#FFEDA5",
        "--swiper-pagination-bullet-inactive-color": "#FFF8EB",
      }}
    >
      <Swiper
        key="gold-swiper-rewind"
        modules={SWIPER_MODULES}
        effect="fade"
        fadeEffect={FADE_EFFECT}
        rewind
        roundLengths
        observer
        observeParents
        speed={FADE}
        autoplay={AUTOPLAY_CONFIG}
        pagination={PAGINATION_CONFIG}
        style={SWIPER_STYLE}
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.src}>
            <Box sx={slideSx}>
              <Box
                component="img"
                src={slide.src}
                alt={slide.alt}
                sx={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: slide.fit ?? "cover",
                }}
              />
              {slide.credit && (
                <Box
                  component="span"
                  sx={{
                    position: "absolute",
                    right: "0.8vw",
                    bottom: "0.5vw",
                    fontSize: { xs: "9px", md: "0.6vw" },
                    color: "rgba(255, 248, 235, 0.7)",
                  }}
                >
                  {slide.credit}
                </Box>
              )}
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default GoldSlider;
