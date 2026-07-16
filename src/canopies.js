export const canopyImages = {
  "cs-foundation": {
    src: "./canopies/spain-canopy.webp",
    alt: "Retro-futuristic computer laboratory canopy"
  },
  "deep-learning": {
    src: "./canopies/england-canopy.webp",
    alt: "Modern technology office canopy"
  },
  "llm-era": {
    src: "./canopies/france-canopy.webp",
    alt: "Futuristic data center canopy"
  },
  "china-ai": {
    src: "./canopies/argentina-canopy.webp",
    alt: "Chinese technology campus canopy"
  }
};

export const wallImages = {
  "cs-foundation": {
    src: "./walls/cs-foundation-wall.webp",
    alt: "1960s computer laboratory with mainframes and magnetic tape drives"
  },
  "deep-learning": {
    src: "./walls/deep-learning-wall.webp",
    alt: "Modern Silicon Valley technology office with neural network diagrams"
  },
  "llm-era": {
    src: "./walls/llm-era-wall.webp",
    alt: "Ultra-modern data center with purple LED displays and server corridors"
  },
  "china-ai": {
    src: "./walls/china-ai-wall.webp",
    alt: "Chinese technology park blending modern glass architecture and traditional rooflines"
  }
};

export const skyImages = {
  "cs-foundation": {
    src: "./skies/cs-foundation-sky.webp",
    alt: "Cool blue-green atmospheric computer laboratory ceiling"
  },
  "deep-learning": {
    src: "./skies/deep-learning-sky.webp",
    alt: "Bright blue technology campus sky over Silicon Valley"
  },
  "llm-era": {
    src: "./skies/llm-era-sky.webp",
    alt: "Soft violet and white futuristic data center atmosphere"
  },
  "china-ai": {
    src: "./skies/china-ai-sky.webp",
    alt: "Bright blue sky with white clouds above a Chinese technology campus"
  }
};

export const plasterImages = {
  "cs-foundation": { src: "./plaster/spain-plaster.webp" },
  "deep-learning": { src: "./plaster/england-plaster.webp" },
  "llm-era": { src: "./plaster/france-plaster.webp" },
  "china-ai": { src: "./plaster/argentina-plaster.webp" }
};

[canopyImages, wallImages, skyImages, plasterImages].flatMap((collection) => Object.values(collection)).forEach(({ src }) => {
  const image = new Image();
  image.src = src;
});
