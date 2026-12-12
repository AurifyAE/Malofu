import { Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

// Files live in public/images/slides. Add, remove or replace entries here.
// Photos are from Unsplash (Unsplash License), by Jingming Pan, Zayed Ahmed Zadu,
// Mihail Cioinica, Khizar Rathore, Avonlea Jewelry and Zlaťáky.cz.
const SLIDES = [
  { src: "/images/slides/gold-bars.png", alt: "Fine gold bars" },
  { src: "/images/slides/gold-necklace.png", alt: "Gold necklace" },
  { src: "/images/slides/gold-bangles.png", alt: "Gold bangles" },
  { src: "/images/slides/diamond-earrings.png", alt: "Diamond earrings" },
  { src: "/images/slides/bars-and-coins.png", alt: "Gold bars and coins" },
  { src: "/images/slides/gold-ring.png", alt: "Gold filigree ring" },
  { src: "/images/slides/stone-bangles.png", alt: "Stone-set gold bangles" },
  { src: "/images/slides/gold-pendant.png", alt: "Gold floral pendant" },
  { src: "/images/slides/rose-gold-rings.png", alt: "Rose gold rings" },
];

const GoldSlider = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: "55vw", md: "26vw" },
        borderRadius: "1.5vw",
        overflow: "hidden",
        border: "1px solid rgba(200, 160, 80, 0.55)",
        boxShadow: "0 0.8vw 2.5vw rgba(0, 0, 0, 0.45)",
        "--swiper-pagination-color": "#FFEDA5",
        "--swiper-pagination-bullet-inactive-color": "#FFF8EB",
      }}
    >
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={SLIDES.length > 1}
        speed={1200}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        style={{ width: "100%", height: "100%" }}
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.src}>
            <Box
              component="img"
              src={slide.src}
              alt={slide.alt}
              sx={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default GoldSlider;
