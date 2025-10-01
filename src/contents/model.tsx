import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";

export function Model() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'Introduction',
      title: 'Introduction',
    },
    {
      id: 'Method',
      title: 'Method',
    },
    {id: 'Optimizing protein fitness',
      title: 'Optimizing protein fitness',
      subHeadings: [
        { id: 'Dataset curation', title: 'Dataset curation' },
        { id: 'Dataset preprocessing', title: 'Dataset preprocessing' },
        { id: 'Fine-tuning ESM-2 650M', title: 'Fine-tuning ESM-2 650M'},
        { id: 'Evaluation', title: 'Evaluation'},
        { id: 'DBTL 1', title: 'DBTL'}
      ]
    },
    {id: 'Optimizing protein stability',
      title: 'Optimizing protein stability',
      subHeadings: [
        { id: 'Dataset curation 2', title: 'Dataset curation' },
        { id: 'Dataset preprocessing 2', title: 'Dataset preprocessing' },
        { id: 'Regressor architecture', title: 'Regressor architecture'},
        { id: 'Training', title: 'Training'},
        { id: 'Evaluation', title: 'Evaluation'},
        { id: 'DBTL 2', title: 'DBTL'}
      ]
    },
    {id: 'Finding best mutation combinations',
      title: 'Finding best mutation combinations',
      subHeadings: [
        { id: 'Assessing structure', title: 'Assessing structure' },
        { id: 'Bayesian optimization', title: 'Bayesian optimization' },
        { id: 'Different mutation strategies', title: 'Different mutation strategies'},
        { id: 'Results', title: 'Results'},
        { id: 'DBTL 3', title: 'DBTL'}
      ]
    },
    {id: 'Validation',
      title: 'Validation',
      subHeadings: [
        { id: 'Modelling mutated sequences', title: 'Modelling mutated sequences' },
        { id: 'Running simulations', title: 'Running simulations' },
        { id: 'DBTL 4', title: 'DBTL'}
      ]
    },
    {id: 'Discussion',
      title: 'Discussion',
      subHeadings: [
        { id: 'Limitations and assumptions', title: 'Limitations and assumptions' },
        { id: 'Future extensions', title: 'Future extensions' }
      ]
    },
    {id: 'References',
      title: 'References',
    },

  ];

  // Style objects
  const styles = {
    headingContainer: {
      marginTop: '40px',
      marginBottom: '30px'
    },
    heading: {
      color: '#121212',
      margin: 0,
      fontSize: '2.5rem',
      fontWeight: 'bold' as const
    },
    separator: {
      backgroundColor: '#374D82',
      height: '4px',
      width: '100%',
      marginBottom: '30px'
    },
    paragraph: {
      marginBottom: '20px'
    },
    highlight: {
      backgroundColor: '#8BB6E8',
      padding: '2px 4px'
    },
    highlightOrange: {
      backgroundColor: '#F4A261',
      padding: '2px 4px'
    }
  };

  return (
    <>
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Initial Description Box */}
          <DescriptionBox>
            <p>
              The diversity of applications of a fundamental research advancement such as Cohera necessitates its cell-adhering agents, SpyCatcher and SpyTag, to be able to withstand a variety of environmental conditions. The dry lab team presents CoheraTune, a modular pipeline that uses machine learning and molecular dynamics to produce and validate mutant SpyCatcher and SpyTag proteins with optimized fitness and stability.
            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="Introduction" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Introduction
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            CoheraTune (1) leverages protein language models (pLMs) to assess the fitness and stability of different SpyCatcher and SpyTag mutants, (2) applies Bayesian optimization to generate mutations resulting in the highest-quality proteins, and (3) uses molecular dynamics to simulate the mutant complex in three different environments, each aligning with a different proposed application of Cohera, to assess which mutated proteins are best-suited for each application.
            <br></br>
            <br></br>CoheraTune aims to address the following limitations in the field of protein design:
            <br></br>
            <br></br>1. Current efforts in optimizing proteins are limited in their capacity to apply insertion and deletion mutations (indels) (Savino, Desmet, & Franceus, 2022). CoheraTune is capable of navigating the indel landscape and identifying possibly beneficial mutations.
            <br></br>
            <br></br>2. pLMs are a type of large language model in protein design that have been trained on millions of protein sequences to learn the relationship between protein sequence, structure, and function (Ruffolo & Madani, 2024). As a result, pLMs can be used to predict the effect of modifying or mutating protein sequences. However, these large models can struggle with more specific, downstream tasks (Wang et al., 2025).  Studies have shown that fine-tuning can boost a model’s prediction abilities over a diversity of tasks (Schmirler, Heinzinger, & Rost, 2024). Our modelling pipeline applies fine-tuning methods to improve CoheraTune’s understanding of relevant protein families, and allows for the use of computationally light models that still produce accurate predictions.
            <br></br>
            <br></br>3. Rational protein design with wet lab validation is a costly and time-consuming endeavour. For example, it took 7 years to advance from SpyTag001/SpyCatcher001 (Zakeri et al., 2012) to SpyTag003/SpyCatcher003 (Keeble et al., 2019). Our proposed pipeline is capable of rapid and computationally inexpensive mutant generation.
            <br></br>
            <br></br>4. SpyTag/SpyCatcher, although able to perform at a range of pH’s and temperatures, is reduced in efficiency at low temperatures and high pH’s. More specifically, reconstitution rates after 1 minute are around 50% at 25oC but only around 30% at 4oC, and at almost 60% at pH 6 but only around 25% at pH 8 (Zakeri et al., 2012). We seek to produce mutant complexes with improved performance in these environmental conditions.
                    
          </p>

          {/* Heading Section */}
          <div id="Method" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Method
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            Our overall pipeline is as such:
<br></br>
<br></br>1. Optimizing protein fitness: We used MMSeqs 2, a sequence alignment software, to curate a dataset of protein sequences structurally similar to that of SpyCatcher and SpyTag. We then fine-tuned ESM-2 on this dataset to teach it to better understand the structure of SpyCatcher and SpyTag. This model can now assess the fitness of SpyCatcher and SpyTag mutants using a score called pseudoperplexity (PPPL).
<br></br>
<br></br>2. Optimizing protein stability: We created a deep-learning model that processes mutation embeddings generated by ESM-2 from datasets containing protein mutations (ThermoMutDB, FireProt, and Tsuboyama’s Megascale DB) and the resultant change in the change in gibbs free energy of folding (ddG). This model can now assess how mutations change the change in gibbs free energy of the folding of SpyCatcher & SpyTag.
<br></br>
<br></br>3. Finding best combinations of mutations: We used these models and performed Bayesian optimization to find the combinations of mutations that maximized protein fitness and stability.
<br></br>
<br></br>4. We tested which mutated protein sequences most effectively improved protein fitness and stability by simulating them using GROMACS, a molecular dynamics software, in the environmental conditions required for each of our three applications: natural rubber synthesis, colorectal cancer therapy, and wastewater treatment.         
<br></br>
<br></br>5. This was measured using scores called RSMD, RMSF and SASA.</p>

          {/* Heading Section */}
          <div id="Optimizing protein fitness" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Optimizing protein fitness
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            <br></br>
            ESM-2 is a member of the Evolutionary Scale Modelling (ESM) family of masked protein language models produced by Meta. This model has been trained to understand the structure and function of protein sequences.
