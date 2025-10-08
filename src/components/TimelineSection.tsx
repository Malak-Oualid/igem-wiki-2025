import React, { useState } from "react";

const FILTER_TAGS = [
  { label: "All", color: "#FFFFFF", borderColor: "#121212" },
  { label: "Academia", color: "#EF64D1", borderColor: "#7A015A"},
  { label: "Industry", color: "#64A9EF", borderColor: "#005B7A" },
  { label: "Healthcare Professional", color: "#BEECED", borderColor: "#25787B" },
  { label: "Conference", color: "#73CD52", borderColor: "#257B28" },
  { label: "Public", color: "#E4D355", borderColor: "#A68500" },
  { label: "Government", color: "#EFA064", borderColor: "#BF6821" },
  { label: "Presentation", color: "#EF6464", borderColor: "#7A0002" },
  { label: "Milestone", color: "#A67A4B", borderColor: "#482E15" },
];

const TIMELINE_ITEMS = [
  {
    id: 1,
    name: "Team Onboarding",
    description: "November, General System",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Team members selected through a rigorous application and interview process, representing a diverse set of faculties and all four years of study</li>
            <li>Crash course workshops on iGEM and synthetic biology principles hosted by returning team members </li>
            </ul>
            </p>
      </>
    ),
  },
  {
    id: 2,
    name: "The Ideation Process Begins!",
    description: "December, General System",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Project ideas developed and researched in small group settings</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 3,
    name: "Origins of the Cohera Idea",
    description: "January, General System",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>General interest emerged to expand the current synbio toolkit by adding strong but reversible adhesion between diverse microorganisms </li>
            <li>Original idea to use noncanonical amino acids as an adhesion mechanism</li>
            <li>Project ideas developed and researched in small group settings</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 4,
    name: "Dr. Jean-François Trempe",
    description: "February, Academia",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/trempe.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Associate professor at McGill (Department of Pharmacology) </li>
            <li>Benefits of engineering multiorganismal structures</li>
            <li>Feasibility of using non-canonical amino acids (ncAAs) for cellular adhesion</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 5,
    name: "Presentations for Team Alumni",
    description: "February, General System",
    category: "Presentations",
    color: "#EF6464",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Other experienced undergraduates gathered to listen and provide feedback on our ideas </li>
            <li> 
              <ul>
              Suggested next steps forward for noncanonical amino acid-mediated adhesion:
                <li>Establish a stronger synbio connection</li>
                <li>Find a real-world application for this idea</li>
              </ul></li>  
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 6,
    name: "Dr. Corinne Maurice",
    description: "January, Therapeutics",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/corinne-maurice-0614.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Assistant professor at McGill (Department of Microbiology and Immunology) </li>
            <li>Feasibility of click chemistry to covalently adhere microbes</li>
            <li>First discussion about applying cell adhesion to a therapeutic application</li>
            <li>Read more on our GI Therapeutics page <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 7,
    name: "Andrew Blackadar",
    description: "February, Therapeutics",
    category: "Healthcare Professional",
    color: "#57A5BD",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/andrew-blackadar-correct.webp",
    modalContent: (
      <>
        <p>
        <ul>
          <li>Rural family medicine doctor</li>
          <li>Related patient and physician perspectives</li>
          <li>Ruling out a bladder or uterine cancer application of Cohera</li>
          <li>Read more on our GI therapeutics page  <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
        </ul>
</p>
      </>
    ),
  },
  {
    id: 8,
    name: "Team Advisory Meetings",
    description: "February, General System",
    category: "Presentation",
    color: "#EF6464",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Meeting with one of our principal investigators and graduate student team advisors</li>
            <li>Solidified cell-cell adhesion as topic for 2025 McGill iGEM project</li>
            <li>Discussed the process of obtaining proof-of-concept in the wet lab</li>
            <li>Suggested exploring electron microscopy for downstream validation</li>
            <li>Find a ‘why behind our science’</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 9,
    name: "Dr. Cassandra Joiner",
    description: "March, General System",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/joiner.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Associate Professor at St. Olaf College (Department of Chemistry)</li>
            <li>Concerns about the feasibility and cost of using noncanonical amino acids for our project</li>
            <li>Explore alternative conjugation systems </li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 10,
    name: "Biomanufacturing Application",
    description: "March, Biomanufacturing",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Idea to improve split pathway biosynthesis through engineered cellular proximity</li> 
            <li>Read more on our biomanufacturing page <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 11,
    name: "Dr. Codruta Ignea",
    description: "March, Biomanufacturing",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/codruta-photo.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Assistant Professor at McGill University (Department of Bioengineering)</li>
            <li>Supported the idea of applying Cohera to improve split pathway biosynthesis yields</li>
            <li>Find a specific compound we could produce with this method</li>
            <li>Read more on our biomanufacturing page <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 12,
    name: "Dr. Hector Garcia Martin",
    description: "March, Biomanufacturing",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/garciamartin.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Staff scientist at Lawrence Berkeley National Labs</li>
            <li>Feasibility and high cost of scaling co-culture systems in industry</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 13,
    name: "Dr. Cassandra Joiner - Revisited",
    description: "April, General System",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/joiner.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Using the SpyCatcher/SpyTag system for adhesion discussed as a more feasible option</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 14,
    name: "Dr. Xiaofan Jin",
    description: "April, General System",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/jin-xiaofan.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Assistant Professor at the University of Calgary (Department of Biomedical Engineering)</li>
            <li>Surface display of adhesion and protease proteins </li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 15,
    name: "Dr. Mark Howarth",
    description: "April, General System",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/howarth-min.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Shield Professor at Cambridge University (Department of Pharmacology)</li>
            <li>Correspondence author for the original Spytag/SpyCatcher publication</li>
            <li>Validation in the wet lab</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 16,
    name: "Dr. Yue Li",
    description: "May, Dry Lab",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/yueli.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Assistant Professor at McGill University (School of Computer Science)</li>
            <li>Leveraging machine learning to optimize our cellular adhesion system</li>
            <li>Read more on our model page <a href="https://2025.igem.wiki/mcgill/model" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 17,
    name: "Dr. Codruta Ignea - Revisited",
    description: "May, Biomanufacturing",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/codruta-photo.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Suitability of natural rubber compound as a case study for applying the Cohera system to the biosynthesis of complex polymers </li>
            <li>Troubleshot the issue with the diffusion of a charged intermediate metabolite within a split-pathway system</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 18,
    name: "Megan Munipalle",
    description: "May, Dry Lab",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/meghanamunipalle-9222-1-871x1000.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>PhD student at McGill (Biomedical Engineering Program)</li>
            <li>Suggested DRAC servers</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/model" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 19,
    name: "Safety in the Wet Lab",
    description: "May, Wet Lab",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Underwent training to uphold safe practices in the wet lab</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/design" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 20,
    name: "Lee Marie Raytek",
    description: "May, Wet Lab",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/lee-marie.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>PhD student at McGill University (Department of Metabolomics & Strain Engineering)</li>
            <li>First of many weekly meetings to plan and troubleshoot protocols in the wet lab</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/design" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 21,
    name: "2025 Electron Microscopy Classes",
    description: "June, Wet Lab",
    category: "Conference",
    color: "#73CD52",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/em-conference.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Learned more about different types of electron microscopy (EM)</li>
            <li>Viewed EM facilities available at McGill </li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/design" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 22,
    name: "Molecular Machine Learning Event",
    description: "June, Dry Lab",
    category: "Conference",
    color: "#73CD52",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Learned how machine learning can be harnessed for a better understanding of biological molecules</li>
            <li>Learned that many molecular dynamics data sets are not trained on covalent bonds</li>
            <li>Read more here<a href="https://2025.igem.wiki/mcgill/model" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 23,
    name: "Shiyu John (Infinity Rubber)",
    description: "June, Biomanufacturing",
    category: "Industry",
    color: "#64A9EF",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/shyju-john.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Quality and R&D manager at Infinity Rubber</li>
            <li>Advantages of and sectors relying on natural rubber production</li>
            <li>Sustainability of the rubber industry</li>
            <li>Scale-up of our tool in the rubber sector</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 24,
    name: "Therapeutics Application",
    description: "June, Therapeutics",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Found a key source calling for improved retention of yeast-based live microbial therapies for treating gastrointestinal cancers</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 25,
    name: "Dr. Shuaiqi Guo",
    description: "June, Therapeutics",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/shuaiqi-guo.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Assistant Professor at McGill University (Department of Anatomy and Cell Biology)</li>
            <li>Novelty of our approach within live microbial therapeutics</li>
            <li>Wet lab validation of a Cohera live microbial therapeutic </li>
            <li>Biosafety concern</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 26,
    name: "Dr. Christian Zalai",
    description: "June, Therapeutics",
    category: "Healthcare Professional",
    color: "#57A5BD",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/zalai.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Colorectal specialist and surgeon </li>
            <li>Current treatment options for colorectal cancers</li>
            <li>Patient experience with gastrointestinal disorders</li>
            <li>Validity of the system in a clinical context</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 27,
    name: "Midsummer Meeting with Advisors",
    description: "June, General System",
    category: "Milstone",
    color: "#8e24aa",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/midsummer-meeting.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Meeting with one of our principal investigators and graduate student team advisors</li>
            <li>Suggestion to push further and expand the scope of Cohera to a third application</li>
            <li>Prioritize thorough system characterization over application-specific validation in the wet labs</li>
            <li>Develop a stronger connection between our work in the dry lab and the general project</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 28,
    name: "Dr. Miranda Wallace",
    description: "June, Therapeutics",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/wallace.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Researcher and Instructor at Washington University School of Medicine (Department of Pathology and Immunology)</li>
            <li>Saw promise in the reversibility system ‘kill-switch’</li>
            <li>Long-term plasmid stability and secretion efficiency</li>
            <li>Future validation in the wet lab</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 29,
    name: "Dr. Daniel Roderer",
    description: "July, Therapeutics",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/roderer.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Researcher at the Leibniz Research Institute for Molecular Pharmacology</li>
            <li>Potential system limitations, informing areas of improvement in our design</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 30,
    name: "Dr. Yanran Li",
    description: "July, Biomanufacturing",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/yanran-li.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Associate Professor at the University of California San Diego Jacobs School of Engineering (Department of Chemical and Nano Engineering)</li>
            <li>Enthusiastic about an application of Cohera for improved compound diffusion in a co-culture biosynthesis system</li>
            <li>Insights into the scalability of coculturing within biomanufacturing</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 31,
    name: "Stephan Frigon (RCM MTL)",
    description: "July, Biomanufacturing",
    category: "Industry",
    color: "#64A9EF",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/stephan-frigon.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Founder of RCM mtl, a local company working with recycled rubber materials </li>
            <li>Described roadblocks to entering the rubber industry</li>
            <li>Sustainability of producing natural rubber via biosynthesis</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 32,
    name: "Dr. Jennifer Bell",
    description: "July, Therapeutics",
    category: "Healthcare Professional",
    color: "#57A5BD",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/jennifer-bell.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Researcher and clinical bioethicist at the Princess Margaret Cancer Centre </li>
            <li>Limitations with alternative therapeutics</li>
            <li>Ethical concerns for access to novel treatments</li>
            <li>Risks of undergrads engaging vulnerable patients</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 33,
    name: "Public Health Agency of Canada ",
    description: "July, General System",
    category: "Government",
    color: "#EFA064",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/public-health-agency-of-canada.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Consultation with two employees of the Public Health Agency of Canada: Jennifer Mihowich and Dr. Christian Bellehumeur</li>
            <li>Discussed safety in the wet lab </li>
            <li>Directed to the resource used to conduct dual-use analysis for Cohera</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 34,
    name: "Patient Engagement",
    description: "July, Therapeutics",
    category: "Public",
    color: "#E4D355",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/patient-engagement-image-timeline.avif",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Created a framework for ethical engagement with vulnerable populations</li>
            <li>Conducted three patient interviews & one interview with a patient representative</li>
            <li>Centred patient voices and needs throughout the process </li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 35,
    name: "Wastewater Treatment Application",
    description: "July, Environment",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Idea to apply Cohera to improve microalgal-bacterial granular sludge wastewater treatment</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 36,
    name: "Guided Tour: ABPDU Department",
    description: "July, Biomanufacturing",
    category: "Industry",
    color: "#64A9EF",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/abpdu-berkley-national-laboratory.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Advanced Biofuels and Bioproducts Process Development Unit </li>
            <li>Scale up biomanufacturing processes to commercial viability</li>
            <li>Guided tour given by Dr. Carolina Barcelos</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 37,
    name: "Dr. Agnes Klein",
    description: "July, Therapeutics",
    category: "Government",
    color: "#EFA064",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/agnes-klein.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Senior Medical Advisor to the Biologics and Genetic Therapies Directorate in Health Canada</li>
            <li>Discussed the safe implementation of Cohera in the body</li>
            <li>Translation of a new therapeutic to clinical use</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 38,
    name: "Natalya Watson",
    description: "July, Dry Lab",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/natalya-watson.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>PhD student at Concordia University (Department of Physics) </li>
            <li>Ongoing point of contact for work in the dry lab with molecular dynamics</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/model" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 39,
    name: "2025 Best of ASCO Conference",
    description: "July, Therapeutics",
    category: "Conference",
    color: "#73CD52",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/best-of-asco.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Two-day conference run by the American Society of Clinical Oncology (ASCO)</li>
            <li>Learned more about current treatments for gastrointestinal cancers</li>
            <li>Reinforced the importance of prioritizing accessibility when developing new therapeutics</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 40,
    name: "All Constructs Cloned",
    description: "July, Wet Lab",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Received successful sequencing results for our final construct</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 41,
    name: "Dr. Rania Hamza",
    description: "August, Environment",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/rania-hamza.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Associate Professor at Toronto Metropolitan University</li>
            <li>Feasibility of applying Cohera to MGBS wastewater treatment</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 42,
    name: "First Successful Protein Purification",
    description: "August, Wet Lab",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/protein-purification.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Graduate student advisor, Dustin Myskiw, helped troubleshoot our protein purification protocol</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 43,
    name: "The Great Canadian Meetup",
    description: "August, General System",
    category: "Presentation",
    color: "#EF6464",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/gcm.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Presented the project and received feedback from peers and judges</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 44,
    name: "Bioethics Debate",
    description: "August, Biomanufacturing",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/bioethics-debate.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Evaluate the ethics of biomanufacturing application as a team</li>
            <li>Four consultations were held in advance of the event</li>
            <li>One consultation was held afterwards to close the loop</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-manufacturing" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 45,
    name: "Dr. Corinne Maurice",
    description: "August, Therapeutics",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/corinne-maurice-0614.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Extracting gut colonizing microbe directly from a patient sample</li>
            <li>Safety of Cohera in the body</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 46,
    name: "SURE Poster Program Presentations",
    description: "August, General System",
    category: "Presentation",
    color: "#EF6464",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Presented four posters at a McGill research event and received feedback </li>
            <li>Read more on our "Receiving Feeback" section below!"</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 47,
    name: "Dr. Pierre Juteau",
    description: "August, Environment",
    category: "Government",
    color: "#EFA064",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/pierre-juteau.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Advisor to the city of Montreal</li>
            <li>Feasibility of implementing Cohera in municipal water systems </li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 48,
    name: "Dr. Isabel Desgangé-Penix",
    description: "September, Environment",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/isabel-desgagne-penix.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Professor at the University of Quebec at Trois-Rivières (department of biochemistry)</li>
            <li>Surface display of the Cohera system</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 49,
    name: "Dr. Pierre Naider Fanfan",
    description: "September, Environment",
    category: "Industry",
    color: "#64A9EF",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/pierre-naider-fanfan.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Founder of the biological wastewater treatment company Probiosphere</li>
            <li>Barriers to becoming established in the sector</li>
            <li>Feedback on Cohera applied to wastewater treatment</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 50,
    name: "Dr. Miguel Uyaguari-Diaz",
    description: "September, Environment",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/miguel-uyaguari-diaz.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Assistant professor at the University of Manitoba (Department of Microbiology)</li>
            <li>Implementing the Cohera system for wastewater treatment in rural Canadian communities</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 51,
    name: "Proof of Concept for Reversibility",
    description: "September, Wet Lab",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Results obtained for proof of concept of the TEV-Protease mediated system reversibility</li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 52,
    name: "Gustavo Muro Marchini",
    description: "September, Environment",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/gustavo.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Founder of UBC Okanagan iGEM team/current iGEM judge</li>
            <li>Tips for working with algal strains in the wet lab</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 53,
    name: "Caroline Duncan",
    description: "September, Environment",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/caroline-duncan.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>PhD student at York University (civil engineering program)</li>
            <li>Social factors affecting access to water services in Canada</li>
            <li>Adoption of a tool like our own in rural communities</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 54,
    name: "Dr. Irah King",
    description: "September, Therapeutics",
    category: "Academia",
    color: "#EF64D1",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/hp/irah-king.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Professor at McGill University (Department of Microbiology and Immunology)</li>
            <li>Feedback on the therapeutic application of Cohera</li>
            <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 55,
    name: "HP Collab with iGEM Concordia",
    description: "September, Therapeutics",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Created a blueprint for a therapeutic that leverages both teams’ work</li>
             <li>Read more <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a></li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 56,
    name: "Interorganismal Proof of Concept",
    description: "September, Wet Lab",
    category: "Milestone",
    color: "#A67A4B",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Results obtained for proof of concept of the formation of a covalent bond between yeast and bacteria.</li>
            <li>Results analyzed to prove statistical significance.</li>
          </ul>
        </p>
      </>
    ),
  },
];

