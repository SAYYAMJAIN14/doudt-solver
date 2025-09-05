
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
  }
];

export const standards = Array.from(new Set(textbooks.map(tb => tb.standard))).sort();
export const subjects = Array.from(new Set(textbooks.map(tb => tb.subject))).sort();
