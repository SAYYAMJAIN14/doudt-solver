
export type Textbook = {
  standard: string;
  subject: string;
  chapters: string[];
};

export const textbooks: Textbook[] = [
  {
    standard: "10",
    subject: "Math",
    chapters: [
      "Linear Equations in Two Variables",
      "Quadratic Equations",
      "Arithmetic Progression",
      "Probability",
      "Statistics",
      "Financial Planning",
    ],
  },
  {
    standard: "10",
    subject: "Science",
    chapters: [
      "Gravitation",
      "Periodic Classification of Elements",
      "Chemical Reactions and Equations",
      "Effects of electric current",
      "Heat",
      "Refraction of light",
      "Lenses",
      "Metallurgy",
      "Carbon compounds",
      "Space Missions",
    ],
  },
  {
    standard: "10",
    subject: "History",
    chapters: [
        "Historiography: Development in the West",
        "Historiography: Indian Tradition",
        "Applied History",
        "History of Indian Arts",
        "Mass Media and History",
        "Entertainment and History",
        "Sports and History",
        "Tourism and History",
        "Heritage Management",
    ]
  },
  {
    standard: "10",
    subject: "Marathi",
    chapters: [
        "जय जय हे भारत देशा",
        "बोलतो मराठी…",
        "आजी : कुटुंबाचं आगळ",
        "उत्तमलक्षण",
        "वसंतहृदय चैत्र",
        "बालसाहित्यिका : गिरिजा कीर",
        "काळे केस",
        "मनक्या पेरेन लागा",
        "उपेक्षा",
        "रंग मजेचे रंग उदयाचे",
    ]
  },
  {
    standard: "10",
    subject: "Geography",
    chapters: [
      "Field Visit",
      "Location and Extent",
      "Physiography and Drainage",
      "Climate",
      "Natural Vegetation and Wildlife",
      "Population",
      "Human Settlements",
      "Economy and Occupations",
      "Tourism, Transport and Communication",
    ]
  },
  {
    standard: "10",
    subject: "English",
    chapters: [
        "Where the Mind is Without Fear",
        "The Thief's Story",
        "On Wings of Courage",
        "All the World's a Stage",
        "Joan of Arc",
        "The Alchemy of Nature",
    ]
  },
   {
    standard: "9",
    subject: "Math",
    chapters: [
      "Sets",
      "Real Numbers",
      "Polynomials",
      "Ratio and Proportion",
      "Linear Equations in Two Variables",
      "Financial Planning",
      "Statistics"
    ],
  },
  {
    standard: "9",
    subject: "Science",
    chapters: [
        "Laws of Motion",
        "Work and Energy",
        "Current Electricity",
        "Measurement of Matter",
        "Acids, Bases, and Salts",
        "Classification of Plants",
        "Energy Flow in an Ecosystem",
        "Useful and Harmful Microbes",
        "Environmental Management",
        "Information Communication Technology"
    ]
  },
  {
    standard: "9",
    subject: "History",
    chapters: [
      "Sources of History",
      "India: Events after 1960",
      "India’s Internal Challenges",
      "Economic Development",
      "Education",
      "Empowerment of Women and Weaker Sections",
      "Science and Technology",
      "Industry and Trade",
      "Changing Life 1",
      "Changing Life 2",
    ],
  },
    {
    standard: "9",
    subject: "Geography",
    chapters: [
      "Distributional Maps",
      "Endogenetic Movements",
      "Exogenetic Movements Part 1",
      "Exogenetic Movements Part 2",
      "Precipitation",
      "Properties of Sea Water",
      "International Date Line",
      "Introduction to Economics",
      "Trade",
      "Urbanisation",
    ],
  },
  {
    standard: "9",
    subject: "English",
    chapters: [
      "Life",
      "A Synopsis of the Swiss Family Robinson",
      "Have you ever seen...?",
      "Please Listen!",
      "A kabaddi Match",
      "The Seven Ages of Man",
    ],
  }
];

export const standards = Array.from(new Set(textbooks.map(tb => tb.standard))).sort();
export const subjects = Array.from(new Set(textbooks.map(tb => tb.subject))).sort();