A masked language model is a type of natural language processing model that, given a sequence of tokens in which one or more may be “masked”, or hidden, learns to predict the identity of the masked tokens (Jurafsky & Martin, 2025). This is done by scoring all possible token identities with a “masked marginal probability” (MMP), which correlates to how likely the model predicts that a token of a given identity would appear, given the rest of the sequence (Jurafsky & Martin, 2025). This probability is calculated based on previous sequences the model has been trained on. In protein language models, MMP can be used to determine pseudo-perplexity (PPPL), which measures the quality of a protein sequence. Lower PPPL scores indicating more “natural” or “typical” protein sequences (Kantroo et al., 2024). PPPL is then just the exponential of the negative average MMP of the tokens in the sequence. In general, PPPL can be used as a proxy for measures of protein fitness such as binding affinity and thermostability (Li & Luo, 2025).
</p>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset curation">
            <div id="Dataset curation">
              <p>
                Content for the first subheading goes here. This demonstrates
                the dropdown structure that matches the layout shown
                in the image.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset preprocessing">
            <div id="Dataset preprocessing">
              <p>
                Content for the second subheading goes here with additional
                information and explanations in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Fine-tuning ESM-2 650M">
            <div id="Fine-tuning ESM-2 650M">
              <p>
                Content for the second subheading goes here with additional
                information and explanations in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Evaluation">
            <div id="Evaluation">
              <p>
                Content for the second subheading goes here with additional
                information and explanations in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 1">
              <p>
                Content for the second subheading goes here with additional
                information and explanations in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="Optimizing protein stability" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Optimizing protein stability
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset curation">
            <div id="Dataset curation 2">
              <p>
                Content for the first subheading under Heading 2. This shows
                how nested content can be organized with the dropdown component.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset preprocessing">
            <div id="Dataset preprocessing 2">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Regressor architecture">
            <div id="Regressor architecture">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Training">
            <div id="Training">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Evaluation">
            <div id="Evaluation 2">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 2">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="Finding best mutation combinations" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Finding best mutation combinations
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Assessing structure">
            <div id="Assessing structure">
              <p>
                Content for the first subheading under Heading 2. This shows
                how nested content can be organized with the dropdown component.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Bayesian optimization">
            <div id="Bayesian optimization">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Different mutation strategies">
            <div id="Different mutation strategies">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Results">
            <div id="Results">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 3">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="Validation" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Validation
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Modelling mutated sequences">
            <div id="Modelling mutated sequences">
              <p>
                Content for the first subheading under Heading 2. This shows
                how nested content can be organized with the dropdown component.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Running simulations">
            <div id="Running simulations">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="Discussion" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Discussion
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Limitations and assumptions">
            <div id="Limitations and assumptions">
              <p>
                Content for the first subheading under Heading 2. This shows
                how nested content can be organized with the dropdown component.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Future extensions">
            <div id="Future extensions">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="References" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              References
            </h2>
          </div>
          <div style={styles.separator}></div>


        </div>
      </div>
    </>
  );
}