// TimelineEgg: Combines the SVG connector and the bubble into a single component
const TimelineEgg: React.FC<{
  color: string;
  name: string;
  description: string;
  image: string;
  modalContent: React.ReactNode;
  onOpenModal: (modalData: { name: string; description: string; color: string; image: string; modalContent: React.ReactNode }) => void;
}> = ({ color, name, description, image, modalContent, onOpenModal }) => {
  return (
    <div className="timeline-egg">
      {/* Bubble (oval) */}
      <div className="timeline-bubble" style={{ borderColor: color, background: color + "20", width:"45rem"}}>
        <img className="timeline-bubble-image" src={image} alt={name} style ={{width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover", flexShrink: 0, marginLeft: "2rem"}}/>
        <div className="timeline-bubble-content">
          <div className="timeline-bubble-name">
            <p>
              {name}
            </p>
          </div>
          <div className="timeline-bubble-description">
            {description}
          </div>
          <button
            className="timeline-bubble-more"
            style={{
              borderColor: color,
              color: color,
            }}
            onClick={() => onOpenModal({ name, description, color, image, modalContent })}
            onMouseOver={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = color;
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            onMouseOut={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#f5f5f5";
              (e.currentTarget as HTMLButtonElement).style.color = color;
            }}
          >
            More
          </button>
        </div>
      </div>
      {/* Connector below bubble, orange part always touches the orange timeline */}
      <svg
        width="31"
        height="90"
        viewBox="0 0 31 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: "75%", // Pull connector up so orange part aligns with timeline
          left: "50%",
          transform: "translate(-50%, 0)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <line x1="15" y1="0" x2="15" y2="34" stroke={color} strokeWidth="8" />
        <line
          x1="15"
          y1="45"
          x2="15"
          y2="71.0769"
          stroke="#F29807"
          strokeWidth="8"
        />
        <path
          d="M26.2705 47.6164C26.1772 47.7057 26.0828 47.794 25.9873 47.881L15.0283 36.923L4.5791 47.3712C2.26865 45.0563 0.687126 42.015 0.205078 38.6193C1.27187 46.1394 7.73407 51.923 15.5488 51.923C19.7091 51.923 23.4864 50.2839 26.2705 47.6164ZM29.9932 42.0558C29.7064 42.7905 29.3652 43.4978 28.9746 44.173C29.3652 43.4978 29.7065 42.7905 29.9932 42.0558ZM26.3672 47.5216C26.3349 47.5531 26.3031 47.5851 26.2705 47.6164C26.3031 47.5851 26.3349 47.5531 26.3672 47.5216ZM30 42.0373C29.9976 42.0434 29.9956 42.0497 29.9932 42.0558C29.9956 42.0497 29.9976 42.0434 30 42.0373Z"
          fill="#F29807"
        />
        <path
          d="M15.5 20.923C6.93959 20.923 0 27.8626 0 36.423C0 40.6977 1.73164 44.5671 4.53027 47.3712L14.9795 36.923L25.9385 47.881C29.0484 45.0462 31 40.9626 31 36.423C31 27.8626 24.0604 20.923 15.5 20.923Z"
          fill={color}
        />
      </svg>
    </div>
  );
};

export const TimelineSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [modalData, setModalData] = useState<{
    isOpen: boolean;
    name: string;
    description: string;
    color: string;
    image: string;
    modalContent: React.ReactNode;
  }>({ isOpen: false, name: "", description: "", color: "", image: "", modalContent: null });

  const openModal = (data: { name: string; description: string; color: string; image: string; modalContent: React.ReactNode }) => {
    setModalData({ isOpen: true, ...data });
  };

  const closeModal = () => {
    setModalData({ isOpen: false, name: "", description: "", color: "", image: "", modalContent: null });
  };

  const filteredItems =
    activeFilter === "All"
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div >
      {/* Description */}
      <p className="timeline-description">
        Key stages in our Human Practices timeline 
      </p>

      {/* Filter Tags */}
      <div className="timeline-filters-container" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {FILTER_TAGS.map((tag) => {
          const isActive = activeFilter === tag.label;
          const translucent = `${tag.color}78`;
          return (
            <button
              key={tag.label}
              onClick={() => setActiveFilter(tag.label)}
              style={{
                border:`2.5px solid ${tag.borderColor}`,
                background: isActive ? tag.color : translucent,
                color: tag.borderColor,
                fontWeight: isActive ? 700 : 500,
                borderRadius: '14px',
                padding: '0.85rem 2.2rem',
                fontFamily: 'Onest, sans-serif',
                fontSize: '1.25rem',
                cursor: 'pointer',
                boxShadow: isActive ? '0 4px 16px rgba(0, 0, 0, 0.14)' : 'none',
                transition: 'background 0.2s, color 0.2s, box-shadow 0.2s',
                outline: isActive ? '2px solid #FFFFFF' : 'none',
              }}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      {/* Timeline Container with main timeline line */}
      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: "300px",
          margin: "2rem auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Main Timeline Line (behind bubbles) */}
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: "5%",
            width: "90%",
            height: "8px",
            background: "linear-gradient(90deg, #ffb300 0%, #ff8f00 100%)",
            borderRadius: "4px",
            zIndex: 0,
            transform: "translateY(-50%)",
          }}
        />
        {/* Timeline Items (bubbles and connectors) */}
        <div
          style={{
            overflowX: "auto",
            whiteSpace: "nowrap",
            width: "100%",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              minWidth: "fit-content",
              gap: "2em",
              margin: "1rem 0 0 0",
            }}
          >
            {filteredItems.map((item) => (
              <TimelineEgg
                key={item.id}
                color={item.color}
                name={item.name}
                description={item.description}
                image={item.image}
                modalContent={item.modalContent}
                onOpenModal={openModal}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Modal rendered at top level */}
      {modalData.isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: "#F5F5F5",
              borderRadius: "12px",
              padding: "2rem",
              maxWidth: "800px",
              width: "90%",
              maxHeight: "150vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                background: "none",
                border: "none",
                fontSize: "1.5rem",
                cursor: "pointer",
                color: "#666",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#f0f0f0";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              }}
            >
              ×
            </button>
            {/* Colored title bar, description, and custom content */}
            <div
              style={{
                width: '100%',
                color: modalData.color,
                fontFamily: "Onest, sans-serif",
                fontSize: "2.5rem",
                fontWeight: 700,
                padding: '0.75rem 1rem',
                borderRadius: '8px 8px 0 0',
                marginBottom: '0.5rem',
                textAlign: 'center',
                letterSpacing: '0.01em',
              }}
            >
              {modalData.name}
            </div>
            <div
              style={{
                color: "#333",
                fontFamily: "Onest, sans-serif",
                fontSize: "2.25rem",
                lineHeight: "1.6",
                marginBottom: "1.5rem",
                textAlign: 'center',
                width: '100%',
                borderBottom: `2px solid ${modalData.color}`,
                paddingBottom: '0.5rem',
              }}
            >
            
            </div>
            <div
              style={{
                color: "#333",
                fontFamily: "Onest, sans-serif",
                fontSize: "2.25rem",
                lineHeight: "1.6",
                marginBottom: "1.5rem",
                textAlign: 'center',
                width: '100%',
              }}
            >
                {modalData.description}
            </div>
            {/* Custom content for this egg, if any */}
            <div style={{ width: '100%' }}>{modalData.modalContent}</div>
          </div>
        </div>
      )}
    </div>
  );
};
