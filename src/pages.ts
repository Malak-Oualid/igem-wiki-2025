import App from "./containers/App/App";
import {
  Attributions,
  Contribution,
  Description,
  Design,
  Engineering,
  Experiments,
  Home,
  HumanPractices,
  Results,
  SafetyAndSecurity,
  Members,
  Education,
  Inclusivity,
  LGBTQIA,
  Internal,
  Artsci,
  Model,
  Plant,
  NaturalRubberManufacturing,
  ColorectalCancerTherapeutic,
  WastewaterTreatment,
} from "./contents";
import { Applications } from "./contents/applications";

interface Base {
  name: string | undefined;
}

class Folder implements Base {
  name: string | undefined;
  folder: Page[] | undefined;
}

class Page implements Base {
  name: string | undefined;
  title: string | undefined;
  path: string | undefined;
  component: React.FC | undefined;
  lead: string | undefined;
}

const Pages: (Page | Folder)[] = [
  {
    name: undefined,
    title: "Home",
    path: "/",
    component: Home,
    lead: "Your iGEM Journey Begins Here! We wish you a successful and rewarding season!",
  },

  {
    name: "Project",
    folder: [
      {
        name: "Description",
        title: "Project Description",
        path: "/description",
        component: Description,
        lead: "Describe how and why you chose your iGEM project.",
      },
      {
        name: "Applications",
        title: "Applications",
        path: "/applications",
        component: Applications,
        lead: "Explore the practical applications of our project.",
      },
      {
        name: "Contribution",
        title: "Contribution",
        path: "/contribution",
        component: Contribution,
        lead: "Make a useful contribution for future iGEM teams and document it on this page.",
      },
      {
        name: "Judging",
        title: "Judging",
        path: "/judging",
        component: Engineering, // Using Engineering component temporarily
        lead: "Information for judges about our project.",
      },
    ],
  },
  {
    name: "Wet Lab",
    folder: [
      {
        name: "Design",
        title: "Design",
        path: "/design",
        component: Design, // Using Engineering component temporarily
        lead: "Our design approach and methodology.",
      },
      {
        name: "Proof of Concepts",
        title: "Proof of Concepts",
        path: "/proof-of-concepts",
        component: Results, // Using Results component temporarily
        lead: "Demonstration of our proof of concepts.",
      },
      {
        name: "Engineering",
        title: "Engineering",
        path: "/engineering",
        component: Engineering,
        lead: "Demonstrate engineering success in a technical aspect of your project by going through at least one iteration of the engineering design cycle.",
      },
      {
        name: "Experiments",
        title: "Experiments",
        path: "/experiments",
        component: Experiments,
        lead: "Describe the research, experiments, and protocols you used in your project. It is designed to provide sufficient information for other teams to replicate our work.",
      },
      {
        name: "Parts",
        title: "Parts",
        path: "/parts",
        component: Plant, // Using Plant component temporarily
        lead: "BioBrick parts used and contributed to the Registry.",
      },
      {
        name: "Results",
        title: "Results",
        path: "/results",
        component: Results,
        lead: "Present the results of your project, along with a detailed analysis and discussion of their significance. Also outline future plans and reflections on the impact of your project.",
      },
      {
        name: "Safety",
        title: "Safety and Security",
        path: "/safety-and-security",
        component: SafetyAndSecurity,
        lead: "Detail the safety and security considerations of your project, addressing potential risks and outlining the measures taken to mitigate them.",
      },
    ],
  },
  {
    name: "Dry Lab",
    folder: [
      {
        name: "Model",
        title: "Model",
        path: "/model",
        component: Model,
        lead: "Explain your model's assumptions, data, parameters, and results in a way that anyone could understand.",
      },
    ],
  },
  {
    name: "Human Practices",
    folder: [
      {
        name: "Integrated HP",
        title: "Human Practices",
        path: "/human-practices",
        component: HumanPractices,
        lead: "Demonstrate how you have integrated the considerations, insights and feedback you have received throughout your project into the design, execution and/or orientation of your project.",
      },
      {
        name: "Inclusivity",
        title: "Inclusivity",
        path: "/inclusivity",
        component: Inclusivity,
        lead: "Present how your team has made your project more inclusive and accessible.",
      },
      {
        name: "Education",
        title: "Education",
        path: "/education",
        component: Education,
        lead: "Demonstrate how your team has developed education materials and activities that have educated the broader community about synthetic biology.",
      },
    ],
  },
  {
    name: "Team",
    folder: [
      {
        name: "Members",
        title: "Meet Our Team",
        path: "/team",
        component: Members,
        lead: "This page is dedicated to introducing the individuals who made our iGEM project possible. Here, you'll find information about our team members, instructors, and advisors.",
      },
      {
        name: "Attributions",
        title: "Attributions",
        path: "/attributions",
        component: Attributions,
        lead: "Accurate attribution is essential in the iGEM Competition. It ensures that the judges can properly assess your team's contributions and recognize the support provided by external collaborators. This page is dedicated to fulfilling the Attributions requirement for judging.",
      },
      {
        name: "Collaborations",
        title: "Collaborations",
        path: "/collaborations",
        component: HumanPractices, // Using HumanPractices component temporarily
        lead: "Document the various collaborations and partnerships established throughout the project development process.",
      },
    ],
  },
  // Hidden individual pages (accessible via URL but not in navbar)
  {
    name: undefined, // No name means it won't appear in navbar
    title: "Natural Rubber Manufacturing",
    path: "/natural-rubber-manufacturing",
    component: NaturalRubberManufacturing,
    lead: "Explore our innovative approach to natural rubber manufacturing and its applications.",
  },
  {
    name: undefined, // No name means it won't appear in navbar
    title: "Colorectal Cancer Therapeutic",
    path: "/colorectal-cancer-therapeutic",
    component: ColorectalCancerTherapeutic,
    lead: "Learn about our therapeutic approach to treating colorectal cancer.",
  },
  {
    name: undefined, // No name means it won't appear in navbar
    title: "Wastewater Treatment",
    path: "/wastewater-treatment",
    component: WastewaterTreatment,
    lead: "Discover our sustainable solutions for wastewater treatment.",
  },

  {
    name: undefined, // No name means it won't appear in navbar
    title: "2SLGBTQIA+",
    path: "/lgbtqia",
    component: LGBTQIA,
    lead: "Present the results of your project, along with a detailed analysis and discussion of their significance. Also outline future plans and reflections on the impact of your project.",
  },

  {
    name: undefined, // No name means it won't appear in navbar
    title: "Art & Science",
    path: "/artsci",
    component: Artsci,
    lead: "Present the results of your project, along with a detailed analysis and discussion of their significance. Also outline future plans and reflections on the impact of your project.",
  },

  {
    name: undefined, // No name means it won't appear in navbar
    title: "iGEM Internal",
    path: "/internal",
    component: Internal,
    lead: "Present the results of your project, along with a detailed analysis and discussion of their significance. Also outline future plans and reflections on the impact of your project.",
  },
];

export default Pages;
