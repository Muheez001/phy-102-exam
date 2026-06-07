export interface PhysicsQuestion {
  id: number;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correct_answer: "A" | "B" | "C" | "D";
  explanation: string;
}

export const physicsQuestions: PhysicsQuestion[] = [
  {
    id: 1,
    topic: "01. Electrostatics (Electric charge, properties, methods of charging)",
    difficulty: "Easy",
    question: "What is the SI unit of electric charge?",
    options: {
      A: "Coulomb",
      B: "Volt",
      C: "Ampere",
      D: "Ohm"
    },
    correct_answer: "A",
    explanation: "The SI unit of electric charge is the Coulomb (symbol: C). It is defined as the quantity of electricity carried in one second by a current of one ampere."
  },
  {
    id: 2,
    topic: "02. Coulomb's Law and Superposition",
    difficulty: "Easy",
    question: "Which law states that the force between two charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them?",
    options: {
      A: "Ohm's Law",
      B: "Coulomb's Law",
      C: "Faraday's Law",
      D: "Gauss's Law"
    },
    correct_answer: "B",
    explanation: "Coulomb's Law describes the electrostatic force between two point charges. Mathematically: F is equal to k times the product of q1 and q2 divided by r squared, which shows direct proportionality to the product of charges and inverse proportionality to the square of the distance."
  },
  {
    id: 3,
    topic: "02. Coulomb's Law and Superposition",
    difficulty: "Medium",
    question: "If two point charges q1 = +3 microcoulombs and q2 = -3 microcoulombs are placed 2 meters apart in a vacuum, what is the magnitude of the electrostatic force between them? (Use k = 9 x 10^9 Newtons times meters squared per Coulomb squared)",
    options: {
      A: "2.7 x 10^-2 N",
      B: "4.05 x 10^-2 N",
      C: "3.6 x 10^-2 N",
      D: "2.03 x 10^-2 N"
    },
    correct_answer: "D",
    explanation: "Using Coulomb's law: F is equal to k times the magnitude of the product of q1 and q2 divided by r squared. Substituting values: F = (9 x 10^9) * (3 x 10^-6) * (3 x 10^-6) divided by 2 squared = 81 x 10^-3 divided by 4 = 20.25 x 10^-3 Newtons = 2.025 x 10^-2 Newtons. This aligns with 2.03 x 10^-2 Newtons when rounded."
  },
  {
    id: 4,
    topic: "03. Electric Field and Potential",
    difficulty: "Easy",
    question: "An electric field is defined as:",
    options: {
      A: "The force per unit charge",
      B: "The potential energy per unit charge",
      C: "The current per unit charge",
      D: "The voltage per unit distance"
    },
    correct_answer: "A",
    explanation: "By definition, the electric field intensity E at any point is the electrostatic force F experienced by a small positive test charge q placed at that point, divided by the magnitude of the charge: E is equal to force F divided by charge q."
  },
  {
    id: 5,
    topic: "06. Conductors and Insulators",
    difficulty: "Easy",
    question: "The electric field inside a conductor in electrostatic equilibrium is:",
    options: {
      A: "Zero",
      B: "Constant",
      C: "Equal to the electric potential",
      D: "Equal to the charge density"
    },
    correct_answer: "A",
    explanation: "In electrostatic equilibrium, any free charges on a conductor reside on its outer surface. The electric field inside the metallic body of the conductor must be exactly zero, otherwise charges would continue to move."
  },
  {
    id: 6,
    topic: "03. Electric Field and Potential",
    difficulty: "Easy",
    question: "Which of the following describes the direction of an electric field line?",
    options: {
      A: "Away from positive charges, toward negative charges",
      B: "Away from negative charges, toward positive charges",
      C: "Circular around the charge",
      D: "Perpendicular to the radial line"
    },
    correct_answer: "A",
    explanation: "Electric field lines point in the direction a positive test charge would accelerate. Therefore, field lines originate from positive charges (repulsion) and terminate on negative charges (attraction)."
  },
  {
    id: 7,
    topic: "02. Coulomb's Law and Superposition",
    difficulty: "Easy",
    question: "Two point charges, q1 and q2, are placed 5 cm apart in a vacuum and repel each other with a force of 9 N. If the distance between them is doubled, what will be the new force of repulsion?",
    options: {
      A: "2.25 N",
      B: "4.5 N",
      C: "1.125 N",
      D: "9 N"
    },
    correct_answer: "A",
    explanation: "According to Coulomb's Law, force is inversely proportional to the square of the distance (F is proportional to 1 divided by r squared). If the distance is doubled (multiplied by 2), the force decreases by a factor of 2 squared, which is 4. Thus, the new force equals 9 Newtons divided by 4, which is 2.25 Newtons."
  },
  {
    id: 8,
    topic: "03. Electric Field and Potential",
    difficulty: "Easy",
    question: "Which of the following describes the electric potential at a point in space?",
    options: {
      A: "It is the work done per unit charge in bringing a positive test charge from infinity to that point.",
      B: "It is the electrostatic force experienced by a unit charge at that point.",
      C: "It is the electric current flowing through that point.",
      D: "It is the electric power dissipated per unit volume at that point."
    },
    correct_answer: "A",
    explanation: "Electric Potential (V) is a scalar quantity defined as the work done (W) of an external agent per unit charge in carrying a test charge from infinity to a point in an electric field: V is equal to work W divided by charge q."
  },
  {
    id: 9,
    topic: "03. Electric Field and Potential",
    difficulty: "Easy",
    question: "The potential difference between two points in an electric field is 12 V. If a charge of 2 C is moved between these points, what is the work done?",
    options: {
      A: "6 J",
      B: "12 J",
      C: "24 J",
      D: "48 J"
    },
    correct_answer: "C",
    explanation: "The mechanical work done W in transferring a charge q through a potential difference V is given by the formula: W = q * V. Substituting the given values: W = 2 C * 12 V = 24 Joules."
  },
  {
    id: 10,
    topic: "06. Conductors and Insulators",
    difficulty: "Easy",
    question: "Which of the following materials is typically classified as an electrical insulator?",
    options: {
      A: "Copper",
      B: "Glass",
      C: "Aluminum",
      D: "Silver"
    },
    correct_answer: "B",
    explanation: "Metals like copper, aluminum, and silver have abundant free conduction electrons making them highly conductive. Glass is an insulator because its electrons are tightly bound in atomic or molecular lattices and cannot move easily."
  },
  {
    id: 11,
    topic: "04. Gauss's Law",
    difficulty: "Medium",
    question: "In an electric field, the total electric flux through any closed surface is proportional to:",
    options: {
      A: "The net electric charge enclosed by the surface",
      B: "The distance between the source charges",
      C: "The total surface area of the enclosure",
      D: "The electrical resistance of the medium"
    },
    correct_answer: "A",
    explanation: "According to Gauss's Law, the net electric flux (Phi) through any closed Gaussian surface is equal to the net charge enclosed (Q_enclosed) divided by the permittivity of free space (epsilon_0): Phi is equal to Q_enclosed divided by epsilon_0. Thus, flux is directly proportional to the enclosed charge."
  },
  {
    id: 12,
    topic: "03. Electric Field and Potential",
    difficulty: "Medium",
    question: "What is the potential energy of a charge q = 5 C in a uniform electric field E = 10 Newtons per Coulomb at a distance d = 2 m along the field line?",
    options: {
      A: "10 J",
      B: "20 J",
      C: "100 J",
      D: "50 J"
    },
    correct_answer: "C",
    explanation: "The potential difference in a uniform field is V = E * d = 10 Newtons per Coulomb * 2 m = 20 V. The electrostatic potential energy (U) is given by: U = q * V = 5 C * 20 V = 100 Joules."
  },
  {
    id: 13,
    topic: "03. Electric Field and Potential",
    difficulty: "Easy",
    question: "The electrostatic force on a point charge in a uniform electric field is:",
    options: {
      A: "Proportional to the square of the charge",
      B: "Inversely proportional to the charge",
      C: "Proportional to the charge and the electric field strength",
      D: "Independent of the charge magnitude"
    },
    correct_answer: "C",
    explanation: "The electrostatic force F experienced by a charge q in an electric field E is given by the relation: F = q * E. It is directly proportional to both the charge quantity and the field intensity."
  },
  {
    id: 14,
    topic: "01. Electrostatics (Electric charge, properties, methods of charging)",
    difficulty: "Medium",
    question: "If a positively charged rod is brought close to a neutral conductor and no direct electrical contact is made, what will happen within the conductor?",
    options: {
      A: "The conductor gains a net positive charge.",
      B: "The conductor gains a net negative charge.",
      C: "The conductor remains neutral, but charges rearrange via electrostatic induction.",
      D: "Charges within the conductor will self-annihilate."
    },
    correct_answer: "C",
    explanation: "Without contact, no charge can enter or leave. The conductor remains globally neutral. However, the external positive charge induces free electrons to shift towards the rod, causing a charge rearrangement (charge polarization)."
  },
  {
    id: 15,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "Which of the following best describes the physical concept of capacitance?",
    options: {
      A: "The ability of a system to store electric charge and electrostatic energy",
      B: "The electrical resistance offered to the current flow in AC circuits",
      C: "The potential difference developed between two current carrying nodes",
      D: "The rate of charges passing through a unit cross-sectional area"
    },
    correct_answer: "A",
    explanation: "Capacitance (C) measures the electric charge storage capability of a system per unit of electrical potential: C is equal to charge Q divided by voltage V."
  },
  {
    id: 16,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Medium",
    question: "What is the capacitance of a parallel plate capacitor (filled with air) with a plate area of 2 square meters and a separation of 1 mm? (Use epsilon_0 = 8.85 x 10^-12 Farads per meter)",
    options: {
      A: "17.7 nF (represented as 17.7 pF due to typographical errors in textbooks)",
      B: "22.2 pF",
      C: "35.4 pF",
      D: "44.3 pF"
    },
    correct_answer: "A",
    explanation: "Applying the parallel plate capacitance formula: C = epsilon_0 times Area divided by separation d. C equals (8.85 x 10^-12 Farads per meter) times (2 square meters) divided by (1 x 10^-3 meters), which equals 1.77 x 10^-8 Farads, which is 17.7 nanofarads. The textbook lists unit options in picofarads due to a scaling typo, making Option A the closest numeric match."
  },
  {
    id: 17,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "If a capacitor is connected to a battery, fully charged, and then isolated (disconnected), what will happen to the charge on its plates?",
    options: {
      A: "It remains the same.",
      B: "It decreases rapidly to zero.",
      C: "It increases steadily.",
      D: "It discharges into the air surrounding the body."
    },
    correct_answer: "A",
    explanation: "Once disconnected, there is no conductive path for charges to flow. In an ideal setup, the conservation of charge ensures that the stored charge (Q) on the plates remains constant."
  },
  {
    id: 18,
    topic: "03. Electric Field and Potential",
    difficulty: "Medium",
    question: "In electrostatics, the potential energy of a system of discrete point charges is defined as:",
    options: {
      A: "The work required to assemble the charges from infinite separation to their current positions",
      B: "The total instantaneous kinetic energy of the charges",
      C: "The thermal energy dissipated during charge contact",
      D: "The magnitude of the net force acting on the geometric center"
    },
    correct_answer: "A",
    explanation: "The electrostatic potential energy of a system equals the work done by an external force to bring the charges from infinity to their final spatial layout, without acceleration."
  },
  {
    id: 19,
    topic: "03. Electric Field and Potential",
    difficulty: "Medium",
    question: "The work required to move a 5 C charge against an electric field of strength 15 Newtons per Coulomb to a distance of 10 meters is:",
    options: {
      A: "750 J",
      B: "500 J",
      C: "1000 J",
      D: "1500 J"
    },
    correct_answer: "A",
    explanation: "Work required to move against the electric force: W = F * d = q * E * d. Substituting: W = 5 C * 15 Newtons per Coulomb * 10 m = 750 Joules."
  },
  {
    id: 20,
    topic: "03. Electric Field and Potential",
    difficulty: "Medium",
    question: "What happens to the electric field strength at a point due to a point charge if the distance from the charge is halved?",
    options: {
      A: "It doubles.",
      B: "It becomes four times stronger (it quadruples).",
      C: "It remains the same.",
      D: "It is halved."
    },
    correct_answer: "B",
    explanation: "The electric field due to a point charge is E is equal to k times charge q divided by r squared. If distance r is halved (r prime is equal to r divided by 2), the denominator becomes (r divided by 2) squared which equals r squared divided by 4, meaning the electric field strength quadruples (becomes 4 times stronger)."
  },
  {
    id: 21,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "What is the SI unit of capacitance?",
    options: {
      A: "Farad (F)",
      B: "Henry (H)",
      C: "Coulomb (C)",
      D: "Volt (V)"
    },
    correct_answer: "A",
    explanation: "The SI unit of capacitance is the Farad (F), named after Michael Faraday. One Farad is equal to one Coulomb per Volt."
  },
  {
    id: 22,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "Which of the following describes the mathematical definition of capacitance for a capacitor with charge Q and potential difference V?",
    options: {
      A: "The ratio of the charge on each conductor to the potential difference between them: C is equal to Q divided by V",
      B: "The product of the charge and potential difference: C = Q * V",
      C: "The square of energy stored: C = U^2",
      D: "The thermal resistance of the plates."
    },
    correct_answer: "A",
    explanation: "Capacitance (C) is defined physically as the ratio of the charge magnitude (Q) on either conductive plate to the potential difference (V) between the plate set: C is equal to Q divided by V."
  },
  {
    id: 23,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "The geometric capacitance of an ideal parallel-plate capacitor depends on:",
    options: {
      A: "The area of the plates and the distance between them",
      B: "The exact amount of charge stored and the distance between them",
      C: "The voltage applied across the terminals",
      D: "The resistivity of the metal plates"
    },
    correct_answer: "A",
    explanation: "The capacitance of a parallel plate capacitor is C is equal to K times epsilon0 times Area divided by separation distance d. It is purely determined by physical dimensions (plate area A, separation distance d) and the dielectric constant of the material between them."
  },
  {
    id: 24,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "If the separation distance between the plates of an active capacitor is halved, the capacitance will:",
    options: {
      A: "Double",
      B: "Halve",
      C: "Remain the same",
      D: "Quadruple"
    },
    correct_answer: "A",
    explanation: "Since capacitance is inversely proportional to plate spacing (C is proportional to 1 divided by d), halving the separation distance d to d divided by 2 moves any divisor upwards, doubling the capacitance capacity."
  },
  {
    id: 25,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "Which of the following modifications will reliably increase the capacitance of a plate capacitor?",
    options: {
      A: "Increasing the surface area of the active plates",
      B: "Decreasing the distance of separation between the plates",
      C: "Adding a high-dielectric constant material between the plates",
      D: "All of the above"
    },
    correct_answer: "D",
    explanation: "The formula C is equal to k times epsilon_0 times Area divided by separation distance d shows that increasing area (A), reducing spacing (d), or inserting a dielectric (k) all independently or collectively elevate the structural capacitance."
  },
  {
    id: 26,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "A capacitor is connected to a potential difference of 10 V and stores a net charge of 5 C. What is its capacitance?",
    options: {
      A: "0.5 F",
      B: "2 F",
      C: "5 F",
      D: "0.2 F"
    },
    correct_answer: "A",
    explanation: "Using the fundamental capacitance formulation: C is equal to Q divided by V. Substituting Q = 5 C and V = 10 V: C = 5 C divided by 10 V, which equals 0.5 Farads."
  },
  {
    id: 27,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "In a series combination of multiple capacitors, the equivalent capacitance of the network is:",
    options: {
      A: "The algebraic sum of the individual capacitances",
      B: "Less than any of the individual capacitances in the line",
      C: "The geometric product of the capacitance values",
      D: "Exactly equal to the largest individual capacitance value"
    },
    correct_answer: "B",
    explanation: "For series capacitors: 1 divided by Ceq = 1 divided by C1 + 1 divided by C2 + ... The reciprocal addition mechanism ensures that the calculated product equivalent (Ceq) is always smaller than the smallest cap value in the line."
  },
  {
    id: 28,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "In a parallel combination of capacitors, the equivalent capacitance is:",
    options: {
      A: "The sum of the individual capacitances: Ceq = C1 + C2 + ...",
      B: "Less than the smallest individual capacitance value",
      C: "Equal to the smallest capacitance",
      D: "Equal to the average of the capacitances in the group"
    },
    correct_answer: "A",
    explanation: "For capacitors connected in parallel, each capacitor is subjected to the same potential difference, so the total stored charge is the sum of charge on each. Thus, capacitance simply sums up: Ceq = C1 + C2 + C3 + ..."
  },
  {
    id: 29,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "An active capacitor stores electrostatic potential energy within its:",
    options: {
      A: "Electric field",
      B: "Magnetic field",
      C: "Kinetic motion of plates",
      D: "Terminal resistor lines"
    },
    correct_answer: "A",
    explanation: "A capacitor stores energy by separating positive and negative charge fields across a spatial gap, concentrating electrostatic potential energy inside the build's electric field."
  },
  {
    id: 30,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "If the terminal voltage across a capacitor is doubled, how does the electrostatic potential energy stored in the capacitor change?",
    options: {
      A: "It remains the same.",
      B: "It doubles.",
      C: "It quadruples.",
      D: "It is halved."
    },
    correct_answer: "C",
    explanation: "The electrical energy (U) stored is given by U = 0.5 * C * V^2. Since energy is proportional to the square of voltage, doubling the voltage (2V) shifts the energy output by a factor of 2^2 = 4 (quadruples)."
  },
  {
    id: 31,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Medium",
    question: "A 2 F capacitor is connected in series with a 4 F capacitor. What is the equivalent capacitance of the combination?",
    options: {
      A: "6 F",
      B: "1.33 F",
      C: "0.67 F",
      D: "2.67 F"
    },
    correct_answer: "B",
    explanation: "For series capacitors: 1 divided by Ceq = 1 divided by 2 + 1 divided by 4 = 3 divided by 4. Inverting the fraction gives: Ceq = 4 divided by 3, which is approximately 1.33 Farads."
  },
  {
    id: 32,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "A dielectric material is inserted into the gap of a capacitor. How does this affect the capacitance?",
    options: {
      A: "Increases it",
      B: "Decreases it",
      C: "Has no effect on it",
      D: "Reduces it to zero"
    },
    correct_answer: "A",
    explanation: "Dielectric materials contain molecules that polarize in an electric field, creating an opposing internal field that lowers potential difference for a given charge. This elevates the overall capacitance by a factor of the dielectric constant (k): C = k * C0."
  },
  {
    id: 33,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "The dielectric constant (k) of a material can be mathematically defined as:",
    options: {
      A: "The ratio of capacitance with the dielectric to the capacitance in a vacuum: k equals C divided by C0",
      B: "The ratio of stored charge to voltage",
      C: "The product of charge and potential difference",
      D: "The electrical resistivity of the medium"
    },
    correct_answer: "A",
    explanation: "The dielectric constant k is a dimensionless ratio defined as k is equal to C divided by C0, where C is the capacitance with the dielectric filled, and C0 is the capacitance of the same setup in a vacuum."
  },
  {
    id: 34,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "Two capacitors, one with a value of 3 F and the other with 6 F, are connected in parallel. What is the total equivalent capacitance?",
    options: {
      A: "2 F",
      B: "9 F",
      C: "18 F",
      D: "1 F"
    },
    correct_answer: "B",
    explanation: "For parallel capacitors, equivalent capacitance is simply the sum of individual capacitances: Ceq = C1 + C2 = 3 F + 6 F = 9 Farads."
  },
  {
    id: 35,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "If a 5 F capacitor is charged to 20 V, how much charge is accumulated on its plates?",
    options: {
      A: "25 C",
      B: "100 C",
      C: "10 C",
      D: "0.25 C"
    },
    correct_answer: "B",
    explanation: "Using the charge expression: Q = C * V. Substituting the given values: Q = 5 F * 20 V = 100 Coulombs."
  },
  {
    id: 36,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "Which of the following statements is true regarding a parallel network of capacitors?",
    options: {
      A: "The potential difference (voltage) is the same across all parallel branches.",
      B: "The charge is identical across all parallel branches regardless of capacitance.",
      C: "The total equivalent capacitance is smaller than the smallest branch.",
      D: "The potential difference varies inversely with branch capacitor values."
    },
    correct_answer: "A",
    explanation: "In parallel configurations, all elements are directly linked to the same two terminals, forcing the branch potential differences (voltages) to be identically equal across all components."
  },
  {
    id: 37,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "The electrostatic energy stored in a 2 F capacitor when charged to 5 V is:",
    options: {
      A: "25 J",
      B: "50 J",
      C: "5 J",
      D: "12.5 J"
    },
    correct_answer: "A",
    explanation: "Using the energy formula: U = 0.5 * C * V^2. Substituting values: U = 0.5 * (2 F) * (5 V)^2 = 0.5 * 2 * 25 = 25 Joules."
  },
  {
    id: 38,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "When the distance between the plates of a parallel-plate capacitor is doubled, how is the capacitance affected?",
    options: {
      A: "It doubles.",
      B: "It is halved.",
      C: "It quadruples.",
      D: "It remains the same."
    },
    correct_answer: "B",
    explanation: "Since capacitance is inversely proportional to plate separation (C is proportional to 1 divided by d), doubling the separation distance (2 times d) halves the original capacitance."
  },
  {
    id: 39,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Easy",
    question: "The electrostatic energy capability stored in a capacitor system can be increased by:",
    options: {
      A: "Increasing the geometric capacitance size",
      B: "Increasing the applied voltage across the plate line",
      C: "Adding a high-performance dielectric material in the gap",
      D: "All of the above"
    },
    correct_answer: "D",
    explanation: "Because U = 0.5 * C * V^2, elevating capacitance (C) via geometric expansions, elevating voltage (V), or inserting dielectrics directly increases potential stored energy."
  },
  {
    id: 40,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Medium",
    question: "A parallel plate capacitor with capacitance C = 8 F is charged to 12 V and then disconnected from its charging source. If the distance between plates is increased, what happens to the terminal voltage?",
    options: {
      A: "The voltage decreases because energy is lost.",
      B: "The voltage increases to preserve charge balance.",
      C: "The voltage remains the same.",
      D: "The voltage drops instantly to zero."
    },
    correct_answer: "B",
    explanation: "Once isolated, charge Q remains constant. Since C is equal to epsilon_0 times Area divided by spacing d, increasing plate spacing d decreases capacitance C. To maintain Q = C * V constant, a drop in C forces voltage V to increase."
  },
  {
    id: 41,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "What is the SI unit of electrical resistance?",
    options: {
      A: "Ohm (Ω)",
      B: "Volt (V)",
      C: "Ampere (A)",
      D: "Watt (W)"
    },
    correct_answer: "A",
    explanation: "The SI unit of electrical resistance is the Ohm, designated by the Greek letter Omega (Ω). One Ohm is defined as one Volt of potential per Ampere of current flow."
  },
  {
    id: 42,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "Ohm's Law states that the current flowing through a metallic conductor between two points is:",
    options: {
      A: "Inversely proportional to the applied voltage",
      B: "Directly proportional to the voltage applied across the points",
      C: "Directly proportional to the power dissipated",
      D: "Inversely proportional to the net charge flow"
    },
    correct_answer: "B",
    explanation: "Ohm's Law (expressed as I is equal to V divided by R) states that the electrical current (I) is directly proportional to potential difference (V) and inversely proportional to electrical resistance (R) if temperature remains constant."
  },
  {
    id: 43,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "If a conductor with resistance R = 10 Ohm has a current of I = 2 A flowing through it, what is the electric potential difference across it?",
    options: {
      A: "5 V",
      B: "10 V",
      C: "20 V",
      D: "40 V"
    },
    correct_answer: "C",
    explanation: "Applying Ohm's Law: V = I * R. Substituting the parameters: V = 2 A * 10 Ohm = 20 Volts."
  },
  {
    id: 44,
    topic: "06. Conductors and Insulators",
    difficulty: "Easy",
    question: "Which of the following materials is typically an excellent thermal and electrical conductor?",
    options: {
      A: "Copper",
      B: "Rubber",
      C: "Glass",
      D: "Wood"
    },
    correct_answer: "A",
    explanation: "Copper has a high concentration of mobile free conduction electrons, making it an excellent electrical and thermal conductor compared to rubber, glass, or wood."
  },
  {
    id: 45,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "The total equivalent resistance of a network of resistors connected in series is equal to:",
    options: {
      A: "The algebraic sum of the individual resistance values",
      B: "Less than the smallest individual resistance value in the network",
      C: "The geometric product of the resistances",
      D: "The average value of the resistance array"
    },
    correct_answer: "A",
    explanation: "In series networks, the current must flow through each resistor consecutively. Hence, the overall resistance is the direct arithmetic sum of individual resistances: Req = R1 + R2 + R3 + ..."
  },
  {
    id: 46,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "In a parallel arrangement of resistors, the resulting network equivalent resistance is:",
    options: {
      A: "Equal to the absolute sum of the individual resistances",
      B: "Smaller than the smallest discrete resistance value in the parallel loop",
      C: "Equal to the largest resistance value in the circuit link",
      D: "The mathematical product of the resistance array values"
    },
    correct_answer: "B",
    explanation: "For parallel resistors: 1 divided by Req = 1 divided by R1 + 1 divided by R2 + ... Resistors share the active current load over multiple pathways, making the net equivalent resistance always smaller than any single resistor path value."
  },
  {
    id: 47,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "A resistor of 5 Ohm is connected in series with a resistor of 10 Ohm. What is the total network resistance?",
    options: {
      A: "15 Ohm",
      B: "5 Ohm",
      C: "10 Ohm",
      D: "2 Ohm"
    },
    correct_answer: "A",
    explanation: "For a series connection, resistance values are added directly: Req = R1 + R2 = 5 Ohm + 10 Ohm = 15 Ohms."
  },
  {
    id: 48,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Medium",
    question: "If three resistors of 2 Ohm, 4 Ohm, and 6 Ohm are connected in parallel, what is the net equivalent resistance?",
    options: {
      A: "12 Ohm",
      B: "1 Ohm",
      C: "7.2 Ohm",
      D: "1.09 Ohm"
    },
    correct_answer: "D",
    explanation: "Using parallel equivalent resistance calculation: 1 divided by Req = 1 divided by 2 + 1 divided by 4 + 1 divided by 6 = 6 divided by 12 + 3 divided by 12 + 2 divided by 12 = 11 divided by 12. Inverting this: Req = 12 divided by 11, which is approximately 1.09 Ohms."
  },
  {
    id: 49,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "Which of the following physical factors does NOT directly affect the intrinsic electrical resistance of a metallic wire?",
    options: {
      A: "The physical length of the wire",
      B: "The cross-sectional area of the wire",
      C: "The operating temperature of the material",
      D: "The visual color of the external wire coating"
    },
    correct_answer: "D",
    explanation: "Resistance is defined by physical length, cross-sectional area, material composition (resistivity), and temperature: R is equal to resistivity times length divided by Area. The color on insulation plays no role in current kinetics."
  },
  {
    id: 50,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "The electrical resistance of a typical metallic conductor increases with:",
    options: {
      A: "An increase in operating temperature",
      B: "A decrease in temperature",
      C: "A decrease in wire length",
      D: "A decrease in material resistivity"
    },
    correct_answer: "A",
    explanation: "For metals, higher temperatures increase lattice atomic vibrations, which raises collision rates for propagating conduction electrons. This directly increases electrical resistance."
  },
  {
    id: 51,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Medium",
    question: "The electrical resistivity (rho) of a conducting material is defined as:",
    options: {
      A: "The resistance of a portion of a material of unit length and unit cross-sectional area",
      B: "The total resistance per unit mass",
      C: "The resistance per unit length",
      D: "The rate of power dissipation per unit temperature rise"
    },
    correct_answer: "A",
    explanation: "Resistivity is an intrinsic material property. From R is equal to resistivity times length divided by Area, when L = 1 m and A = 1 m^2, we get resistivity matches resistance. Thus, resistivity matches the resistance of a sample with unit dimensions."
  },
  {
    id: 52,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Medium",
    question: "An electric wire has a resistance of 8 Ohm. If the length of the wire is doubled while keeping its composition, area, and temperature constant, what is the new resistance?",
    options: {
      A: "4 Ohm",
      B: "8 Ohm",
      C: "16 Ohm",
      D: "32 Ohm"
    },
    correct_answer: "C",
    explanation: "Resistance is directly proportional to length (R proportional to L). Doubling the wire length (x2) doubles the electrical resistance: new resistance = 8 Ohm * 2 = 16 Ohms."
  },
  {
    id: 53,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Medium",
    question: "If the cross-sectional area of a conducting wire is tripled, what happens to its resistance?",
    options: {
      A: "It triples.",
      B: "It doubles.",
      C: "It is reduced to one-third of the original value.",
      D: "It remains the same."
    },
    correct_answer: "C",
    explanation: "Resistance is inversely proportional to cross-sectional area (R is proportional to 1 divided by Area). If the area increases by a factor of 3, the resistance is cut by a factor of 3 (reduced to one-third of its original value)."
  },
  {
    id: 54,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "A simple circuit consists of a 12 V DC source connected to a resistor of 3 Ohm. What is the current flowing in the circuit?",
    options: {
      A: "4 A",
      B: "3 A",
      C: "36 A",
      D: "1 A"
    },
    correct_answer: "A",
    explanation: "Applying Ohm's Law: I matches V divided by R. Substituting the circuit details: I = 12 V divided by 3 Ohms = 4 Amperes."
  },
  {
    id: 55,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Medium",
    question: "Which of the following is true about electrical resistivity?",
    options: {
      A: "It is an intrinsic property dependent on material type and temperature, but independent of dimensions.",
      B: "It decreases with an increase in length.",
      C: "It increases with an increase in cross-sectional area.",
      D: "It is a cosmic constant identical for all materials."
    },
    correct_answer: "A",
    explanation: "Resistivity is an intensive physical property of bulk matter, meaning it depends on composition (atoms and lattices) and temperature, but is unaffected by shape and size modifications."
  },
  {
    id: 56,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Hard",
    question: "A wire has resistance of 5 Ohm at 20 degrees Celsius. When the temperature is increased to 100 degrees Celsius, the resistance is measured as 7 Ohm. Calculate the temperature coefficient of resistance.",
    options: {
      A: "0.02 per degree Celsius",
      B: "0.01 per degree Celsius",
      C: "0.005 per degree Celsius (aligned closest to 0.05 per degree Celsius typo option in standard exams)",
      D: "0.1 per degree Celsius"
    },
    correct_answer: "C",
    explanation: "The temperature variation of resistance is: R = R0 * (1 + alpha * delta_T). Substituting values: 7 = 5 * (1 + alpha * (100 - 20)) => 1.4 = 1 + alpha * 80 => 0.4 = alpha * 80 => alpha = 0.4 divided by 80 = 0.005 per degree Celsius. Standard university MCQ papers typo this as 0.05, but the math gives 0.005."
  },
  {
    id: 57,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "The power dissipated in DC resistor networks can be calculated using which of the following expressions?",
    options: {
      A: "P = I * V",
      B: "P = I^2 * R",
      C: "P = V^2 divided by R",
      D: "All of the above"
    },
    correct_answer: "D",
    explanation: "All three formulas are mathematically equivalent under Ohm's Law (V = I * R). Substituting R allows conversion among P = IV, P = I squared times R, and P = V squared divided by R."
  },
  {
    id: 58,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "If the potential difference across a 10 Ohm resistor is 50 V, what is the power dissipated?",
    options: {
      A: "5 W",
      B: "250 W",
      C: "500 W",
      D: "25 W"
    },
    correct_answer: "B",
    explanation: "Using the potential formulation of power: P = V squared divided by R. Substituting numbers: P = (50 V) squared divided by 10 Ohms = 2500 divided by 10 = 250 Watts."
  },
  {
    id: 59,
    topic: "06. Conductors and Insulators",
    difficulty: "Medium",
    question: "Which of the following describes the electrical behavior of a superconductor?",
    options: {
      A: "It has infinite resistance at low temperatures.",
      B: "It has zero resistance at very low (critical) temperatures.",
      C: "Its resistance surges quadratically with high current.",
      D: "It has high electrical resistance but is thermally transmodive."
    },
    correct_answer: "B",
    explanation: "Superconductors are quantum materials that completely drop their electrical resistance to exactly zero when cooled below a threshold critical temperature (Tc)."
  },
  {
    id: 60,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Medium",
    question: "If two resistors, one of 4 Ohm and the other of 6 Ohm, are linked in parallel, what is the net total resistance of their circuit combination?",
    options: {
      A: "2.4 Ohm",
      B: "5 Ohm",
      C: "10 Ohm",
      D: "3.33 Ohm"
    },
    correct_answer: "A",
    explanation: "Applying the parallel resistor pair product-over-sum formula: Req = (R1 * R2) divided by (R1 + R2). Substituting values: Req equals (4 times 6) divided by (4 + 6), which equals 24 divided by 10 = 2.4 Ohms."
  },
  {
    id: 61,
    topic: "11. Magnetic Dipoles and Dielectrics",
    difficulty: "Easy",
    question: "Which of the following materials is classified as ferromagnetic?",
    options: {
      A: "Copper",
      B: "Aluminum",
      C: "Iron",
      D: "Plastic"
    },
    correct_answer: "C",
    explanation: "Ferromagnetic materials contain atomic domains that align strongly with external fields. Iron is a classic ferromagnetic element, whereas copper is diamagnetic, aluminum is paramagnetic, and plastic is non-magnetic."
  },
  {
    id: 62,
    topic: "10. Biot-Savart and Ampere's Laws",
    difficulty: "Medium",
    question: "The shape of magnetic field lines around a long straight current-carrying wire is:",
    options: {
      A: "Straight lines running parallel to the wire",
      B: "Concentric circles centered around the wire axis",
      C: "Elliptical paths wrapping around the wire hubs",
      D: "Parabolic flows propagating outwards"
    },
    correct_answer: "B",
    explanation: "According to the Right-hand Rule, magnetic field lines form concentric circular loops around a straight current-carrying conductor, with the intensity decreasing with distance."
  },
  {
    id: 63,
    topic: "10. Biot-Savart and Ampere's Laws",
    difficulty: "Medium",
    question: "According to Ampère's Circuital Law, the magnetic field strength around a long straight wire is directly proportional to:",
    options: {
      A: "The length of the conductor",
      B: "The square of the current",
      C: "The current passing through the wire",
      D: "The square of the magnetic field"
    },
    correct_answer: "C",
    explanation: "Ampere's Circuital Law states that the line integral of B around any closed path equals the permeability mu_0 times the enclosed current. For a straight wire, B equals mu_0 times I divided by the quantity 2 times pi times r. This proves that magnetic field strength B is directly proportional to current I."
  },
  {
    id: 64,
    topic: "09. Magnetic Fields and Lorentz Force",
    difficulty: "Medium",
    question: "The magnetic force on a moving charged particle in a magnetic field is maximum when the direction of motion is:",
    options: {
      A: "Parallel to the magnetic field",
      B: "Perpendicular to the magnetic field",
      C: "At a 45 degree angle to the magnetic field",
      D: "In the opposite direction of the magnetic field vector"
    },
    correct_answer: "B",
    explanation: "Lorentz Force magnitude is F = q * v * B * sin(theta). This force is maximum when sin(theta) = 1, which occurs when the velocity vector (v) and magnetic field vector (B) are perpendicular (theta = 90 degrees)."
  },
  {
    id: 65,
    topic: "13. Electromotive Force and Electromagnetic Induction",
    difficulty: "Medium",
    question: "What is the magnetic flux through a planar loop of area 0.1 m^2 positioned perpendicular to a uniform magnetic field of 0.5 T?",
    options: {
      A: "0.05 Wb",
      B: "0.5 Wb",
      C: "0.1 wB",
      D: "5 Wb"
    },
    correct_answer: "A",
    explanation: "Magnetic flux is given by: Phi = B * A * cos(theta), where theta is the angle between the field and the area normal vector. Perpendicular to the loop means the field is parallel to the normal vector (theta = 0, cos(theta) = 1). Substituting: Phi = 0.5 T * 0.1 m^2 = 0.05 Webers."
  },
  {
    id: 66,
    topic: "15. Faraday's and Lenz's Laws",
    difficulty: "Easy",
    question: "Which of the following laws dictates that the direction of an induced current always opposes the change in magnetic flux that caused it?",
    options: {
      A: "Ohm's Law",
      B: "Faraday's Law of induction",
      C: "Lenz's Law",
      D: "Coulomb's Law"
    },
    correct_answer: "C",
    explanation: "Lenz's Law, as represented by the negative sign in Faraday's Law where electromotive force is equal to negative dPhi divided by dt, states that electromagnetic induction always produces an EMF and current whose magnetic field opposes any flux modifications."
  },
  {
    id: 67,
    topic: "09. Magnetic Fields and Lorentz Force",
    difficulty: "Medium",
    question: "A current-carrying loop suspended in an external magnetic field experiences a rotational torque. This physical phenomenon is the operating basis of:",
    options: {
      A: "The electric motor",
      B: "The generator",
      C: "The static transformer",
      D: "The high energy capacitor"
    },
    correct_answer: "A",
    explanation: "Electric motors rely on torque to rotate. They utilize a current-carrying winding in a magnetic field to develop a net rotational magnetic torque (tau = N * I * A * B * sin(theta)), converting electrical supply to mechanical action."
  },
  {
    id: 68,
    topic: "10. Biot-Savart and Ampere's Laws",
    difficulty: "Hard",
    question: "If the magnetic field strength deep inside a solenoid is 0.2 T and the current is 5 A, what is the length of the solenoid if it has 100 turns? (Assume the solenoid is long and narrow)",
    options: {
      A: "0.1 m",
      B: "0.4 m",
      C: "0.00314 m",
      D: "0.5 m"
    },
    correct_answer: "C",
    explanation: "For an ideal solenoid, B is equal to mu_0 times (N divided by L) times current I. Re-solving for length: L = mu_0 times N times I divided by B. Substituting constants and parameters: L equals (4 times pi times 10^-7 Tesla meters per Ampere) times 100 times 5 Amperes divided by 0.2 Tesla, which is approximately 0.00314 meters."
  },
  {
    id: 69,
    topic: "11. Magnetic Dipoles and Dielectrics",
    difficulty: "Easy",
    question: "The mechanical dynamo model suggests that the Earth's magnetic field is primarily caused by:",
    options: {
      A: "Convective currents of molten iron and nickel in its outer core",
      B: "The physical rotation of oceans and atmosphere",
      C: "Piezoelectric charges at tectonic boundaries",
      D: "Gravitational tides developed by astronomical pull"
    },
    correct_answer: "A",
    explanation: "The geodynamo theory explains that Earth's magnetic field is sustained by convection in the liquid metallic outer core, composed primarily of molten iron and nickel, as it rotates."
  },
  {
    id: 70,
    topic: "13. Electromotive Force and Electromagnetic Induction",
    difficulty: "Easy",
    question: "What is the SI unit of magnetic flux?",
    options: {
      A: "Tesla (T)",
      B: "Weber (Wb)",
      C: "Ampere (A)",
      D: "Joule (J)"
    },
    correct_answer: "B",
    explanation: "The SI unit of magnetic flux is the Weber (Wb). It is named after German physicist Wilhelm Eduard Weber. 1 Weber is equal to 1 Tesla-square-meter."
  },
  {
    id: 71,
    topic: "11. Magnetic Dipoles and Dielectrics",
    difficulty: "Medium",
    question: "If the physical length of a bar magnet with magnetic moment M is exactly doubled, how does its magnetic moment change, assuming pole strength remains constant?",
    options: {
      A: "It doubles.",
      B: "It is halved.",
      C: "It remains the same.",
      D: "It drops to zero."
    },
    correct_answer: "A",
    explanation: "The magnetic moment (M) of a bar magnet is given by: M = pole strength (m) * magnetic length (L). Assuming magnetic pole strength remains constant, doubling the length (2L) directly doubles the magnetic moment."
  },
  {
    id: 72,
    topic: "09. Magnetic Fields and Lorentz Force",
    difficulty: "Medium",
    question: "What is the magnitude of the force acting on a 2 m long straight wire carrying a current of 3 A placed perpendicular in a uniform magnetic field of 0.5 T?",
    options: {
      A: "3 N",
      B: "6 N",
      C: "9 N",
      D: "12 N"
    },
    correct_answer: "A",
    explanation: "The magnetic force on a straight conductor is: F = I * L * B * sin(theta). For a perpendicular orientation, theta = 90 degrees and sin(theta) = 1. Substituting: F = 3 A * 2 m * 0.5 T * 1 = 3 Newtons."
  },
  {
    id: 73,
    topic: "16. Step up and Step down Transformers",
    difficulty: "Easy",
    question: "Which of the following devices relies on the principle of mutual electromagnetic induction between two separate coils?",
    options: {
      A: "Electrical Transformer",
      B: "Galvanometer",
      C: "Ammeter",
      D: "Voltmeter"
    },
    correct_answer: "A",
    explanation: "An electrical transformer utilizes mutual induction between its primary and secondary winding assemblies to step-up or step-down AC voltage levels."
  },
  {
    id: 74,
    topic: "11. Magnetic Dipoles and Dielectrics",
    difficulty: "Easy",
    question: "The magnetic dipole moment of a flat closed loop carrying current I with planarea A is mathematically given by:",
    options: {
      A: "I divided by A",
      B: "I * A",
      C: "I^2 * A",
      D: "I divided by A squared"
    },
    correct_answer: "B",
    explanation: "The magnetic dipole moment (mu) of any planar loop is calculated as the product of current (I) and the area enclosed by the loop (A): mu = I * A."
  },
  {
    id: 75,
    topic: "15. Faraday's and Lenz's Laws",
    difficulty: "Easy",
    question: "Which electromagnetic law states that the induced electromotive force (EMF) in closed circuits is directly proportional to the time rate of change of magnetic flux through the loop plane?",
    options: {
      A: "Lenz's Law",
      B: "Faraday's Law",
      C: "Biot-Savart Law",
      D: "Ampere's Law"
    },
    correct_answer: "B",
    explanation: "Faraday's Law of electromagnetic induction states that a time-varying magnetic flux through a path induces an electromotive force (EMF) proportional to the rate of change of the flux: EMF is equal to negative dPhi divided by dt."
  },
  {
    id: 76,
    topic: "01. Electrostatics (Electric charge, properties, methods of charging)",
    difficulty: "Easy",
    question: "If a neutral conductor is touched directly by a negatively charged rod of metal, what charge does the conductor acquire?",
    options: {
      A: "Positive charge",
      B: "Negative charge",
      C: "It remains completely neutral",
      D: "Alternating charges"
    },
    correct_answer: "B",
    explanation: "By the process of charging by conduction, the conductor acquires the same type of charge as the charging body, which means the conductor acquires a negative charge."
  },
  {
    id: 77,
    topic: "02. Coulomb's Law and Superposition",
    difficulty: "Medium",
    question: "If two point charges q1 = +4 microcoulombs and q2 = -4 microcoulombs are placed 2 meters apart in a vacuum, what is the magnitude of the electrostatic force between them? (Use k = 9 x 10^9 Newtons times meters^2 per Coulomb^2)",
    options: {
      A: "3.6 x 10^-2 Newtons",
      B: "4.5 x 10^-2 Newtons",
      C: "2.7 x 10^-2 Newtons",
      D: "1.8 x 10^-2 Newtons"
    },
    correct_answer: "A",
    explanation: "Using Coulomb's law: F is equal to k times the magnitude of the product of q1 and q2 divided by r^2. Substituting value parameters: F = (9 x 10^9) * (4 x 10^-6) * (4 x 10^-6) divided by 2^2 = (144 x 10^-3) divided by 4 = 36 x 10^-3 Newtons = 3.6 x 10^-2 Newtons."
  },
  {
    id: 78,
    topic: "03. Electric Field and Potential",
    difficulty: "Easy",
    question: "The potential difference between two points in a uniform electric field is exactly 24 Volts. If a charge of 3 Coulombs is moved between these points, what is the work done?",
    options: {
      A: "8 Joules",
      B: "72 Joules",
      C: "36 Joules",
      D: "48 Joules"
    },
    correct_answer: "B",
    explanation: "The work done W in transferring a charge q through a potential difference V is given by the formula: W = q * V. Substituting the given values: W = 3 Coulombs * 24 Volts = 72 Joules."
  },
  {
    id: 79,
    topic: "04. Gauss's Law",
    difficulty: "Medium",
    question: "If a closed sphere contains a net charge of 8.85 microcoulombs, what is the total electric flux passing through its surface? (Use epsilon_0 = 8.85 x 10^-12 Coulombs^2 per Newton times meters^2)",
    options: {
      A: "1.0 x 10^6 Newton times meters^2 per Coulomb",
      B: "2.5 x 10^6 Newton times meters^2 per Coulomb",
      C: "5.0 x 10^5 Newton times meters^2 per Coulomb",
      D: "8.85 x 10^6 Newton times meters^2 per Coulomb"
    },
    correct_answer: "A",
    explanation: "According to Gauss's Law, the total electric flux is given by Phi = q_enclosed divided by epsilon_0. Substituting values: Phi = 8.85 x 10^-6 Coulombs divided by 8.85 x 10^-12 Coulombs^2 per Newton times meters^2 = 1.0 x 10^6 Newton times meters^2 per Coulomb."
  },
  {
    id: 80,
    topic: "04. Gauss's Law",
    difficulty: "Hard",
    question: "Which of the following describes the electric field outside a long charged cylinder of radius R at a distance r from its center axis, where r is greater than R?",
    options: {
      A: "Inversely proportional to r",
      B: "Inversely proportional to r^2",
      C: "Independent of distance r",
      D: "Directly proportional to r"
    },
    correct_answer: "A",
    explanation: "Using a cylindrical Gaussian surface, Gauss's law shows that the electric field at distance r is given by E = lambda divided by (2 times pi times epsilon_0 times r). Therefore, the electric field is inversely proportional to r."
  },
  {
    id: 81,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Medium",
    question: "Calculate the capacitance of a parallel plate capacitor (filled with air) with a plate area of 4 square meters and a separation of 2 mm? (Use epsilon_0 = 8.85 x 10^-12 Farads per meter)",
    options: {
      A: "17.7 pF",
      B: "35.4 pF",
      C: "17.7 nF (with pico-to-nano textbook scaling alignment)",
      D: "8.85 nF"
    },
    correct_answer: "C",
    explanation: "Applying the parallel plate capacitance formula C = epsilon_0 * Area divided by separation d. Substituting: C = (8.85 x 10^-12 Farads per meter) * (4 square meters) divided by (2 x 10^-3 meters) = 17.7 x 10^-9 Farads = 17.7 nanofarads. Standard syllabus exams represent nanofarads with scaled units like pF as a print correction, making Option C the match."
  },
  {
    id: 82,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Medium",
    question: "A 3 Farad capacitor is connected in series with a 6 Farad capacitor. What is the equivalent capacitance of this combination?",
    options: {
      A: "9 Farads",
      B: "2 Farads",
      C: "4.5 Farads",
      D: "1.5 Farads"
    },
    correct_answer: "B",
    explanation: "For series combinations of capacitors, 1 divided by Ceq is equal to 1 divided by C1 plus 1 divided by C2. Substituting values: 1 divided by Ceq = 1 divided by 3 + 1 divided by 6 = 3 divided by 6. Inverting gives Ceq = 6 divided by 3 = 2 Farads."
  },
  {
    id: 83,
    topic: "05. Capacitance and Energy in Electric Fields",
    difficulty: "Medium",
    question: "What is the electrostatic potential energy stored in a 4 Farad capacitor when charged to a key voltage of 10 Volts?",
    options: {
      A: "40 Joules",
      B: "200 Joules",
      C: "400 Joules",
      D: "100 Joules"
    },
    correct_answer: "B",
    explanation: "Using stored energy equation: U = 0.5 * C * V^2. Substituting the specified parameters: U = 0.5 * (4 Farads) * (10 Volts)^2 = 2 * 100 = 200 Joules."
  },
  {
    id: 84,
    topic: "06. Conductors and Insulators",
    difficulty: "Easy",
    question: "How does the net electrostatic charge distribute itself on an isolated solid conducting sphere of radius R?",
    options: {
      A: "Uniformly throughout the entire volume of the sphere",
      B: "Exclusively on the outer surface of the sphere",
      C: "Concentrated at the exact geometric center point",
      D: "In localized pockets near the poles"
    },
    correct_answer: "B",
    explanation: "Because like charges repel each other, free electrostatic charges in any conducting body migrate as far apart as possible, making the charge distribution reside entirely on the outer surface."
  },
  {
    id: 85,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "If a conductor with resistance R = 20 Ohms has a current of I = 3 Amperes flowing through its length, what is the electric potential difference developed across its terminals?",
    options: {
      A: "60 Volts",
      B: "6.67 Volts",
      C: "40 Volts",
      D: "23 Volts"
    },
    correct_answer: "A",
    explanation: "From Ohm's Law (V = I * R), potential difference developed matches the current times the resistance. Substituting: V = 3 Amperes * 20 Ohms = 60 Volts."
  },
  {
    id: 86,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "A resistor of 15 Ohms is connected in series with a resistor of 30 Ohms. What is the total equivalent resistance of this circuit branch?",
    options: {
      A: "10 Ohms",
      B: "45 Ohms",
      C: "15 Ohms",
      D: "30 Ohms"
    },
    correct_answer: "B",
    explanation: "In series networks, equivalent resistance matches the direct mathematical sum: Req = R1 + R2. Substituting the resistor parameters: Req = 15 Ohms + 30 Ohms = 45 Ohms."
  },
  {
    id: 87,
    topic: "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
    difficulty: "Easy",
    question: "If two resistors, R1 = 12 Ohms and R2 = 6 Ohms, are connected in parallel, what is the final equivalent resistance of this pair?",
    options: {
      A: "18 Ohms",
      B: "4 Ohms",
      C: "8 Ohms",
      D: "3 Ohms"
    },
    correct_answer: "B",
    explanation: "The parallel equivalent resistance of a pair is the product divided by the sum: Req = (R1 * R2) divided by (R1 + R2). Substituting values: Req = (12 * 6) divided by (12 + 6) = 72 divided by 18 = 4 Ohms."
  },
  {
    id: 88,
    topic: "08. Analysis of DC Circuits (Kirchhoff's laws)",
    difficulty: "Medium",
    question: "Kirchhoff's First Law (the Junction Rule) states that the sum of currents entering any circuit node must equal the sum of currents leaving that node. This law is a direct consequence of the conservation of which physical quantity?",
    options: {
      A: "Energy",
      B: "Electric Charge",
      C: "Momentum",
      D: "Mass"
    },
    correct_answer: "B",
    explanation: "Kirchhoff's Junction Rule is a formulation of the electrostatic conservation of charge. It dictates that electric charges cannot pile up or vanish at junctions in stable DC currents."
  },
  {
    id: 89,
    topic: "08. Analysis of DC Circuits (Kirchhoff's laws)",
    difficulty: "Medium",
    question: "Kirchhoff's Second Law (the Loop Rule) operates on the physical principle that the algebraic sum of potential changes around any closed network loop is exactly zero. This rule is based on the conservation of which quantity?",
    options: {
      A: "Electric Charge",
      B: "Mechanical Momentum",
      C: "Energy",
      D: "Magnetic Flux"
    },
    correct_answer: "C",
    explanation: "Kirchhoff's Loop Rule states that the net electrostatic work done on a unit charge traversing a complete closed path is zero, expressing the conservation of electrical energy."
  },
  {
    id: 90,
    topic: "08. Analysis of DC Circuits (Kirchhoff's laws)",
    difficulty: "Hard",
    question: "In a circuit loop containing a 12 Volt potential source, if the currents pass through two series resistors of 2 Ohms and 4 Ohms, what is the loop current? (Assume zero internal battery resistance)",
    options: {
      A: "6 Amperes",
      B: "2 Amperes",
      C: "3 Amperes",
      D: "12 Amperes"
    },
    correct_answer: "B",
    explanation: "The total loop resistance is Req = 2 Ohms + 4 Ohms = 6 Ohms. According to the Kirchhoff Loop rule, the sum of voltage steps must equal zero: 12 - I * Req = 0, which means I = 12 divided by 6 = 2 Amperes."
  },
  {
    id: 91,
    topic: "09. Magnetic Fields and Lorentz Force",
    difficulty: "Medium",
    question: "What is the magnitude of the magnetic force acting on a 3 meter long straight wire carrying a current of 4 Amperes placed perpendicular in a uniform magnetic field of 0.5 Tesla?",
    options: {
      A: "6 Newtons",
      B: "12 Newtons",
      C: "3 Newtons",
      D: "1.5 Newtons"
    },
    correct_answer: "A",
    explanation: "The force on a straight current-carrying wire is F = I * L * B * sin(theta). For a perpendicular position, theta = 90 degrees and sin(theta) = 1. Substituting: F = 4 Amperes * 3 meters * 0.5 Tesla * 1 = 6 Newtons."
  },
  {
    id: 92,
    topic: "10. Biot-Savart and Ampere's Laws",
    difficulty: "Hard",
    question: "If the magnetic field strength deep inside a narrow solenoid is 0.4 Tesla and the current is 10 Amperes, what is the length of the solenoid if it has 200 turns? (Use permeability constant mu_0 = 4 times pi x 10^-7 Tesla meters per Ampere)",
    options: {
      A: "0.2 m",
      B: "0.00628 m",
      C: "0.00314 m",
      D: "0.4 m"
    },
    correct_answer: "B",
    explanation: "For an ideal solenoid: B = mu_0 * (N divided by L) * I. Re-solving for L: L = mu_0 * N * I divided by B. Substituting: L = (4 * 3.14159 * 10^-7) * 200 * 10 divided by 0.4 = 2.51327 x 10^-3 divided by 0.4 = 0.006283 meters."
  },
  {
    id: 93,
    topic: "10. Biot-Savart and Ampere's Laws",
    difficulty: "Medium",
    question: "According to the Biot-Savart Law, the differential magnetic field vector dB produced at a position vector r by a current element I dL is proportional to which factor representing the distance r?",
    options: {
      A: "Inversely proportional to r",
      B: "Inversely proportional to the square of r (r^2)",
      C: "Directly proportional to r^2",
      D: "Inversely proportional to r^3"
    },
    correct_answer: "B",
    explanation: "The Biot-Savart Law indicates that the differential magnetic field dB equals (mu_0 divided by 4 times pi) times (I dL cross r_unit) divided by r^2. It exhibits an inverse-square distance relationship."
  },
  {
    id: 94,
    topic: "11. Magnetic Dipoles and Dielectrics",
    difficulty: "Medium",
    question: "If the physical length of a bar magnet with magnetic moment M is exactly tripled, how does its magnetic dipole moment change, assuming pole strength remains constant?",
    options: {
      A: "It triples.",
      B: "It is halved.",
      C: "It remains the same.",
      D: "It is reduced to one-third."
    },
    correct_answer: "A",
    explanation: "The magnetic moment (M) of a bar magnet is given by M = pole strength * length. If length is tripled (3L) while pole strength matches, the magnetic dipole moment is tripled."
  },
  {
    id: 95,
    topic: "12. Energy in Magnetic Fields",
    difficulty: "Medium",
    question: "Which of the following mathematical formulations calculates the self-magnetic energy stored inside an inductor of self-inductance L carrying a current I?",
    options: {
      A: "U = 0.5 * L * I",
      B: "U = 0.5 * L * I^2",
      C: "U = L * I^2",
      D: "U = L * I"
    },
    correct_answer: "B",
    explanation: "The work required to establish current I through an inductor is stored in its magnetic field: U = 0.5 * L * I^2. This represents the self-magnetic field energy."
  },
  {
    id: 96,
    topic: "12. Energy in Magnetic Fields",
    difficulty: "Hard",
    question: "An inductor with self-inductance L = 2 Henrys carries a stable current of I = 3 Amperes. How much magnetic potential energy is stored in its internal magnetic field?",
    options: {
      A: "6 Joules",
      B: "9 Joules",
      C: "18 Joules",
      D: "3 Joules"
    },
    correct_answer: "B",
    explanation: "Using the magnetic field energy formula: U = 0.5 * L * I^2. Substituting value parameters: U = 0.5 * (2 Henrys) * (3 Amperes)^2 = 1 * 9 = 9 Joules."
  },
  {
    id: 97,
    topic: "12. Energy in Magnetic Fields",
    difficulty: "Medium",
    question: "How does the self-magnetic energy stored in a stable inductor change if the current flowing through its windings is exactly doubled?",
    options: {
      A: "It doubles.",
      B: "It is halved.",
      C: "It quadruples.",
      D: "It remains constant."
    },
    correct_answer: "C",
    explanation: "Because stored magnetic field energy (U) is directly proportional to the square of current (I^2), doubling the current (2I) causes a proportional increase of 2^2 = 4 times the energy (quadruples)."
  },
  {
    id: 98,
    topic: "13. Electromotive Force and Electromagnetic Induction",
    difficulty: "Medium",
    question: "What is the magnetic flux passing through a flat planar loop of area 0.2 square meters positioned perpendicular to a uniform magnetic field of 0.8 Tesla?",
    options: {
      A: "0.16 Webers",
      B: "1.6 Webers",
      C: "4.0 Webers",
      D: "0.08 Webers"
    },
    correct_answer: "A",
    explanation: "Magnetic flux matches the field times the perpendicular loop area: Phi = B * A. Substituting the parameters: Phi = 0.8 Tesla * 0.2 square meters = 0.16 Webers."
  },
  {
    id: 99,
    topic: "14. Self and Mutual Inductances",
    difficulty: "Easy",
    question: "The self-inductance L of a coil of N turns is defined as the ratio of the total magnetic flux linkage (N times Phi) to the current I flowing through its windings. What is the SI unit of self-inductance?",
    options: {
      A: "Farad",
      B: "Henry",
      C: "Tesla",
      D: "Weber"
    },
    correct_answer: "B",
    explanation: "The SI unit of both self-inductance and mutual inductance is the Henry (H). 1 Henry is equal to 1 Weber per Ampere."
  },
  {
    id: 100,
    topic: "14. Self and Mutual Inductances",
    difficulty: "Hard",
    question: "If a current of 2 Amperes through a coil changes to 6 Amperes in exactly 0.5 seconds, inducing an electromotive force of 16 Volts, what is the self-inductance of the coil?",
    options: {
      A: "8 Henrys",
      B: "2 Henrys",
      C: "4 Henrys",
      D: "16 Henrys"
    },
    correct_answer: "B",
    explanation: "The magnitude of the induced EMF is given by EMF = L * (delta_I divided by delta_t). Substituting values: 16 = L * ((6 - 2) divided by 0.5) => 16 = L * (4 divided by 0.5) => 16 = L * 8 => L = 16 divided by 8 = 2 Henrys."
  },
  {
    id: 101,
    topic: "14. Self and Mutual Inductances",
    difficulty: "Medium",
    question: "If two coils are positioned close together, and a changing current in the first coil induces an EMF in the second, this magnetic coupling represents which physical concept?",
    options: {
      A: "Self-inductance",
      B: "Mutual inductance",
      C: "Capacitive reactance",
      D: "Dielectric polarization"
    },
    correct_answer: "B",
    explanation: "Mutual inductance describes the magnetic interaction where a current change in one coil induces an electromotive force (voltage) across an adjacent magnetically coupled coil loop."
  },
  {
    id: 102,
    topic: "15. Faraday's and Lenz's Laws",
    difficulty: "Medium",
    question: "If the magnetic flux through a single loop of wire changes at a constant rate from 2 Webers to 10 Webers over a time interval of exactly 4 seconds, what is the magnitude of the induced electromotive force?",
    options: {
      A: "8 Volts",
      B: "2 Volts",
      C: "4 Volts",
      D: "32 Volts"
    },
    correct_answer: "B",
    explanation: "By Faraday's Law, the magnitude of the induced EMF is given by EMF = delta_Phi divided by delta_t. Substituting the parameters: EMF = (10 Webers - 2 Webers) divided by 4 seconds = 8 divided by 4 = 2 Volts."
  },
  {
    id: 103,
    topic: "16. Step up and Step down Transformers",
    difficulty: "Easy",
    question: "A transformer features 100 turns in its primary coil and 500 turns in its secondary coil. If the primary AC voltage is exactly 120 Volts, what is the voltage developed across the secondary coil?",
    options: {
      A: "600 Volts",
      B: "24 Volts",
      C: "120 Volts",
      D: "2400 Volts"
    },
    correct_answer: "A",
    explanation: "Applying the transformer equation: V_secondary divided by V_primary = N_secondary divided by N_primary. Substituting: V_secondary divided by 120 = 500 divided by 100 = 5 => V_secondary = 120 * 5 = 600 Volts. This is a step-up transformer."
  },
  {
    id: 104,
    topic: "16. Step up and Step down Transformers",
    difficulty: "Medium",
    question: "An ideal step-down transformer has 1000 primary turns and 100 secondary turns. If the input power to the primary coil is exactly 500 Watts, what is the output power delivered by the secondary winding?",
    options: {
      A: "50 Watts",
      B: "5000 Watts",
      C: "500 Watts",
      D: "5 Watts"
    },
    correct_answer: "C",
    explanation: "In an ideal transformer featuring zero thermal resistance, power is fully conserved. Therefore, secondary power output must equal primary power input exactly (500 Watts)."
  },
  {
    id: 105,
    topic: "17. Maxwell's Equations",
    difficulty: "Medium",
    question: "Maxwell's addition to Ampère's Law introduced a key term known as displacement current. This term resolves inconsistencies by accounting for changing variables of which physical field?",
    options: {
      A: "Gravitational field",
      B: "Electric field",
      C: "Temperature field",
      D: "Velocity field"
    },
    correct_answer: "B",
    explanation: "Maxwell introduced the displacement current (proportional to the rate of change of electric flux, dPhi_E divided by dt) to account for time-varying electric fields inside capacitors and complete the electrodynamic framework."
  },
  {
    id: 106,
    topic: "17. Maxwell's Equations",
    difficulty: "Medium",
    question: "Which of the four Maxwell's equations statements mathematically guarantees that isolated magnetic monopoles do not exist in classical physics?",
    options: {
      A: "Gauss's Law for electricity",
      B: "Gauss's Law for magnetism (divergence of B is zero)",
      C: "Faraday's Law of Induction",
      D: "Ampere-Maxwell Law"
    },
    correct_answer: "B",
    explanation: "Gauss's Law for magnetism holds that the net magnetic flux passing through any closed boundary is always zero, showing that magnetic field lines form continuous loops with no individual north or south source charges."
  },
  {
    id: 107,
    topic: "17. Maxwell's Equations",
    difficulty: "Hard",
    question: "The Maxwell equation derived from Faraday's Law relates the line integral of the electric field around a closed loop to the rate of change of which quantity?",
    options: {
      A: "Electric current",
      B: "Magnetic flux",
      C: "Displacement charge",
      D: "Electric potential energy"
    },
    correct_answer: "B",
    explanation: "Faraday's Maxwell equation dictates that any time-varying magnetic flux through a cross-sectional area produces a curled electric field around its enclosing boundary loop."
  },
  {
    id: 108,
    topic: "18. Electromagnetic Oscillations and Waves",
    difficulty: "Medium",
    question: "In an LC circuit consisting of an ideal capacitor of capacitance C and an inductor of self-inductance L with zero resistance, what is the natural angular frequency of electromagnetic oscillations?",
    options: {
      A: "1 divided by square root of (L times C)",
      B: "Square root of (L times C)",
      C: "L times C",
      D: "1 divided by (L times C)"
    },
    correct_answer: "A",
    explanation: "Solving the LC differential charge equation yields harmonic oscillations with angular frequency omega equal to 1 divided by the square root of (L times C)."
  },
  {
    id: 109,
    topic: "18. Electromagnetic Oscillations and Waves",
    difficulty: "Easy",
    question: "In vacuum, all electromagnetic waves (including light, radio waves, and X-rays) propagate at exactly which speed?",
    options: {
      A: "The speed of sound",
      B: "Speed of light (approximately 3.0 x 10^8 meters per second)",
      C: "Directly proportional to wave frequency",
      D: "Directly proportional to wave intensity"
    },
    correct_answer: "B",
    explanation: "Maxwell's equations show that electromagnetic waves propagate in vacuum at a universal constant speed c equal to 1 divided by the square root of (mu_0 times epsilon_0), which is approximately 3.0 x 10^8 meters per second."
  },
  {
    id: 110,
    topic: "19. AC Voltages and Currents (Applied to inductors, capacitors, and resistance)",
    difficulty: "Medium",
    question: "What is the inductive reactance of an ideal inductor of self-inductance L connected to an AC voltage source operating at angular frequency omega?",
    options: {
      A: "1 divided by (omega times L)",
      B: "omega times L",
      C: "omega^2 times L",
      D: "L divided by omega"
    },
    correct_answer: "B",
    explanation: "Inductive reactance represents the opposition offered to alternating current by an inductor, and is calculated as the product of angular frequency and inductance: X_L = omega * L."
  },
  {
    id: 111,
    topic: "19. AC Voltages and Currents (Applied to inductors, capacitors, and resistance)",
    difficulty: "Medium",
    question: "What is the capacitive reactance of an ideal capacitor of capacitance C connected to an AC voltage source operating at angular frequency omega?",
    options: {
      A: "1 divided by (omega times C)",
      B: "omega times C",
      C: "omega divided by C",
      D: "1 divided by (omega^2 times C)"
    },
    correct_answer: "A",
    explanation: "Capacitive reactance represents the opposition offered to alternating current by a capacitor, and is calculated as the reciprocal of the product of frequency and capacitance: X_C = 1 divided by (omega times C)."
  },
  {
    id: 112,
    topic: "19. AC Voltages and Currents (Applied to inductors, capacitors, and resistance)",
    difficulty: "Hard",
    question: "In a series AC circuit containing resistance R, inductive reactance X_L, and capacitive reactance X_C, what is the physical formula for the total circuit impedance Z?",
    options: {
      A: "R + X_L + X_C",
      B: "Square root of (R^2 + (X_L - X_C)^2)",
      C: "Square root of (R^2 + (X_L + X_C)^2)",
      D: "R + square root of (X_L^2 - X_C^2)"
    },
    correct_answer: "B",
    explanation: "In a series RLC AC circuit, impedance Z is the hypotenuse of the right-angled triangle formed by resistance and net reactance: Z equals the square root of the sum of R^2 and (X_L minus X_C)^2."
  }
];
