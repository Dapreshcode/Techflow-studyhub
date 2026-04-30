// src/data/articleContent.js
export const articleContent = {
  "electrical-engineering": {
    machines: {
      "dc-motor": [
        {
          id: "dc-motor-intro",
          title: "Introduction to DC Motors",
          summary: "Understanding the basics of DC motor operation.",
          image: "/images/articles/dc-motor.jpg",
          author: "TechFlow Team",
          lastUpdated: "Nov 2025",
          readingTime: 6,
          video: "https://youtube.com/embed/xxxxx",
          content: `
            <h2>Working Principle</h2>
            <p>DC motors work on Fleming's left hand rule...</p>

            <h2>Torque Equation</h2>
            <p>The torque developed is proportional to...</p>
          `
        },
        {
          id: "dc-motor-types",
          title: "Types of DC Motors",
          summary: "Series, Shunt, Compound and Permanent magnet motors.",
          image: "/images/articles/dc-motor-2.jpg",
          author: "TechFlow",
          lastUpdated: "2025",
          readingTime: 5,
          content: `
            <h2>Shunt Motors</h2>
            <p>Shunt motors have...</p>
          `
        }
      ],

      "transformers": [
        {
          id: "transformer-basics",
          title: "Basics of Transformers",
          summary: "EMF equation, turns ratio, losses and efficiency.",
          image: "/images/articles/transformers.jpg",
          author: "TechFlow",
          lastUpdated: "2025",
          content: `
            <h2>EMF Equation</h2>
            <p>The RMS value of induced EMF is...</p>
          `
        }
      ]
    },

    "circuit-theory": {
      "ohms-law": [
        {
          id: "ohm-intro",
          title: "Understanding Ohm's Law",
          summary: "Voltage, current and resistance relationship.",
          image: "/images/articles/ohm.jpg",
          content: `
            <h2>Definition</h2>
            <p>Ohm’s law states...</p>
          `
        }
      ]
    }
  }
};
