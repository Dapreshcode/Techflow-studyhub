// src/data/Topics.js

export const topicCategories = [
  {
    id: "electrical-engineering",
    title: "Electrical Engineering",
    description: "Core electrical engineering concepts, machines, circuit theory and power systems.",
    icon: "⚡",
    topics: [
      {
        id: "machines",
        title: "Electrical Machines",
        description: "Transformers, DC/AC machines and electromechanical systems.",
        image: "/src/assets/trending1.jpg",

        subtopics: [
          {
            id: "dc-motor",
            title: "DC Motor",
            intro: "Working principle, torque-speed characteristics, losses, and applications."
          },
          {
            id: "transformers",
            title: "Transformers",
            intro: "EMF equation, types, losses, efficiency and practical use cases."
          }
        ]
      },

      {
        id: "circuit-theory",
        title: "Circuit Theory",
        description: "Ohm's law, KCL, KVL and circuit analysis.",
        image: "/src/assets/trending2.jpg",

        subtopics: [
          {
            id: "ohms-law",
            title: "Ohm's Law",
            intro: "Relationship between current, voltage and resistance."
          }
        ]
      }
    ]
  },

  {
    id: "electrical-software",
    title: "Electrical Software",
    description: "MATLAB, Proteus, Multisim, AutoCAD Electrical, ETAP, PSCAD etc.",
    icon: "💻",
    topics: [
      {
        id: "simulation",
        title: "Simulation Tools",
        description: "Software used to model, simulate and design electrical systems.",
        image: "/src/assets/trending3.jpg",

        subtopics: [
          {
            id: "matlab",
            title: "MATLAB & Simulink",
            intro: "Modeling, simulation and calculation tools for engineers."
          }
        ]
      }
    ]
  }
];
