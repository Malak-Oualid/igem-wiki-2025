import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";

export function Model() {
  // Define the navigation structure
  const navigationHeadings = [
    {
<<<<<<< HEAD
      id: 'Introduction',
      title: 'Introduction',
      subHeadings: [
        {id: "User manual", title: "User manual"}
        ]
=======
      id: "Introduction",
      title: "Introduction",
>>>>>>> feat/engineering-content-fill
    },
    {
      id: "Method",
      title: "Method",
    },
    {
      id: "Optimizing protein fitness",
      title: "Optimizing protein fitness",
      subHeadings: [
        { id: "Dataset curation", title: "Dataset curation" },
        { id: "Dataset preprocessing", title: "Dataset preprocessing" },
        { id: "Fine-tuning ESM-2 650M", title: "Fine-tuning ESM-2 650M" },
        { id: "Evaluation", title: "Evaluation" },
        { id: "DBTL 1", title: "DBTL" },
      ],
    },
    {
      id: "Optimizing protein stability",
      title: "Optimizing protein stability",
      subHeadings: [
        { id: "Dataset curation 2", title: "Dataset curation" },
        { id: "Dataset preprocessing 2", title: "Dataset preprocessing" },
        { id: "Regressor architecture", title: "Regressor architecture" },
        { id: "Training", title: "Training" },
        { id: "Evaluation", title: "Evaluation" },
        { id: "DBTL 2", title: "DBTL" },
      ],
    },
    {
      id: "Finding best mutation combinations",
      title: "Finding best mutation combinations",
      subHeadings: [
        { id: "Assessing structure", title: "Assessing structure" },
        { id: "Bayesian optimization", title: "Bayesian optimization" },
        {
          id: "Different mutation strategies",
          title: "Different mutation strategies",
        },
        { id: "Results", title: "Results" },
        { id: "DBTL 3", title: "DBTL" },
      ],
    },
    {
      id: "Validation",
      title: "Validation",
      subHeadings: [
        {
          id: "Modelling mutated sequences",
          title: "Modelling mutated sequences",
        },
        { id: "Running simulations", title: "Running simulations" },
        { id: "DBTL 4", title: "DBTL" },
      ],
    },
    {
      id: "Discussion",
      title: "Discussion",
      subHeadings: [
        {
          id: "Limitations and assumptions",
          title: "Limitations and assumptions",
        },
        { id: "Future extensions", title: "Future extensions" },
      ],
    },
    { id: "References", title: "References" },
  ];

  // Style objects
  const styles = {
    headingContainer: {
      marginTop: "40px",
      marginBottom: "30px",
    },
    heading: {
      color: "#121212",
      margin: 0,
      fontSize: "2.5rem",
      fontWeight: "bold" as const,
    },
    separator: {
      backgroundColor: "#374D82",
      height: "4px",
      width: "100%",
      marginBottom: "30px",
    },
    paragraph: {
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
    },
    highlight: {
      backgroundColor: "#8BB6E8",
      padding: "2px 4px",
    },
    highlightOrange: {
      backgroundColor: "#F4A261",
      padding: "2px 4px",
    },
  };

  return (
    <>
          {/* Title image */}
    
    <div style={{ textAlign: 'center', marginTop: '-100px', marginBottom: '60px' }}>
      <img
        src="https://static.igem.wiki/teams/5556/model/3d-landscape-6.webp"
        alt="CoheraTune Pipeline"
        style={{ width: '60rem', height: 'auto' }}
      />
    </div>

      {/*Description Box */}
      <DescriptionBox>
        <p>
<<<<<<< HEAD
          The diversity of applications of a fundamental research advancement such as Cohera necessitates its cell-adhering agents, SpyCatcher and SpyTag, to be able to withstand a variety of environmental conditions. The dry lab team presents CoheraTune, a modular pipeline that uses machine learning and molecular dynamics to map the mutation fitness landscape and produce stable mutants of SpyCatcher and SpyTag proteins.
=======
          The diversity of applications of a fundamental research advancement
          such as Cohera necessitates its cell-adhering agents, SpyCatcher and
          SpyTag, to be able to withstand a variety of environmental conditions.
          The dry lab team presents CoheraTune, a modular pipeline that uses
          machine learning and molecular dynamics to produce and validate mutant
          SpyCatcher and SpyTag proteins with optimized fitness and stability.
>>>>>>> feat/engineering-content-fill
        </p>
      </DescriptionBox>
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />
        {/* Main Content */}
        <div className="col-lg-9">
          {/* Heading Section */}
          <div id="Introduction" style={styles.headingContainer}>
            <h2 style={styles.heading}>Introduction</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            CoheraTune (1) leverages protein language models (pLMs) to assess
            the fitness and stability of different SpyCatcher and SpyTag
            mutants, (2) applies Bayesian optimization to generate mutations
            resulting in the highest-quality proteins, and (3) uses molecular
            dynamics to simulate the mutant complex in three different
            environments, each aligning with a different proposed application of
            Cohera, to assess which mutated proteins are best-suited for each
            application.
            <br></br>
            <br></br>CoheraTune aims to address the following limitations in the
            field of protein design:
            <br></br>
<<<<<<< HEAD
            <br></br>1. Current efforts in optimizing proteins are limited in their capacity to understand and apply insertion and deletion mutations (indels) (Savino, Desmet, & Franceus, 2022). CoheraTune is capable of mapping and navigating the indel landscape of any protein sequence to identify indels with high potential.
            <br></br>
            <br></br>2. pLMs are a type of large language model in protein design that have been trained on millions of protein sequences to learn the relationship between protein sequence, structure, and function (Ruffolo & Madani, 2024). As a result, pLMs can be used to predict the effect of modifying or mutating protein sequences. However, these large models can struggle with more specific, downstream tasks (Wang et al., 2025).  Studies have shown that fine-tuning can boost a model’s prediction abilities over a diversity of tasks (Schmirler, Heinzinger, & Rost, 2024). Our modelling pipeline applies fine-tuning methods to improve CoheraTune’s understanding of relevant protein families. CoheraTune is computationally light, but still capable of generate accurate predictions.
            <br></br>
            <br></br>3. Rational protein design with wet lab validation is a costly and time-consuming endeavour. For example, it took many years to advance from SpyTag001/SpyCatcher001 (Zakeri et al., 2012) to SpyTag003/SpyCatcher003 (Keeble et al., 2019). Our proposed pipeline is capable of rapid mutant generation.
            <br></br>
            <br></br>4. SpyTag/SpyCatcher, although able to perform at a range of pH’s and temperatures, is reduced in efficiency at low temperatures and high pH’s. More specifically, reconstitution rates after 1 minute are around 50% at 25oC but only around 30% at 4oC, and at almost 60% at pH 6 but only around 25% at pH 8 (Zakeri et al., 2012). We seek to produce mutant complexes with improved performance in these environmental conditions.
            <br></br>
            <br></br>Although McGill iGEM utilizes CoheraTune’s pipeline for mutating SpyCatcher and SpyTag, we emphasize that it can be applied to any protein. To facilitate this, we provide a User Manual detailing how to apply CoheraTune to other proteins. 

=======
            <br></br>1. Current efforts in optimizing proteins are limited in
            their capacity to apply insertion and deletion mutations (indels)
            (Savino, Desmet, & Franceus, 2022). CoheraTune is capable of
            navigating the indel landscape and identifying possibly beneficial
            mutations.
            <br></br>
            <br></br>2. pLMs are a type of large language model in protein
            design that have been trained on millions of protein sequences to
            learn the relationship between protein sequence, structure, and
            function (Ruffolo & Madani, 2024). As a result, pLMs can be used to
            predict the effect of modifying or mutating protein sequences.
            However, these large models can struggle with more specific,
            downstream tasks (Wang et al., 2025). Studies have shown that
            fine-tuning can boost a model’s prediction abilities over a
            diversity of tasks (Schmirler, Heinzinger, & Rost, 2024). Our
            modelling pipeline applies fine-tuning methods to improve
            CoheraTune’s understanding of relevant protein families, and allows
            for the use of computationally light models that still produce
            accurate predictions.
            <br></br>
            <br></br>3. Rational protein design with wet lab validation is a
            costly and time-consuming endeavour. For example, it took 7 years to
            advance from SpyTag001/SpyCatcher001 (Zakeri et al., 2012) to
            SpyTag003/SpyCatcher003 (Keeble et al., 2019). Our proposed pipeline
            is capable of rapid and computationally inexpensive mutant
            generation.
            <br></br>
            <br></br>4. SpyTag/SpyCatcher, although able to perform at a range
            of pH’s and temperatures, is reduced in efficiency at low
            temperatures and high pH’s. More specifically, reconstitution rates
            after 1 minute are around 50% at 25oC but only around 30% at 4oC,
            and at almost 60% at pH 6 but only around 25% at pH 8 (Zakeri et
            al., 2012). We seek to produce mutant complexes with improved
            performance in these environmental conditions.
>>>>>>> feat/engineering-content-fill
          </p>
          
                    {/* Subheading using DropdownSection */}
          <DropdownSection title="User manual">
            <div id="User manual">
              <p>
                              {/* Centered Sample PDF embedding */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "2em 0" }}>
                <div style={{ width: "100%", maxWidth: "600px" }}>
                  <embed
                    src="https://static.igem.wiki/teams/5556/model/user-manual.pdf"
                    type="application/pdf"
                    width="100%"
                    height="850px"
                    style={{ border: "1px solid #ccc", borderRadius: "8px" }}
                  />
                </div>
              
              </div>
               </p>
            </div>
          </DropdownSection>



          {/* Heading Section */}
          <div id="Method" style={styles.headingContainer}>
            <h2 style={styles.heading}>Method</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            Our overall pipeline is as such:
            <br></br>
            <br></br>1. Optimizing protein fitness: We used MMSeqs 2, a sequence
            alignment software, to curate a dataset of protein sequences
            structurally similar to that of SpyCatcher and SpyTag. We then
            fine-tuned ESM-2 on this dataset to teach it to better understand
            the structure of SpyCatcher and SpyTag. This model can now assess
            the fitness of SpyCatcher and SpyTag mutants using a score called
            pseudoperplexity (PPPL).
            <br></br>
            <br></br>2. Optimizing protein stability: We created a deep-learning
            model that processes mutation embeddings generated by ESM-2 from
            datasets containing protein mutations (ThermoMutDB, FireProt, and
            Tsuboyama’s Megascale DB) and the resultant change in the change in
            gibbs free energy of folding (ddG). This model can now assess how
            mutations change the change in gibbs free energy of the folding of
            SpyCatcher & SpyTag.
            <br></br>
            <br></br>3. Finding best combinations of mutations: We used these
            models and performed Bayesian optimization to find the combinations
            of mutations that maximized protein fitness and stability.
            <br></br>
            <br></br>4. We tested which mutated protein sequences most
            effectively improved protein fitness and stability by simulating
            them using GROMACS, a molecular dynamics software, in the
            environmental conditions required for each of our three
            applications: natural rubber synthesis, colorectal cancer therapy,
            and wastewater treatment.
            <br></br>
            <br></br>5. This was measured using scores called RSMD, RMSF and
            SASA.
          </p>

<img src="https://static.igem.wiki/teams/5556/model/coheratune-pipeline.webp" alt="coheratune pipeline" style={{width: "80rem", height: "100rem", objectFit: "contain"}}></img>

        <p style={styles.paragraph}>
          <br></br>All code can be found on our <a href="https://gitlab.igem.org/2025/software-tools/mcgill" className="custom-link">Gitlab</a>.
        </p>

          {/* Heading Section */}
          <div id="Optimizing protein fitness" style={styles.headingContainer}>
            <h2 style={styles.heading}>Optimizing protein fitness</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            <br></br>
<<<<<<< HEAD
            ESM-2 is a member of the Evolutionary Scale Modelling (ESM) family of masked protein language models produced by Meta. This model has been trained to understand the structure and function of protein sequences.
<br></br>
<br></br>A masked language model is a type of natural language processing model that, given a sequence of tokens in which one or more may be “masked”, or hidden, learns to predict the identity of the masked tokens (Jurafsky & Martin, 2025). This is done by scoring all possible token identities with a “masked marginal probability” (MMP), which correlates to how likely the model predicts that a token of a given identity would appear, given the rest of the sequence (Jurafsky & Martin, 2025). This probability is calculated based on previous sequences the model has been trained on. In protein language models, MMP can be used to determine pseudo-perplexity (PPPL), which measures the quality of a protein sequence. Lower PPPL scores indicating more “natural” or “typical” protein sequences (Kantroo et al., 2024). PPPL is then just the exponential of the negative average MMP of the tokens in the sequence. In general, PPPL can be used as a proxy for measures of protein fitness such as binding affinity and thermostability (Li & Luo, 2025).

<br></br>
<div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/pppl-equation.webp"
    alt="pppl equation"
    style={{ width: "30rem", height: "10rem", objectFit: "contain" }}
  />
</div>

We sought to improve ESM-2’s understanding of the structure of SpyCatcher and SpyTag, to more effectively predict what mutations would improve their structural stability. We achieved this by fine-tuning our model with a dataset of protein sequences similar to that of SpyCatcher and SpyTag, and assessed the quality of our model based on the PPPL it assigns SpyCatcher and SpyTag.
<br></br>
<br></br>Larger models tend to return sequences with lower PPPL. However, it has been shown that they don’t necessarily have better performance. ESM models most accurately predict the effect of mutations for sequences with PPPLs 3-6 (Hou et al., 2025). This occurs for a variety of reasons:
<br></br>
<br></br>1. Because larger models predominantly assign lower PPPLs to protein sequences, and PPPL is a proxy measurement for protein fitness, they struggle to discriminate against less and more fit proteins.
<br></br>
<br></br>2. Larger pLMs are trained to minimize PPPL, not predict the effect of mutations.
<br></br>
<br></br>3. Being able to identify evolutionarily conserved regions, regions of a protein sequence that have remained unchanged through generations due to them being critical to the protein’s function, greatly enhances a model’s ability to predict the effect of protein mutations. This is because the model is able to identify regions where mutations would likely be deleterious or beneficial. However, pLMs are also not trained to identify these conserved regions. Because medium-sized pLMs have restricted learning capacity, and are therefore forced to learn conservation patterns among homologs, making them better at mutation effect prediction.
<br></br>
<br></br>Thus, we fine-tuned our model such that it would score protein sequences within the optimal PPPL range.
<br></br>
</p>
=======
            ESM-2 is a member of the Evolutionary Scale Modelling (ESM) family
            of masked protein language models produced by Meta. This model has
            been trained to understand the structure and function of protein
            sequences. A masked language model is a type of natural language
            processing model that, given a sequence of tokens in which one or
            more may be “masked”, or hidden, learns to predict the identity of
            the masked tokens (Jurafsky & Martin, 2025). This is done by scoring
            all possible token identities with a “masked marginal probability”
            (MMP), which correlates to how likely the model predicts that a
            token of a given identity would appear, given the rest of the
            sequence (Jurafsky & Martin, 2025). This probability is calculated
            based on previous sequences the model has been trained on. In
            protein language models, MMP can be used to determine
            pseudo-perplexity (PPPL), which measures the quality of a protein
            sequence. Lower PPPL scores indicating more “natural” or “typical”
            protein sequences (Kantroo et al., 2024). PPPL is then just the
            exponential of the negative average MMP of the tokens in the
            sequence. In general, PPPL can be used as a proxy for measures of
            protein fitness such as binding affinity and thermostability (Li &
            Luo, 2025).
            <br></br>
            <br></br>We sought to improve ESM-2’s understanding of the structure
            of SpyCatcher and SpyTag, to more effectively predict what mutations
            would improve their structural stability. We achieved this by
            fine-tuning our model with a dataset of protein sequences similar to
            that of SpyCatcher and SpyTag, and assessed the quality of our model
            based on the PPPL it assigns SpyCatcher and SpyTag.
            <br></br>
            <br></br>Larger models tend to return sequences with lower PPPL.
            However, it has been shown that they don’t necessarily have better
            performance. ESM models most accurately predict the effect of
            mutations for sequences with PPPLs 3-6 (Hou et al., 2025). This
            occurs for a variety of reasons:
            <br></br>
            <br></br>1. Because larger models predominantly assign lower PPPLs
            to protein sequences, and PPPL is a proxy measurement for protein
            fitness, they struggle to discriminate against less and more fit
            proteins.
            <br></br>
            <br></br>2. Larger pLMs are trained to minimize PPPL, not predict
            the effect of mutations.
            <br></br>
            <br></br>3. Being able to identify evolutionarily conserved regions,
            regions of a protein sequence that have remained unchanged through
            generations due to them being critical to the protein’s function,
            greatly enhances a model’s ability to predict the effect of protein
            mutations. This is because the model is able to identify regions
            where mutations would likely be deleterious or beneficial. However,
            pLMs are also not trained to identify these conserved regions.
            Because medium-sized pLMs have restricted learning capacity, and are
            therefore forced to learn conservation patterns among homologs,
            making them better at mutation effect prediction.
            <br></br>
            <br></br>Thus, we fine-tuned our model such that it would score
            protein sequences within the optimal PPPL range.
          </p>
>>>>>>> feat/engineering-content-fill

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset curation">
            <div id="Dataset curation">
              <p>
<<<<<<< HEAD
                SpyCatcher and SpyTag were produced by extracting the immunoglobulin-like collagen adhesin domain CnaB2 of the fibronectin binding protein FnbpB, found in invasive strains of Streptococcus pyogenes (Zakeri et al., 2012). FnbpB is part of the microbial surface components recognizing adhesive matrix molecules (MSCRAMM) family of proteins. To familiarize our model with their structures, we curated a dataset of protein sequences similar to that of SpyCatcher and SpyTag. More specifically, we curated a dataset of the ~100K MSCRAMM proteins most similar to SpyCatcher and SpyTag.
<div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/mscramm-dataset.webp"
    alt="datasets diagram"
    style={{ width: "70rem", height: "35rem", objectFit: "contain" }}
  />
</div>

For this, we used MMseqs2 (Many-against-Many sequence searching version 2), a software suite that performs sequence alignment (Steinegger & Söding, 2017). Given a series of “query” sequences and a series of “target” sequences, MMseqs2 finds the target sequences most similar to the given query sequences. This is achieved in three stages:
<br></br>
<br></br>1. First, for each sequence in the series of query sequences, MMseqs2 finds all target sequences with matching segments.
<br></br>
<br></br>2. Then, MMseqs performs vectorized ungapped alignment, in which it performs alignment between sequences with the exact same sequence of amino acids.
<br></br>
<br></br>3. Lastly, MMseqs2 performs gapped alignment, in which it performs alignment between sequences with the same sequence of amino acids, while allowing for the possibility of “gaps” in alignment due to insertion or deletion mutations.
<br></br>
<br></br>Target sequences that sufficiently align with query sequences are saved.
<br></br>
<br></br>To produce our fine-tuning dataset, we had to first produce a “query” dataset and a “target” dataset. Our target dataset was a fasta file of MSCRAMM proteins as obtained from the US National Center for Biotechnology Information (NCBI) (acquired using the search term below). Our query dataset was curated using its own query dataset, the sequences of Spycatcher and Spytag, and its own target dataset, a fasta file of Fnbpb (acquired using the search term below). This provided us with a query dataset of the approximately 4000 Fnbpb most similar to SpyTag and SpyCatcher.

                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/datasets-table.webp"
    alt="datasets table"
    style={{ width: "75rem", height: "60rem", objectFit: "contain" }}
  />
</div>

The target dataset was then matched against the query dataset to produce our result dataset, containing the top approximately 100K MSCRAMM proteins most similar to SpyTag and SpyCatcher.
                  
              
=======
                SpyCatcher and SpyTag were produced by extracting the
                immunoglobulin-like collagen adhesin domain CnaB2 of the
                fibronectin binding protein FnbpB, found in invasive strains of
                Streptococcus pyogenes (Zakeri et al., 2012). FnbpB is part of
                the microbial surface components recognizing adhesive matrix
                molecules (MSCRAMM) family of proteins. To familiarize our model
                with their structures, we curated a dataset of protein sequences
                similar to that of SpyCatcher and SpyTag. More specifically, we
                curated a dataset of the ~100K MSCRAMM proteins most similar to
                SpyCatcher and SpyTag.
                <br></br>
                <br></br>For this, we used MMseqs2 (Many-against-Many sequence
                searching version 2), a software suite that performs sequence
                alignment (Steinegger & Söding, 2017). Given a series of “query”
                sequences and a series of “target” sequences, MMseqs2 finds the
                target sequences most similar to the given query sequences. This
                is achieved in three stages:
                <br></br>
                <br></br>1. First, for each sequence in the series of query
                sequences, MMseqs2 finds all target sequences with matching
                segments.
                <br></br>
                <br></br>2. Then, MMseqs performs vectorized ungapped alignment,
                in which it performs alignment between sequences with the exact
                same sequence of amino acids.
                <br></br>
                <br></br>3. Lastly, MMseqs2 performs gapped alignment, in which
                it performs alignment between sequences with the same sequence
                of amino acids, while allowing for the possibility of “gaps” in
                alignment due to insertion or deletion mutations.
                <br></br>
                <br></br>Target sequences that sufficiently align with query
                sequences are saved.
                <br></br>
                <br></br>To produce our fine-tuning dataset, we had to first
                produce a “query” dataset and a “target” dataset. Our target
                dataset was a fasta file of MSCRAMM proteins as obtained from
                the US National Center for Biotechnology Information (NCBI)
                (acquired using the search term below). Our query dataset was
                curated using its own query dataset, the sequences of Spycatcher
                and Spytag, and its own target dataset, a fasta file of Fnbpb
                (acquired using the search term below). This provided us with a
                query dataset of the approximately 4000 Fnbpb most similar to
                SpyTag and SpyCatcher.
                <br></br>
                <br></br>The target dataset was then matched against the query
                dataset to produce our result dataset, containing the top
                approximately 100K MSCRAMM proteins most similar to SpyTag and
                SpyCatcher.
>>>>>>> feat/engineering-content-fill
              </p>

            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset preprocessing">
            <div id="Dataset preprocessing">
              <p>
                With our protein sequences in hand, we processed them using the
                ESM-2 tokenizer to convert them into tokens that can be readily
                consumed by our model for training. We then filtered them to
                only retain training samples with up to 1024 tokens to remain
                within ESM-2’s context window (Bianchin de Oliveira et al.,
                2025). The remaining sequences were then randomly shuffled and
                assigned to training and evaluation splits in an 8:2 ratio. This
                left us with a sufficiently large training split of 91000
                sequences that effectively teaches our model the sequential
                patterns underlying the MSCRAMM) proteins while subjecting it to
                an extensive test split of 22750 sequences that rigorously
                assesses its performance on unforeseen data.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Fine-tuning ESM-2 650M">
            <div id="Fine-tuning ESM-2 650M">
              <p>
                In order to teach ESM-2 650M the patterns underlying MSCRAMM
                proteins, we first had to teach it to reconstruct incomplete
                sequences. In the field of LLMs, this is essentially known as
                masked-language modeling, a denoising autoencoding task in which
                models are trained to predict missing tokens at specific sites
                of a corrupted sequence. This involved randomly masking 15% of
                the tokens of the sequences upon passing them to the model to
                them at training time (Wettig et al., 2022).
                <br></br>
                <br></br>Preparing ESM-2 650M for training involved configuring
                training hyperparameters and any adapters that would enable us
                to perform parameter-efficient fine-tuning. To efficiently train
                our model, we loaded it using LoRA (Low Rank Adaptation), a
                well-established and highly memory-efficient training technique
                that delivers performance comparable to full fine-tuning while
                mitigating overfitting and catastrophic forgetting in LLMs (Hu
                et al., 2021). This allowed us to reduce the number of learnable
                parameters, which in turn reduced the required amount of GPU
                memory required for training (VRAM). Using LoRA also enabled us
                to freeze certain components of the model to reduce the number
                of parameters needed to be trained. We froze the query, key and
                value matrices that make up the attention mechanism of a
                transformer. (Lin et al., 2022).
                <br></br>
                <br></br>As for our training hyperparameters, these were chosen
                based on those used by the original researchers who developed
                ESM-2. We decided to follow in their footsteps in choosing a
                learning rate of 4e-4 and a weight decay of 0.01 combined to an
                AdamW Optimizer to dynamically update the model’s parameters (Z.
                Lin et al., 2022). Our model was trained over five epochs on
                four NVIDIA A100 GPUs for up to 12 hours with batch sizes of 4
                samples. We evaluated the model every epoch.
                <br></br>
                <br></br>Thus, after fine-tuning ESM-2 650M on proteins from the
                MSCRAMM family, we obtained our very own specialized protein
                language model that can predict realistic mutants based on the
                fitness of their sequences. This is our mutant fitness
                predictor.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Evaluation">
            <div id="Evaluation">
              <p>
                The model’s performance was assessed against the evaluation
                dataset by using a custom utility function that computed the
                average global PPPL score across all samples. This involved
                calculating PPPL for tokenized sequences that had 15% of their
                tokens hidden. Since this event was configured to happen after
                every epoch, the model was evaluated 5 times.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 1">
              <p>
                <b>Iteration 1</b>
<<<<<<< HEAD
<br></br>
<br></br>Design: First, we had to decide which model in the ESM family we would use. Our options were ESM-1v, an older model designed to predict the effect of mutations, and ESM-2, a newer model designed for a broader diversity of downstream tasks. First, we tested ESM-2. Unlike ESM-1v, which comes in only one model size of 650M parameters, ESM-2 comes in various model sizes ranging from 8M to 15B parameters (Lin et al., 2023). The larger the size of the model and the smaller the size of the dataset with which we fine-tuned, the smaller the PPPL of the protein sequences generated, and vice-versa. We settled on the parameter size of 650M to achieve an ideal balance between performance and training, since hardware requirements scale with the size of AI models.
<br></br>
<br></br>Build: The first dataset we curated was of ~100K sequences of proteins in the microbial surface components recognizing adhesive matrix molecules (MSCRAMM) family. This was obtained using a target dataset of ~500K MSCRAMM sequences, and a query dataset of ~200 fibronectin binding protein B’s, which itself was obtained using a target dataset of ~37K fibronectin binding protein B’s and a query dataset of SpyCatcher and SpyTag. In this way, we obtained the dataset of ~100K MSCRAMM protein sequences most similar to SpyCatcher and SpyTag.
<br></br>
<br></br>After building and preprocessing our dataset, we wrote a training script to fine-tune ESM-2 650M for 5 epochs with a learning rate of 4e-4, a weight decay of 0.01 and a batch size of 4 samples per device across four GPUs. The model was evaluated on the test set every epoch, meaning that it was evaluated once. The training loop was configured to mask 15% of the protein sequence tokens at training time.
<br></br>
<br></br>Test: Our training script returned essential results necessary for evaluating the training parameters and the performance of the model on unseen data. Specifically, we looked at the training loss, the evaluation loss and the evaluation PPPL scores graphs to validate our training hyperparameters and our procedures. We also tested the model against the SpyTag and SpyCatcher sequences by querying their PPPL scores upon processing.
<br></br>
<br></br>The model showed satisfying performance with respect to its evaluation PPPL scores resulting from the evaluation split. A visible, negative slope indicates that the model’s PPPL, which can be thought of as a measure of confusion, decreased as the training process went through topics.

                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/fine-tune-1-1.webp"
    alt="fine-tuning graph"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>

With regards to the PPPL scores given by the model for SpyTag and SpyCatcher, a comparison between ESM-2 650M and our fine-tuned version revealed that the model’s confusion of the two proteins decreased. This tells us that the model successfully learned patterns that apply to them. The resulting PPPL scores were 5.1, 22.5 and 2.6 respectively for SpyCatcher, SpyTag, and the evaluation split of our data.
<br></br>
<br></br>However, our training loss graph show instability in that, rather than displaying a smooth learning curve, its error greatly fluctuated between logs throughout the epochs.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/fine-tune-1-2.webp"
    alt="fine-tuning graph"
    style={{ width: "75rem", height: "30rem", objectFit: "contain" }}
  />
</div>
<br></br>Learn: The unstable training loss graph is a sign of either an excessively large learning rate, small batch sizes, or irregularly distributed datasets.
<br></br>
<br></br><b>Iteration 2</b>
<br></br>
<br></br>Design: We also fine-tune ESM-1v to test its performance against that of ESM-2.
<br></br>
<br></br>Build: We applied the same dataset of 100K MSCRAMM protein sequences. To reduce the instability of the training loss, we increased the batch size to 8 samples per device while decreasing the learning rate by a power of ten, bringing it down to 4e-6.t. All other parameters were maintained.
<br></br>
<br></br>Test: Our training loss graph continued to show instability, but to a lesser extent.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/fine-tune-1-3.webp"
    alt="fine-tuning graph"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
However, the PPPL scores outputted by ESM-1v were considerably higher than those by ESM-2. The resulting PPPL scores were 8.92, 21.4 and 4.5 respectively for SpyCatcher, SpyTag, and the evaluation split of our data.
<br></br>
<br></br>Learn: ESM-2 exhibited higher performance than ESM-1v, so we selected this model as our fitness predictor.
=======
                <br></br>
                <br></br>Design: First, we had to decide which model in the ESM
                family we would use. Our options were ESM-1v, an older model
                designed to predict the effect of mutations, and ESM-2, a newer
                model designed for a broader diversity of downstream tasks.
                First, we tested ESM-2. Unlike ESM-1v, which comes in only one
                model size of 650M parameters, ESM-2 comes in various model
                sizes ranging from 8M to 15B parameters (Lin et al., 2023). The
                larger the size of the model and the smaller the size of the
                dataset with which we fine-tuned, the smaller the PPPL of the
                protein sequences generated, and vice-versa. We settled on the
                parameter size of 650M to achieve an ideal balance between
                performance and training, since hardware requirements scale with
                the size of AI models.
                <br></br>
                <br></br>Build: The first dataset we curated was of ~100K
                sequences of proteins in the microbial surface components
                recognizing adhesive matrix molecules (MSCRAMM) family. This was
                obtained using a target dataset of ~500K MSCRAMM sequences, and
                a query dataset of ~200 fibronectin binding protein B’s, which
                itself was obtained using a target dataset of ~37K fibronectin
                binding protein B’s and a query dataset of SpyCatcher and
                SpyTag. In this way, we obtained the dataset of ~100K MSCRAMM
                protein sequences most similar to SpyCatcher and SpyTag.
                <br></br>
                <br></br>After building and preprocessing our dataset, we wrote
                a training script to fine-tune ESM-2 650M for 5 epochs with a
                learning rate of 4e-4, a weight decay of 0.01 and a batch size
                of 4 samples per device across four GPUs. The model was
                evaluated on the test set every epoch, meaning that it was
                evaluated once. The training loop was configured to mask 15% of
                the protein sequence tokens at training time.
                <br></br>
                <br></br>Test: Our training script returned essential results
                necessary for evaluating the training parameters and the
                performance of the model on unseen data. Specifically, we looked
                at the training loss, the evaluation loss and the evaluation
                PPPL scores graphs to validate our training hyperparameters and
                our procedures. We also tested the model against the SpyTag and
                SpyCatcher sequences by querying their PPPL scores upon
                processing.
                <br></br>
                <br></br>The model showed satisfying performance with respect to
                its evaluation PPPL scores resulting from the evaluation split.
                A visible, negative slope indicates that the model’s PPPL, which
                can be thought of as a measure of confusion, decreased as the
                training process went through topics.
                <br></br>
                <br></br>With regards to the PPPL scores given by the model for
                SpyTag and SpyCatcher, a comparison between ESM-2 650M and our
                fine-tuned version revealed that the model’s confusion of the
                two proteins decreased. This tells us that the model
                successfully learned patterns that apply to them. The resulting
                PPPL scores were 5.1, 22.5 and 2.6 respectively for SpyCatcher,
                SpyTag, and the evaluation split of our data.
                <br></br>
                <br></br>However, our training loss graph show instability in
                that, rather than displaying a smooth learning curve, its error
                greatly fluctuated between logs throughout the epochs.
                <br></br>
                <br></br>Learn: The unstable training loss graph is a sign of
                either an excessively large learning rate, small batch sizes, or
                irregularly distributed datasets.
                <br></br>
                <br></br>
                <b>Iteration 2</b>
                <br></br>
                <br></br>Design: We also fine-tune ESM-1v to test its
                performance against that of ESM-2.
                <br></br>
                <br></br>Build: We applied the same dataset of 100K MSCRAMM
                protein sequences. To reduce the instability of the training
                loss, we increased the batch size to 8 samples per device while
                decreasing the learning rate by a power of ten, bringing it down
                to 4e-6.t. All other parameters were maintained.
                <br></br>
                <br></br>Test: Our training loss graph continued to show
                instability, but to a lesser extent.
                <br></br>
                <br></br>However, the PPPL scores outputted by ESM-1v were
                considerably higher than those by ESM-2. The resulting PPPL
                scores were 8.92, 21.4 and 4.5 respectively for SpyCatcher,
                SpyTag, and the evaluation split of our data.
                <br></br>
                <br></br>Learn: ESM-2 exhibited higher performance than ESM-1v,
                so we selected this model as our fitness predictor.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div
            id="Optimizing protein stability"
            style={styles.headingContainer}
          >
            <h2 style={styles.heading}>Optimizing protein stability</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            <br></br>
<<<<<<< HEAD
            Thermodynamic protein stability is measured by the change in free energy caused by the protein folding from its denatured state to its native state (Ahmad, 2022). The ability of a mutation to stabilize a protein can thus be measured by:
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/ddg-formula.webp"
    alt="fine-tuning graph"
    style={{ width: "35rem", height: "8rem", objectFit: "contain" }}
  />
</div>
where delta G(wild-type) is the thermodynamic protein stability of the original protein sequence and delta G(mutant) is the stability of the mutant protein sequence. Therefore, a negative delta-delta G (ddG) indicates a stabilizing mutation, whereas a positive ddG indicates a destabilizing mutation. All ddG measurements are in kcal / mol.

</p>
=======
            Thermodynamic protein stability is measured by the change in free
            energy caused by the protein folding from its denatured state to its
            native state (Ahmad, 2022). The ability of a mutation to stabilize a
            protein can thus be measured by: where delta G(wild-type) is the
            thermodynamic protein stability of the original protein sequence and
            delta G(mutant) is the stability of the mutant protein sequence.
            Therefore, a negative delta-delta G (ddG) indicates a stabilizing
            mutation, whereas a positive ddG indicates a destabilizing mutation.
            All ddG measurements are in kcal / mol.
          </p>
>>>>>>> feat/engineering-content-fill

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset curation">
            <div id="Dataset curation 2">
              <p>
                To fine-tune ESM-2 to predict the ddG of a mutation to a given
                protein sequence, we curated a dataset containing protein
                sequences, mutations, and their resultant ddG. This was achieved
                by combining the datasets ThermoMutDB, FireProtDB, and
                Tsuboyama’s Megascale Dataset:
                <br></br>
                <br></br>1. ThermoMutDB is a database curated by validating and
                combining all data entries from ProTherm with all data entries
                retrieved from a comprehensive literature search. This database
                is composed of 11K single-point mutations and 2K multiple-point
                mutations (Xaviet et al., 2021).
                <br></br>
                <br></br>2. FireProtDB is a database curated by validating and
                combining all data entries from Protherm, ProtaBank, a
                comprehensive literature search, and manual laboratory
                experimentation. This database is entirely composed of 13K
                single-point mutations (Stourac et al., 2021).
                <br></br>
                <br></br>3. Tsuboyama’s Megascale Dataset is a database curated
                by manual laboratory experimentation. This database is composed
                of 1.8M single and double point substitutions, insertions and
                deletions for proteins (Tsuboyama et al., 2023). From
                Tsuboyama’s Megascale Dataset, we extracted 605817 sequences.
                Our final regression dataset, after eliminating any duplicate
                sequences, ended up being 621638 sequences long with columns
                holding wild-type sequences, mutated sequences and corresponding
                changes in ddG.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Dataset preprocessing">
            <div id="Dataset preprocessing 2">
              <p>
                To generate richer representations of the wild-type and mutant
                sequences suitable for regression, our preprocessing strategy
                involved generating embeddings from these using ESM-2 after
                removing duplicates and excluding sequences with more than 1024
                tokens. The resulting samples, comprising vector embeddings of
                wild-type and mutant proteins as well as changes in gibbs free
                energy, were then randomly shuffled and assigned to training and
                evaluation splits in a 9:1 ratio. These ended up respectively
                having lengths of 559474 and 62164 samples.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Regressor architecture">
            <div id="Regressor architecture">
              <p>
                The regressor, a custom neural network, was built to consume as
                inputs embeddings generated by ESM-2 in order to produce a
                single number, the change in gibbs free energy, as an output.
                More specifically, the input is the vector difference between
                the embedding of the mutant and that of the wild-type protein.
                This vector difference is what is more precisely consumed by the
                regressor to predict the resulting DDG. In the case of ESM-2 8M,
                generated embeddings have 320 dimensions.
                <br></br>
                <br></br>The neural network was built with PyTorch as a model
                made up of multiple, sequential layers that lead to a single
                node that predicts our desired thermodynamic property. The first
                layer, a fully-connected linear layer, maps 320 dimensions to
                512 dimensions and is then followed by a ReLU (Rectified Linear
                Unit) that introduces non-linearity to the model. A dropout
                layer with a dropout of 0.30 then follows to randomly disable
                30% of the neurons during training to avoid overfitting. Another
                fully-connected linear layer then maps the resulting
                512-dimensional output to 256 dimensions. This is followed by
                another ReLU layer and, finally, another fully-connected linear
                layer that maps 256 dimensions to a single one.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Training">
            <div id="Training">
              <p>
                After loading the model with randomly initialized parameters,
                the training loop then subjects the model to the previously
                prepared dataset. Each sample is loaded into the model, which
                then computes their difference and consumes it to run
                inferences.
                <br></br>
                <br></br>The model’s training hyperparameters consisted in a
                learning rate of 1e-4 and a weight decay constant of 1e-5
                combined with an Adam Optimizer to dynamically update the
                weights of the model. The chosen loss function for optimizing
                weights was MSE (Mean Squared Error). The model was trained for
                100 epochs with batch sizes of 64 on an NVIDIA RTX 3090 GPU for
                over an hour.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Evaluation">
            <div id="Evaluation 2">
              <p>
                Metrics chosen for evaluation were based on the literature in
                order to meaningfully compare our solution’s performance against
                that of the scientific community (Savojardo et al., 2025). The
                model’s performance on both the training and the evaluation
                dataset was thus primarily assessed using the MSE loss function,
                from which the RMSE (root mean squared error) was also
                calculated using a simple square root. We also calculated the
                PCC (Pearson Correlation Coefficient) to determine linearity
                between the outputs and the inputs of the model. Each of these
                metrics were plotted during training over epochs.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 2">
              <p>
                <b>Iteration 1</b>
<<<<<<< HEAD
<br></br>
<br></br>Design: Our initial prototype consisted in encoding mutations by adding novel token’s in the model’s vocabulary and by adding a regression layer to predict a single number.
<br></br>
<br></br>Build: To encode information about mutations at specific sites, we added to the model and the tokenizer two new tokens, a “&ltmtaa&gt” (mutant-type amino acid) and a “&ltwtaa&gt” (wild-type amino acid). A fully-connected linear regression head was fused directly onto ESM-2 to predict mutations. An initial dataset made up of ThermoMutDB was built and split into training and test splits.
<br></br>
<br></br>Test: The model was trained on a training split of ThermoMutDB and evaluated against an evaluation split. Key metrics for evaluation included MSE and RMSE.
<br></br>
<br></br>Learn: Inspection of the results of training showed poor performance. We suspected that this was due to the limited number of samples provided by solely ThermoMutDB as well as the few, learnable parameters offered by a fully-connected linear layer fused at the head of ESM-2. In addition, we introduced two new tokens to the vocabulary, for which far more training samples are required to truly teach a model the meaning of the new tokens.
<br></br>
<br></br><b>Iteration 2</b>
<br></br>
<br></br>Design: To reduce the size of our regressor model, we opted for depending on static embeddings generated by ESM-2 that are then consumed by a smaller, lighter model with more learnable parameters required for DDG prediction. We initially designed our model to process mutations in proteins of varying lengths. The first iteration of this architecture was trained on a dataset resulting from the combination of ThermoMutDB, FireprotDB and Tsuboyama’s megascale dataset.
<br></br>
<br></br>Build: The model was thus built using the procedures and trained to predict changes in gibbs free energies based on differences of embeddings from mutations.
<br></br>
<br></br>Test: The model’s performance was assessed using the graphs of the three relevant metrics in DDG regression: MSE, RMSE and PCC. In addition, the model was evaluated against a popular test dataset, the S669 dataset, to make meaningful comparisons with other solutions for predicting the effects of mutations.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/fine-tune-2-1.webp"
    alt="fine-tuning graph"
    style={{ width: "75rem", height: "40rem", objectFit: "contain" }}
  />
</div>
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/fine-tune-2-2.webp"
    alt="fine-tuning graph"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/fine-tune-2-3.webp"
    alt="fine-tuning graph"
    style={{ width: "75rem", height: "40rem", objectFit: "contain" }}
  />
</div>
<br></br>Learn: Though our model performed very well on our own datasets according to our metrics, it showed poor performance against the S669 dataset. We hypothesized that this was due to our training dataset being primarily composed of short sequences coming from Tsuboyama’s megascale dataset, which made up the majority of our samples. The scores that we got when evaluating our model with the S669 dataset were 2.52, 1.97 and -0.53 respectively for RMSE, MAE and PCC.

=======
                <br></br>
                <br></br>Design: Our initial prototype consisted in encoding
                mutations by adding novel token’s in the model’s vocabulary and
                by adding a regression layer to predict a single number.
                <br></br>
                <br></br>Build: To encode information about mutations at
                specific sites, we added to the model and the tokenizer two new
                tokens, a “&ltmtaa&gt” (mutant-type amino acid) and a
                “&ltwtaa&gt” (wild-type amino acid). A fully-connected linear
                regression head was fused directly onto ESM-2 to predict
                mutations. An initial dataset made up of ThermomuteDB was built
                and split into training and test splits.
                <br></br>
                <br></br>Test: The model was trained on a training split of
                ThermomuteDB and evaluated against an evaluation split. Key
                metrics for evaluation included MSE and RMSE.
                <br></br>
                <br></br>Learn: Inspection of the results of training showed
                poor performance. We suspected that this was due to the limited
                number of samples provided by solely ThermomuteDB as well as the
                few, learnable offered by a fully-connected linear layer fused
                at the head of ESM-2. In addition, we introduced two new tokens
                to the vocabulary, for which far more training samples are
                required to truly teach a model the meaning of the new tokens.
                <br></br>
                <br></br>
                <b>Iteration 2</b>
                <br></br>
                <br></br>Design: To reduce the size of our regressor model, we
                opted for depending on static embeddings generated by ESM-2 that
                are then consumed by a smaller, lighter model with more
                learnable parameters required for DDG prediction. We initially
                designed our model to process mutations in proteins of varying
                lengths. The first iteration of this architecture was trained on
                a dataset resulting from the combination of ThermomuteDB,
                FireprotDB and Tsuboyama’s megascale dataset.
                <br></br>
                <br></br>Build: The model was thus built using the procedures
                and trained to predict changes in gibbs free energies based on
                differences of embeddings from mutations.
                <br></br>
                <br></br>Test: The model’s performance was assessed using the
                graphs of the three relevant metrics in DDG regression: MSE,
                RMSE and PCC. In addition, the model was evaluated against a
                popular test dataset, the S669 dataset, to make meaningful
                comparisons with other solutions for predicting the effects of
                mutations.
                <br></br>
                <br></br>Learn: Though our model performed very well on our own
                datasets according to our metrics, it showed poor performance
                against the S669 dataset. We hypothesized that this was due to
                our training dataset being primarily composed of short sequences
                coming from Tsuboyama’s megascale dataset, which made up the
                majority of our samples. The scores that we got when evaluating
                our model with the S669 dataset were 2.52, 1.97 and -0.53
                respectively for RMSE, MAE and PCC.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div
            id="Finding best mutation combinations"
            style={styles.headingContainer}
          >
            <h2 style={styles.heading}>Finding best mutation combinations</h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Assessing structure">
            <div id="Assessing structure">
              <p>
<<<<<<< HEAD
                First, we sought to understand the structure of Spycatcher and Spytag from an evolutionary standpoint. More specifically, we were interested in what regions of Spycatcher and Spytag have been conserved by evolution, and are therefore crucial to stability and function, and what regions have high potential for improvement. We adapted an algorithm (Schreiber, 2023) that predicts the effect of every possible single substitution mutation to a given protein sequence. This is calculated using a log likelihood ratio (LLR) between the masked marginal probability of the mutated amino acid compared to the wild-type. In essence, a higher LLR indicates that the mutated amino acid is more likely to exist in the given protein sequence than the wild-type. This is plotted onto a heatmap, with the entire protein sequence on the x-axis and every possible substituting amino acid on the y-axis. Regions of the protein sequence with low LLRs across all possible substituting amino acids are likelier to be harmed by mutations, and are therefore likely evolutionarily conserved regions. In contrast, areas of high LLRs have high potential for beneficial mutations and therefore unlikely to be evolutionarily conserved regions.

<br></br>
<br></br>CoheraTune expands on this modelling strategy with an algorithm for mapping the insertion and deletion (indel) mutation landscape. Indels have historically been overlooked and understudied in analyses of mutation landscapes, with their effects on different protein sequences largely unknown (Savino, Desmet, & Franceus, 2022). However, due to their inredible capacity to improve protein fitness and function (Savino, Desmet, & Franceus, 2022), we believe that their potential cannot continue to be ignored.
<br></br>
<br></br>Because the effect of insertion and deletion mutations cannot be captured by LLR, our model compares the PPPL of the entire original sequence compared to that of the mutated sequence. A positive change in PPPL from the mutated to the original sequence indicates that the mutated sequence is perceived as more fit, whereas a negative change indicates a decrease in fitness. This is calculated for every possible single insertion and deletion mutation across the entire protein sequence, allowing us to visualize the insertion and deletion mutation fitness landscapes. We emphasize that although we will be modelling SpyCatcher and SpyTag, our algorithm can be applied to any desired protein sequence.
<br></br>
<br></br>Below is the heatmap for the effect of substitution mutations on SpyCatcher.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spycatcher-substitution-heatmap.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
Mutations to the N-terminal and C-terminal (the beginning and end segments of the sequence) of SpyCatcher appear to have high potential for structure improvement. However, these terminals have been found to be dispensable for its interactions with SpyTag (Li et al., 2014), so mutating these regions will likely have minimal effects. 
<br></br>
<br></br>Additionally, the lysine at position 31 and glutamic acid at position 77 are crucial to the formation of isopeptide bond between SpyCatcher and Spytag. Therefore, as evident in the heatmap, annotated below, mutations to these amino acids are detrimental regardless of the identity of the substituting amino acid.
<br></br>
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spycatcher-heatmap-annotated.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
Nevertheless, this heatmap indicates to us that there exists a plethora of potentially beneficial substitution mutations (mutations with LLR greater than 0) in the mutation fitness landscape of SpyCatcher. However, given that there are mutations resulting in an LLR of up to -16, this indicates to us that SpyCatcher is not a protein forgiving to mutations.
<br></br>
<br></br>Below is the heatmap for the effect of substitution mutations on SpyTag.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spytag-substitution-heatmap.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
<br></br>Compared to SpyCatcher, substitution mutations to SpyTag have much greater potential for improving fitness, evident in that significantly more mutations result in positive LLRs. This finding is particularly interesting because we initially believed that because the SpyTag sequence was smaller, point mutations would have a proportionally greater effect on its structure and function. This finding thus indicates to us that future endeavours to improve SpyTag have great potential to yield promising results.
<br></br>
<br></br>Below is the heatmap for the effect of insertion mutations on SpyCatcher.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spycatcher-insertions.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
<br></br>The insertion fitness landscape of SpyCatcher is precarious - all mutations are assessed to be deleterious. It is interesting to note that similar to substitutions, insertions near the amino acid catalyzing the SpyCatcher-SpyTag bond, glutamic acid (E) are particularly deleterious.
<br></br>
<br></br>Below is the heatmap for the effect of insertion mutations on SpyTag.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spytag-insertions.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
Compared to SpyCatcher, SpyTag also exhibits greater potential for insertion mutations. More specifically, there appears to be a broad spectrum of amino acids and positions that have the potential to optimize SpyTag.
<br></br>
<br></br>Below is the heatmap for the effect of deletion mutations on SpyCatcher.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spycatcher-deletions.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "20rem", objectFit: "contain" }}
  />
</div>
The insertion fitness landscape of SpyCatcher is also precarious - all mutations are assessed to be deleterious. Similar to insertions and deletions, regions around the catalyzing amino acid are the least tolerant to mutations, and the terminals are the most tolerant. The resistance of SpyCatcher to indels aligns with our expectations, due to it being largely composed of beta sheets, which are the least tolerant to indels (Savino, Desmet, & Franceus, 2022).
<br></br>
<br></br>Below is the heatmap for the effect of deletion mutations on SpyTag. Compared to SpyCatcher, SpyTag exhibits greater tolerance to indels.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/spytag-deletion-heatmap.webp"
    alt="heatmap"
    style={{ width: "75rem", height: "20rem", objectFit: "contain" }}
  />
</div>
Equipped with a stronger understanding of the substitution, insertion and deletion fitness landscapes of SpyCatcher and SpyTag, we ventured to explore what combinations of mutations would optimize fitness and stability.

=======
                First, we sought to understand the structure of Spycatcher and
                Spytag from an evolutionary standpoint. More specifically, we
                were interested in what regions of Spycatcher and Spytag have
                been conserved by evolution, and are therefore crucial to
                stability and function, and what regions have high potential for
                improvement. We adapted an algorithm (Schreiber, 2023) that uses
                ESM-2 to predict the effect of every possible single
                substitution mutation to a given protein sequence. This is
                calculated using a log likelihood ratio (LLR) between the masked
                marginal probability of the mutated amino acid compared to the
                wild-type. In essence, a higher LLR indicates that the mutated
                amino acid is perceived by ESM-2 to be more likely to exist in
                the given protein sequence than the wild-type.
                <br></br>
                <br></br>Inspired by this algorithm, we developed algorithms
                that use our fine-tuned ESM-2 fitness predictor to predict the
                effects of substitution, deletion and insertion mutations to
                SpyCatcher and SpyTag.
                <br></br>
                <br></br>Below is the heatmap for the effect of substitution
                mutations on SpyCatcher.
                <br></br>
                <br></br>Mutations to the N-terminal and C-terminal (the
                beginning and end segments of the sequence) of SpyCatcher appear
                to have high potential for structure improvement. However, these
                terminals have been found to be dispensable for its interactions
                with SpyTag (Li et al., 2014), so mutating these regions will
                likely have minimal effects.
                <br></br>
                <br></br>Additionally, the lysine at position 31 and glutamic
                acid at position 77 are crucial to the formation of isopeptide
                bond between SpyCatcher and Spytag. Therefore, as evident in the
                heatmap, annotated below, mutations to these amino acids are
                detrimental regardless of the identity of the substituting amino
                acid.
                <br></br>
                <br></br>Nevertheless, this heatmap indicates to us that there
                exists a plethora of potentially beneficial substitution
                mutations (mutations with LLR $gt 0) in the mutation fitness
                landscape of SpyCatcher. However, given that there are mutations
                resulting in an LLR of up to -16, this indicates to us that
                SpyCatcher is not a protein forgiving to mutations.
                <br></br>
                <br></br>Below is the heatmap for the effect of substitution
                mutations on SpyTag.
                <br></br>
                <br></br>Compared to SpyCatcher, mutations to SpyTag have much
                greater potential for improving fitness, evident in that
                significantly more mutations result in positive LLRs. We must
                ignore the high LLR assigned to the mutation of the first amino
                acid to methionine - our fitness predictor likely assigns this
                mutation a high LLR because the start codon always codes for
                methionine in eukaryotes. However, because SpyTag is an
                engineered protein, we do not face this requirement.
                <br></br>
                <br></br>Below is the heatmap for the effect of insertion
                mutations on SpyCatcher.
                <br></br>
                <br></br>Below is the heatmap for the effect of insertion
                mutations on SpyTag.
                <br></br>
                <br></br>Below is the heatmap for the effect of deletion
                mutations on SpyCatcher.
                <br></br>
                <br></br>Equipped with a stronger understanding of the
                substitution, insertion and deletion fitness landscapes of
                SpyCatcher and SpyTag, we ventured to explore what combinations
                of mutations would optimize fitness and stability.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Bayesian optimization">
            <div id="Bayesian optimization">
              <p>
<<<<<<< HEAD
                The problem of mutating a protein sequence to minimize its PPPL and change in Gibbs free energy (ddG) can be seen as a function f(x) in which:
<br></br>
<br></br>The input space x is a list of mutations to the protein sequence, containing the mutation type (substitution, insertion or deletion), index, and, if applicable, the substituting amino acid
<br></br>
<br></br>The output is either the pseudo-perplexity or the ddG of the mutated sequence
<br></br>
<br></br>We approach this problem using Bayesian optimization (Frazier, 2018). Bayesian optimization is a method used to optimize black-box functions that are expensive to evaluate. In our case, we seek to solve problems of the form:
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/minimum-formula.webp"
    alt="minimum formula"
    style={{ width: "15rem", height: "8rem", objectFit: "contain" }}
  />
</div>
A black-box function is a function in which it is not possible to see how the input is being converted into the output. Thus, it is not possible, or at least very difficult, to rationalize where its minima and / or maxima are. Due to the high computational cost of evaluating these functions, it is not feasible to just sample all possible points to see where the minimums and / or maximums are. This aligns well with our purpose, as PPPL and ddG are very expensive to calculate.
<br></br>
<br></br>Bayesian optimization algorithms are often composed of two components:
<br></br>
<br></br>1. Statistical inference method that models f(x): the method we chose was Gaussian process regression.
<br></br>
<br></br>2. Acquisition function that decides at what values of x to sample f(x).
<br></br>
<br></br>Gaussian process regression works by sampling a certain number of points of f(x), using a kernel to measure the relationship between inputs (with respect to their outputs), and generating a distribution of possible functions that align with the sampled data. This distribution is called the posterior probability distribution. In our case, the model produces a certain number of mutated versions of SpyCatcher and SpyTag and calculates their PPPL.
<br></br>
<br></br>This probability distribution is then used to inform what points will be sampled next, which is decided by the acquisition function. Two principles are balanced in this decision:
<br></br>
<br></br>1. Exploration: sampling in areas of high uncertainty. This means testing out mutated proteins whose PPPL or ddG the model is unsure of
<br></br>
<br></br>2. Exploitation: sampling in areas where there is likely to be a global minimum of f(x). This means testing out mutated proteins the model thinks will have a low PPPL.
<br></br>
<br></br>We used an acquisition function strategy called “gp_hedge”, which at each iteration of sampling selects between one of three types of acquisition functions: lower confidence bound, negative expected improvement and negative probability of improvement (scikit-optimize contributors, 2017–2020). “gp_hedge” works by assessing how successful each acquisition function is at finding the minimum of the function and preferentially using the more successful acquisition function in later samplings. The results of this sampling are then used to update the distribution of possible functions that f(x) could be. This is repeated as many times as desired, after which a possible global minimum of f(x) is proposed.
<br></br>
<br></br>We also prevented the model from proposing certain mutations, such as mutations to the amino acids crucial to the formation of the isopeptide bond between SpyCatcher and SpyTag (lysine and glutamic acid on SpyCatcher, and aspartic acid on SpyTag).

<br></br>
<br></br>Lastly, we developed two different methods for minimizing both PPPL and ddG simultaneously:
<br></br>
<br></br>1. The first method consists of using Bayesian optimization to find the top 5 mutation sets that minimize PPPL, and ranking them from least to greatest based on PPPL. Then, we take those 5 mutation sets, calculate their ddGs, and rank them from least to greatest based on ddGs. Lastly, for each mutation set, we add their PPPL and ddG ranks and select the mutation set with the least rank sum.
<br></br>
<br></br>2. The second method is the inverse: we use Bayesian optimization to find the top 5 mutation sets that minimize ddG, and rank them from least to greatest based on ddG. Then, we take those 5 mutation sets, calculate their PPPLs, and rank them from least to greatest based on PPPLs. Lastly, for each mutation set, we add their PPPL and ddG ranks and select the mutation set with the least rank sum.

=======
                The problem of mutating a protein sequence to minimize its PPPL
                and change in Gibbs free energy (ddG) can be seen as a function
                $f(x)$ in which:
                <br></br>
                <br></br>The input space $x$ is a list of mutations to the
                protein sequence, containing the mutation type (substitution,
                insertion or deletion), index, and, if applicable, the
                substituting amino acid
                <br></br>
                <br></br>The output is either the pseudo-perplexity or the ddG
                of the mutated sequence
                <br></br>
                <br></br>We approach this problem using Bayesian optimization
                (Frazier, 2018). Bayesian optimization is a method used to
                optimize black-box functions that are expensive to evaluate. In
                our case, we seek to solve problems of the form:
                <br></br>
                <br></br>A black-box function is a function in which it is not
                possible to see how the input is being converted into the
                output. Thus, it is not possible, or at least very difficult, to
                rationalize where its minima and / or maxima are. Due to the
                high computational cost of evaluating these functions, it is not
                feasible to just sample all possible points to see where the
                minimums and / or maximums are. This aligns well with our
                purpose, as PPPL and ddG are very expensive to calculate.
                <br></br>
                <br></br>Bayesian optimization algorithms are often composed of
                two components:
                <br></br>
                <br></br>1. Statistical inference method that models f(x): the
                method we chose was Gaussian process regression.
                <br></br>
                <br></br>2. Acquisition function that decides at what values of
                $x$ to sample $f(x)$.
                <br></br>
                <br></br>Gaussian process regression works by sampling a certain
                number of points of $f(x)$, using a kernel to measure the
                relationship between inputs (with respect to their outputs), and
                generating a distribution of possible functions that align with
                the sampled data. This distribution is called the posterior
                probability distribution. In our case, the model produces a
                certain number of mutated versions of SpyCatcher and SpyTag and
                calculates their PPPL.
                <br></br>
                <br></br>This probability distribution is then used to inform
                what points will be sampled next, which is decided by the
                acquisition function. Two principles are balanced in this
                decision:
                <br></br>
                <br></br>1. Exploration: sampling in areas of high uncertainty.
                This means testing out mutated proteins whose PPPL or ddG the
                model is unsure of
                <br></br>
                <br></br>2. Exploitation: sampling in areas where there is
                likely to be a global minimum of $f(x)$. This means testing out
                mutated proteins the model thinks will have a low PPPL.
                <br></br>
                <br></br>We used an acquisition function strategy called
                “gp_hedge”, which at each iteration of sampling selects between
                one of three types of acquisition functions: lower confidence
                bound, negative expected improvement and negative probability of
                improvement (scikit-optimize contributors, 2017–2020).
                “gp_hedge” works by assessing how successful each acquisition
                function is at finding the minimum of the function and
                preferentially using the more successful acquisition function in
                later samplings. The results of this sampling are then used to
                update the distribution of possible functions that $f(x)$ could
                be. This is repeated as many times as desired, after which a
                possible global minimum of $f(x)$ is proposed.
                <br></br>
                <br></br>We also prevented the model from proposing certain
                mutations, such as mutations to the amino acids crucial to the
                formation of the isopeptide bond between SpyCatcher and SpyTag
                (lysine and glutamic acid on SpyCatcher, and aspartic acid on
                SpyTag).
                <br></br>
                <br></br>Lastly, we developed two different methods for
                minimizing both PPPL and ddG simultaneously:
                <br></br>
                <br></br>1. The first method consists of using Bayesian
                optimization to find the top 5 mutation sets that minimize PPPL,
                and ranking them from least to greatest based on PPPL. Then, we
                take those 5 mutation sets, calculate their ddGs, and rank them
                from least to greatest based on ddGs. Lastly, for each mutation
                set, we add their PPPL and ddG ranks and select the mutation set
                with the least rank sum.
                <br></br>
                <br></br>2. The second method is the inverse: we use Bayesian
                optimization to find the top 5 mutation sets that minimize ddG,
                and rank them from least to greatest based on ddG. Then, we take
                those 5 mutation sets, calculate their PPPLs, and rank them from
                least to greatest based on PPPLs. Lastly, for each mutation set,
                we add their PPPL and ddG ranks and select the mutation set with
                the least rank sum.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Different mutation strategies">
            <div id="Different mutation strategies">
              <p>
                We used Bayesian optimization to generate 8 mutated proteins,
                each with a different combination of:
                <br></br>
                <br></br>1. The number of mutations
                <br></br>2. Mutation type (insertions, deletions and
                substitutions versus just substitutions)
                <br></br>3. Optimization strategy: minimizing for PPPL versus
                minimizing for ddG
                <br></br>
                <br></br>We generated both mutants with and without indels,
                because these mutations are high-risk and high-reward (Savino,
                Desmet, & Franceus, 2022). Most indels are deleterious, and
                their effects are poorly understood. Moreover, beta sheets, the
                most prominent protein secondary structure in SpyCatcher, are
                the least tolerant to indels. However, SpyCatcher does contain
                loops, which are the most tolerant to them. Thus, we wanted to
                assess whether or not our model would be able to navigate the
                protein landscape to find beneficial indels by comparing the
                results of mutants with indels to that of mutants without
                indels.
                <br></br>
                <br></br>Thus we generated 8 mutants of SpyCatcher with the
                following properties:
                <br></br>1. 3 mutations + indels + optimize PPPL first
                <br></br>2. 3 mutations + indels + optimize ddG first
                <br></br>3. 3 mutations + no indels + optimize PPPL first
                <br></br>4. 3 mutations + no indels + optimize ddG first
                <br></br>5. 6 mutations + indels + optimize PPPL first
                <br></br>6. 6 mutations + indels + optimize ddG first
                <br></br>7. 6 mutations + no indels + optimize PPPL first
                <br></br>8. 6 mutations + no indels + optimize ddG first
                <br></br>
                <br></br>and 4 mutants of SpyTag with the following properties:
                <br></br>1. 2 mutation + indels + optimize PPPL first
                <br></br>2. 2 mutation + indels + optimize ddG first
                <br></br>3. 2 mutations + no indels + optimize PPPL first
                <br></br>4. 2 mutations + no indels + optimize ddG first
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Results">
            <div id="Results">
              <p>
<<<<<<< HEAD
                To visualize our results, we generated convergence plots that assessed how our Bayesian optimization model minimized PPPL and ddG over time. For brevity, we will only discuss a few results as samples. 
<br></br>
<br></br>Below is the convergence plot for SpyCatcher with a mutation strategy of 3 mutations + indels permitted + optimize PPPL first. The x-axis represents the number of Bayesian optimization samplings (referred to as “calls”), and the y-axis represents the PPPL. As most mutations are deleterious, it is difficult to find beneficial mutations. However, after around 25 calls, the Bayesian optimization model was able to find a set of three mutations that decreased PPPL below the PPPL of the original (003) SpyCatcher (PPPL = 5.1). In other words, the model was able to find a mutated version with a higher predicted fitness.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/convergence-1.webp"
    alt="convergence plot"
    style={{ width: "75rem", height: "55rem", objectFit: "contain" }}
  />
</div>
Below is the convergence plot for SpyCatcher with a mutation strategy of 6 mutations + indels permitted + optimize ddG first. The x-axis represents the number of Bayesian optimization samples (referred to as “calls”), and the y-axis represents the ddG. The mutations were an insertion of glutamic acid to position 70, an insertion of alanine to position 48, a substitution of serine to position 102, a substitution of histidine to position 60, a substitution of methionine to position 104, and a deletion of position 107.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/convergence-2.webp"
    alt="convergence plot"
    style={{ width: "75rem", height: "55rem", objectFit: "contain" }}
  />
</div>
Below is the convergence plot for SpyCatcher with a mutation strategy of 6 mutations + indels not permitted + optimize ddG first.  These mutations were substitutions at position 1 with glutamine, position 57 with serine, position 85 with aspartic acid, position 37 with glycine, position 28 with glutamine, and position 22 with glutamic acid.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/convergence-3.webp"
    alt="convergence plot"
    style={{ width: "75rem", height: "55rem", objectFit: "contain" }}
  />
</div>
Below is the convergence plot for SpyTag with a mutation strategy of 2 mutation + indels permitted + optimize PPPL first. The PPPL of mutated versions found by the model quickly decreased lower than that of the original (003) SpyTag (PPPL = 22.5), and continued to decrease. These mutations were substitutions to the first amino acid to alanine, and the sixth amino acid to asparagine.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/convergence-4.webp"
    alt="convergence plot"
    style={{ width: "75rem", height: "55rem", objectFit: "contain" }}
  />
</div>
Below is the convergence plot for SpyTag with a mutation strategy of 2 mutations + indels not permitted + optimize ddG first. These mutations substituted the first amino acid with proline, and the sixth amino acid with glycine.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/convergence-5.webp"
    alt="convergence plot"
    style={{ width: "75rem", height: "55rem", objectFit: "contain" }}
  />
</div>
=======
                To visualize our results, we generated convergence plots that
                assessed how our Bayesian optimization model minimized PPPL and
                ddG over time. For brevity, we will only discuss a few results
                as samples.
                <br></br>
                <br></br>Below is the convergence plot for SpyCatcher with a
                mutation strategy of 3 mutations + indels permitted + optimize
                PPPL first. The x-axis represents the number of Bayesian
                optimization samplings (referred to as “calls”), and the y-axis
                represents the PPPL. As most mutations are deleterious, it is
                difficult to find beneficial mutations. However, after around 25
                calls, the Bayesian optimization model was able to find a set of
                three mutations that decreased PPPL below the PPPL of the
                original (003) SpyCatcher (PPPL = 5.1). In other words, the
                model was able to find a mutated version with a higher predicted
                fitness.
                <br></br>
                <br></br>Below is the convergence plot for SpyCatcher with a
                mutation strategy of 6 mutations + indels permitted + optimize
                ddG first. The x-axis represents the number of Bayesian
                optimization samples (referred to as “calls”), and the y-axis
                represents the ddG.
                <br></br>
                <br></br>Below is the convergence plot for SpyTag with a
                mutation strategy of 2 mutation + indels permitted + optimize
                PPPL first. The PPPL of mutated versions found by the model
                quickly decreased lower than that of the original (003) SpyTag
                (PPPL = 22.5), and continued to decrease.
                <br></br>
                <br></br>Below is the convergence plot for SpyTag with a
                mutation strategy of 2 mutations + indels not permitted +
                optimize ddG first.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 3">
              <p>
                Goal: find the mutations that minimized PPPL and ddG. We
                developed the algorithm for this by initially just attempting to
                minimize PPPL, for simplicity.
                <br></br>
                <br></br>
                <b>Iteration 1</b>
                <br></br>
                <br></br>Design: Our initial solution was a greedy algorithm: at
                each step, we would generate all possible single-point mutations
                and apply the one with the least PPPL. Then, we would repeat.
                <br></br>
                <br></br>Build: We wrote a Python script that uses ESM to
                calculate the log likelihood ratio (LLR), the ratio between the
                MMP of the mutant-type amino acid and the MMP of the wild-type
                amino acid. This ratio indicates to what extent ESM believes
                that the mutant-type amino acid is more likely to occur in the
                protein sequence than the wild-type. This in turn indicates
                whether the mutated sequence is more fit than the original
                sequence. The LLR was then calculated for every possible
                mutation at every possible site of our protein sequence, and the
                mutation with the highest LLR (most fit) was selected. This
                process was then repeated with the new, mutated sequence for as
                many mutations as desired.
                <br></br>
                <br></br>Test: We iteratively mutated SpyCatcher and graphed the
                change in PPPL after each iteration. However, after each
                mutation, the decline in PPPL decreased, indicating diminishing
                marginal returns.
                <br></br>
                <br></br>Learn: This exposed to us that using a greedy algorithm
                would likely result in getting stuck in a local minimum in the
                protein fitness landscape.
                <br></br>
                <br></br>
                <b>Iteration 2</b>
                <br></br>
                <br></br>Design: To avoid local minimums, we applied a method
                called top k sampling, where instead of picking the best
                mutation every time, we sampled between the best k mutations.
                <br></br>
                <br></br>Build: We added this technique to our Python script.
                <br></br>
                <br></br>Test: We tested multiple times with k = 3. Occasionally
                our results were better and occasionally they were worse than
                when applying the greedy algorithm.
                <br></br>
                <br></br>Learn: This confirmed that applying the greedy
                algorithm indeed resulted in our mutated protein getting trapped
                in local minima. However, we wanted to find a method that
                provided more consistent results.
                <br></br>
                <br></br>
                <b>Iteration 3</b>
                <br></br>
                <br></br>Design: We discovered a statistical method called
                Bayesian optimization which worked well for computationally
                heavy, black-box functions of less than or equal 20 dimensions.
                <br></br>
                <br></br>Build: We used the scikit-optimize library, which
                contained a built-in function for Bayesian optimization.
                <br></br>
                <br></br>Test: We researched and experimented with various
                parameters such as the number of sampling iterations, the
                acquisition function, and the kernel to find which best suited
                the properties of our function.
                <br></br>
                <br></br>Learn: For the acquisition function, we chose a
                “hedging” technique that samples between three different
                acquisition functions and learns which acquisition function
                yields the best results. For the kernel, we chose a Matern
                kernel, as it can be applied to both smooth and non-smooth
                functions.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="Validation" style={styles.headingContainer}>
            <h2 style={styles.heading}>Validation</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            <br></br>
            The last step of CoheraTune is validation with molecular dynamics.
            Molecular dynamics (MD) is a computational technique used to
            simulate the movement of atoms and molecules over time using
            Newton’s equations of motion (Karplus & Petsko, 1990). By solving
            these equations, MD models can reveal how molecular structures
            change over time (Karplus & Petsko, 1990).
            <br></br>
            <br></br>In a research setting, MD allows researchers to explore
            characteristics, e.g. stability, flexibility, and molecular
            interactions, of various biomolecules, including proteins, nucleic
            acids, and lipids (Hollingsworth & Dror, 2018). CoheraTune uses MD
            to assess protein folding stability.
            <br></br>
            <br></br>To perform MD simulation, we used GROMACS (GROningen
            MAchine for Chemical Simulations), an open-source, high-performance
            MD simulation package well known to structural biologists and
            biophysicists (Abraham et al., 2025). GROMACS excels at simulating
            biomolecules through its use of algorithms to perform energy
            minimization, equilibration and production simulations, as well as
            trajectory analysis for studying the structural dynamics of
            biomolecular systems (GROMACS Development Team, 2024).
          </p>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Modelling mutated sequences">
            <div id="Modelling mutated sequences">
              <p>
                <b>AlphaFold Multimer</b>
<<<<<<< HEAD
<br></br>
<br></br>Before being inputted into GROMACS, the mutated amino acid sequences of SpyTag/SpyCatcher had to first be modelled as 3D structures. For modelling, we used AlphaFold Multimer (Jumper et al., 2021; Evans et al., 2021; Mirdita et al., 2022).
<br></br>
<br></br>The original AlphaFold is an AI system developed by Google DeepMind that can predict a protein’s 3D structure from its amino acid sequence. It combines information from multiple sequence alignments (MSAs), which represent what patterns appear across homologous proteins at each position, and pairwise relations, which contain information about the relative positions of each amino acid, to create a consistent contact-and-geometry structure (Evans et al., 2021). AlphaFold Multimer is an extension of AlphaFold that has been built specifically to predict protein-protein complexes. It has been trained on multi-chain structures to emphasize inter-chain geometry, and it uses paired MSAs to accurately reflect co-evolution between protein chains (Evans et al., 2021). Additionally, all AlphaFold programs report on various confidence markers for the models they produce (Evans et al., 2021).
<br></br>
<br></br>We used AlphaFold Multimer to generate five versions of each SpyTag/SpyCatcher variant, then selected the versions with the highest predicted local distance difference test (plDDT). plDDT is a per-residue measure of local confidence, providing an estimate of how well the predicted structure would agree with an experimental structure - a plDDT above 90 is generally interpreted to be the highest accuracy level, while a plDDT above 70 generally corresponds to a correct backbone prediction with some side-chain misplacements (EMBL-EDI, 2024). The figure below shows a plDDT graph of the five predicted structures AlphaFold Multimer generated from the mutated sequence containing three mutations, with indels, in which PPPL was optimized first. In this case, we selected rank 1 due to it containing the highest plDDT across the entire sequence. For brevity, we provide one example below, of the mutation strategy of 3 mutations + indels permitted + optimize PPPL first.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/plddt.webp"
    alt="plddt"
    style={{ width: "75rem", height: "55rem", objectFit: "contain" }}
  />
</div>
<br></br><b>MODELLER</b>
<br></br>
<br></br>Studies have shown that while AlphaFold Multimer has a high accuracy in predicting the overall fold of chains, its interface quality may vary, so further refinement is often beneficial (Zhu et al., 2023). In line with this recommendation, we used MODELLER, a program for comparative modeling that can optimize structures under spatial restraints, to refine our structure (Šali & Blundell, 1993). Most notably, we found that AlphaFold-Multimer consistently placed the reactive residues that form the isopeptide bond between SpyTag and SpyCatcher, aspartate and lysine, too far away from one another for a bond to feasibly be formed.
<br></br>
<br></br>The isopeptide bond between SpyTag/SpyCatcher is formed between aspartate’s side-chain carbon and lysine’s side-chain nitrogen. Using MODELLER, we set the distance between these atoms to be 1.3 Å with a standard deviation of 0.01 Å. The distance of 1.3 Å was determined based on the measurement of the distance between the active nitrogen and carbon atoms in an experimental SpyTag/SpyCatcher structure, which was 1.33 Å (Li et al., 2014). We also refined the tail of the SpyCatcher protein, as AlphaFold Multimer results tended to leave the tail unstructured.
<br></br>
<br></br>For each of our variants, we had MODELLER generate five possible structures, then selected the structure with the lowest discrete optimized protein energy (DOPE) score. DOPE estimates the energy of a protein structure, with lower DOPE scores indicating more stable conformations, and has been widely used to identify the best model from MODELLER-generated proteins (Webb, 2005). While DOPE has not been as thoroughly tested on multi-chain complexes compared to single chain proteins, it has nonetheless been found to run accurately on complexes (Webb, 2005). The figures below show the distance, in ångströms (Å), between SpyTag and SpyCatcher of the complex containing the SpyCatcher with three mutations, with indels, in which PPPL was optimized first, before and after MODELLER corrections were applied. For brevity, we provide one example below.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/modeller.webp"
    alt="modeller"
    style={{ width: "75rem", height: "35rem", objectFit: "contain" }}
  />
</div>
<br></br><b>Adding the isopeptide bond</b>
<br></br>
<br></br>Once our variants were refined, we input them into GROMACS. In order for the program to recognize the isopeptide bond between SpyTag/SpyCatcher, the bond had to be added manually in GROMACS. This was done by changing the reactive aspartate and lysine residues in each variant’s PDB file to match the residues’ atom compositions when a bond is formed between them; that is, the lysine residue without a hydrogen in its amino group and the aspartate residue without the hydroxyl in its carboxylic group. Force field files were then modified to allow GROMACS to 1) recognize and build the new residues, 2) assess the protonation states of each new residue, and 3) create a bond between the the side-chain nitrogen of lysine and side-chain carbon of aspartate when the atoms are within 10% of 1.335 Å from one another. Once we verified that these two atoms had been successfully linked in the topology file, we could move on to running the simulations.

=======
                <br></br>
                <br></br>Before being inputted into GROMACS, the mutated amino
                acid sequences of SpyTag/SpyCatcher had to first be modelled as
                3D structures. For modelling, we used AlphaFold Multimer (Jumper
                et al., 2021; Evans et al., 2021; Mirdita et al., 2022).
                <br></br>
                <br></br>The original AlphaFold is an AI system developed by
                Google DeepMind that can predict a protein’s 3D structure from
                its amino acid sequence. It combines information from multiple
                sequence alignments (MSAs), which represent what patterns appear
                across homologous proteins at each position, and pairwise
                relations, which contain information about the relative
                positions of each amino acid, to create a consistent
                contact-and-geometry structure (Evans et al., 2021). AlphaFold
                Multimer is an extension of AlphaFold that has been built
                specifically to predict protein-protein complexes. It has been
                trained on multi-chain structures to emphasize inter-chain
                geometry, and it uses paired MSAs to accurately reflect
                co-evolution between protein chains (Evans et al., 2021).
                Additionally, all AlphaFold programs report on various
                confidence markers for the models they produce (Evans et al.,
                2021).
                <br></br>
                <br></br>We used AlphaFold Multimer to generate five versions of
                each SpyTag/SpyCatcher variant, then selected the versions with
                the highest predicted local distance difference test (plDDT).
                plDDT is a per-residue measure of local confidence, providing an
                estimate of how well the predicted structure would agree with an
                experimental structure - a plDDT above 90 is generally
                interpreted to be the highest accuracy level, while a plDDT
                above 70 generally corresponds to a correct backbone prediction
                with some side-chain misplacements (EMBL-EDI, 2024). The figure
                below shows a plDDT graph of the five predicted structures
                AlphaFold Multimer generated from the mutated **sequence
                containing three mutations, with indels, in which PPPL was
                optimized first. In this case, we selected rank 1 due to it
                containing the highest plDDT across the entire sequence. For
                brevity, we provide one example below.
                <br></br>
                <br></br>
                <b>MODELLER</b>
                <br></br>
                <br></br>Studies have shown that while AlphaFold Multimer has a
                high accuracy in predicting the overall fold of chains, its
                interface quality may vary, so further refinement is often
                beneficial (Zhu et al., 2023). In line with this recommendation,
                we used MODELLER, a program for comparative modeling that can
                optimize structures under spatial restraints, to refine our
                structure (Šali & Blundell, 1993). Most notably, we found that
                AlphaFold-Multimer consistently placed the reactive residues
                that form the isopeptide bond between SpyTag and SpyCatcher,
                aspartate and lysine, too far away from one another for a bond
                to feasibly be formed.
                <br></br>
                <br></br>The isopeptide bond between SpyTag/SpyCatcher is formed
                between aspartate’s side-chain carbon and lysine’s side-chain
                nitrogen. Using MODELLER, we set the distance between these
                atoms to be 1.3 Å with a standard deviation of 0.01 Å. The
                distance of 1.3 Å was determined based on the distance between
                the active nitrogen and carbon atoms in an experimental
                SpyTag/SpyCatcher structure, which was 1.33 Å (Li et al., 2014).
                We also refined the tail of the SpyCatcher protein, as AlphaFold
                Multimer results tended to leave the tail unstructured.
                <br></br>
                <br></br>For each of our variants, we had MODELLER generate five
                possible structures, then selected the structure with the lowest
                discrete optimized protein energy (DOPE) score. DOPE estimates
                the energy of a protein structure, with lower DOPE scores
                indicating more stable conformations, and has been widely used
                to identify the best model from MODELLER-generated proteins
                (Webb, 2005). While DOPE has not been as thoroughly tested on
                multi-chain complexes compared to single chain proteins, it has
                nonetheless been found to run accurately on complexes (Webb,
                2005). The figures below show the distance, in ångströms (Å),
                between SpyTag and SpyCatcher of the complex containing the
                SpyCatcher with three mutations, with indels, in which PPPL was
                optimized first, before and after MODELLER corrections were
                applied. For brevity, we provide one example below.
                <br></br>
                <br></br>
                <b>Adding the isopeptide bond</b>
                <br></br>
                <br></br>Once our variants were refined, we input them into
                GROMACS. In order for the program to recognize the isopeptide
                bond between SpyTag/SpyCatcher, the bond had to be added
                manually in GROMACS. This was done by changing the reactive
                aspartate and lysine residues in each variant’s PDB file to
                match the residues’ atom compositions when a bond is formed
                between them; that is, the lysine residue without a hydrogen in
                its amino group and the aspartate residue without the hydroxyl
                in its carboxylic group. Force field files were then modified to
                allow GROMACS to 1) recognize and build the new residues, 2)
                assess the protonation states of each new residue, and 3) create
                a bond between the the side-chain nitrogen of lysine and
                side-chain carbon of aspartate when the atoms are within 10% of
                1.335 Å from one another. Once we verified that these two atoms
                had been successfully linked in the topology file, we could move
                on to running the simulations.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Running simulations">
            <div id="Running simulations">
              <p>
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/md-pipeline.webp"
    alt="MD pipeline"
    style={{ width: "75rem", height: "75rem", objectFit: "contain" }}
  />
</div>
<br></br>
                <b>First round of simulations</b>
<<<<<<< HEAD
<br></br>
<br></br>The first round of simulations was conducted on the original (003) version SpyCatcher and the original (003) version of SpyTag, as well each of the eight mutated versions of SpyCatcher with the original (003) version of SpyTag as well as each of the four mutated versions of SpyTag with the original (003) version of SpyCatcher. This was performed in a standard GROMACS environment. This came out to 13 total simulations.
<br></br>
<br></br>The first step in GROMACS pre-processing is generating a topology file, for which we had to select a force field and water model. We used the AMBER99SB-ILDN force field due to its high level of accuracy in protein-protein interface behavior, with the ILDN providing additional side-chain fixes that are particularly relevant for our protein due to the primary covalent bond being formed between the side-chain groups of lysine and aspartate (Lindorff‐Larsen et al., 2010). We used the SPC/E water model, due to it having been shown to have bulk properties, including density, self-diffusion, and dielectric constants, that are closer to experimental values than other 3-site water models, such as TIP3P, while remaining less computationally expensive than 4-site water models, such as TIP4P/2005 (Vega & Abascal, 2011).
<br></br>
<br></br>The next step in pre-processing was placing our protein in a “box” so it did not exist in a vacuum. We selected a dodecahedral box, which is recommended for approximately spherical macromolecules, such as SpyTag/SpyCatcher, due to the dodecahedral shape being close to a sphere, so fewer solvent molecules are required to fill the box (GROMACS Development Team, 2024). Our box had the standard dimensions of 1.0 nm.
<br></br>
<br></br>We then solvated our system by adding 0.150 M NaCl to neutralize it and reflect a standard physiological salt concentration (Bergh et al., 2024). We could now started running short simulations for energy minimization (EM), Number of Particles-Volume-Temperature (NVT) equilibration, and Number of Particles-Pressure-Temperature (NPT) equilibration. Each of these, along with the final production simulation, were conducted using the standard Verlet cutoff-scheme, which ensures accurate and stable treatment of nonbonded interactions, and the Particle Mesh Ewald (PME) method for treating long-range non-bonding interactions (GROMACS Development Team, 2018).
<br></br>
<br></br>The steepest descent algorithm was used for EM with a maximum force of 1000 kJ mol-1 nm-1. This step removes steric clashes and relaxes the system into a stable starting configuration. Then, the system was equilibrated in two stages: NVT and NPT. NVT equilibration was performed for 0.1 ns using a modified Berendsen thermostat at 300 K, and NPT equilibration was performed in two subphases: the initial Berendsen barostat phase, lasting 5 ns, to aid in quick pressure stabilization, and the final Parrinello-Rahman barostat phase, lasting 10 ns, which maintained a target pressure of 1 bar and a compressibility of 4.5x10^-5bar^-1 for accurate density equilibration.
<br></br>
<br></br>Once the pre-processing was complete, we ran the production simulation for 200 ns. We determined this number by looking at whether the root mean square deviation (RMSD) graph of the original SpyTag/SpyCatcher converged within that time frame, indicating that the model had arrived at a stable conformation. RMSD is a standard stability diagnostic in molecular dynamics that measures the average distance between atoms in a protein over the course of the simulation, with a low or stable RMSD over time indicating a structure that remains stable while a high or fluctuating RMSD indicates potential instability (GROMACS Development Team, 2025). In addition to RMSD, we also compared root mean square fluctuation (RMSF), and solvent-accessible surface area (SASA) of hydrophobic residues. RMSF is a measure of the average displacement of atoms from their average position during a molecular dynamics simulation; in other words, it measures local instability (GROMACS Development Team, 2025). If a mutation increases the RMSF around its location in the protein, we know that we’ve introduced a local instability in the structure. The SASA of hydrophobic residues is a standard proxy for the hydrophobic effect of proteins and can relate structural changes to folding propensity (Durham et al., 2009).
<br></br>
<br></br>Once all of the variants had been simulated, we compared the final RMSD, RMSF and SASA between each structure to determine the most stable SpyTag and SpyCatcher mutants.
<br></br>
<br></br>Below are the molecular dynamics simulation results of the original SpyTag/SpyCatcher complex.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/md-r1-og-sc-st.webp"
    alt="md simulation"
    style={{ width: "75rem", height: "65rem", objectFit: "contain" }}
  />
</div>
<br></br>Below are the molecular dynamics simulation results of our most stable SpyCatcher mutant with the original SpyTag.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/md-r1-best-sc.webp"
    alt="md simulation"
    style={{ width: "75rem", height: "65rem", objectFit: "contain" }}
  />
</div>
<br></br>Below are the molecular dynamics simulation results of our most stable SpyTag mutant with the original SpyCatcher.
                        <div style={{ textAlign: "center" }}>
  <img
    src="https://static.igem.wiki/teams/5556/model/md-r1-best-st.webp"
    alt="md simulation"
    style={{ width: "75rem", height: "65rem", objectFit: "contain" }}
  />
</div>
<br></br>
<br></br>Although our mutated proteins show higher RMSD and RMSF than that of the original SpyTag/SpyCatcher complex, their mean RMSD values being between 2 and 3 angstroms indicates stability. Due to limited time and computational resources, we were restricted by the number of mutants we could generate; likely a greater volume must be generated to match the stability of the current version of SpyTag/SpyCatcher. However, these results indicate that our model is capable of producing valid mutants
<br></br>
<br></br>More importantly, our molecular dynamics simulations reveal to us several intriguing insights on the structure of SpyCatcher and SpyTag and their response to mutations. First, as hinted to us by our fitness heatmaps, SpyTag is significantly more tolerant to mutations than SpyCatcher. This is evident in that mutated SpyTag proteins have a less deleterious effect on the stability of the complex than do SpyCatcher proteins. In particular, mutations to the first and sixth indices of SpyTag are comparatively more desirable.
<br></br>
<br></br>Secondly, although our Bayesian optimization did identify many indels of high potential, overall, substitution mutations were more stabilizing than indels. Therefore, we propose that future endeavours to optimize SpyCatcher and SpyTag direct focus towards these mutations.
<br></br>
<br></br>Lastly, we found that directly optimizing for ddG first was more effective at preserving stability than optimizing for PPPL. We hypothesize that this is due to PPPL being a more general metric of protein fitness, which encompasses a variety of properties including stability, function, and similarity to pre-existing natural proteins. Thus, we propose that future applications of CoheraTune focus on generating mutants based on the ddG-first strategy.
<br></br>
<br></br><b>Second round of simulations</b>
<br></br>
<br></br>We proceeded to run three additional simulations on the original SpyTag/SpyCatcher, the top variant of SpyCatcher with the original SpyTag, and the top variant of SpyTag with the original SpyCatcher. Each new simulation reflected the environment of one of the three applications detailed in the wet lab. More specifically, we modified the pH, salt concentration, and temperature. For reference, the SpyTag-SpyCatcher complex has been shown to form at salt concentrations ranging from 50 mM to 200 mM, although its optimal range has not been assessed (Li et al., 2014); pHs from 5 - 8; and temperatures from 4 - 37 °C. However, its effectiveness decreases at lower temperatures and higher pHs (Reddington & Howarth, 2015).
<br></br>
<br></br>For the natural rubber synthesis application, the environment would be a standard bioreactor running optimal yeast fermentation conditions, with a pH ranging from 4 - 6 (Narendranath & Power, 2005) and temperature ranging from 25 - 30 °C (Li & Smolke, 2016). There is no specific salt concentration, so we kept the standard 0.150 M. For the colorectal cancer (CRC) therapy application, the pH of the colon ranges from 6.5 - 7.5 (Yang et al., 2023), the salt concentration from 0.130 M to 0.135 M (Beck et al., 2019), and the temperature remains stable around 37.2 °C (Del Bene, 1990). Finally, the wastewater treatment application, based on the optimal performance of algae and bacteria, calls for a pH ranging from 7 - 8.5 (Chen et al., 2025), salt concentration of up to 0.821 M (Wu et al., 2021), and temperature ranging from 15 - 30 °C (Ji et al., 2021). In order to truly test the ability of each variant to withstand environments outside of the normal range of SpyTag/SpyCatcher, we selected values for each simulation that were the farthest from said range.
<br></br>
<br></br>While salt concentration could be set in a simple GROMACS command and temperature could be changed by modifying the files we created for the equilibration and productions runs, pH required more extensive alterations to our pipeline. We used constant pH molecular dynamics (CpHMD), which works by treating the protonation state of titratable residues, such as histidine, as a continuous variable, allowing the simulation to dynamically sample protonation states alongside configurational space (Aho et al., 2022). Additionally, we utilized the pHbuilder tool, which simplifies and automates the setup for the CpHMD implementation in GROMACS (Jansen et al., 2024).
<br></br>
<br></br>CpHMD is designed to work with the CHARMM36m force field, which is in turn parameterized in line with the TIP3P water model, so we modified our job script to run with these parameters (Sajadi & Rowley, 2018). To accommodate for the different force field, our process for adding the isopeptide bond was slightly different, with additional dihedral-type parameters having to be added. There were several parameters, namely Van der Waals interactions and electrostatics, that were CHARMM36-optimized, thus deviating slightly from the AMBER-optimized parameters. Other than these modifications and the different pHs, salt concentrations, and temperatures, all other parameterizations remained the same.
<br></br>
<br></br>Currently, we are running the natural rubber synthesis simulation with a pH of 4, salt concentration of 0.150 M, and temperature of 25 °C (298.15 K); the CRC simulation with a pH of 7.5, salt concentration of 0.130 M, and temperature of 37.2 °C (310.35 K); and the wastewater treatment simulation with a pH of 8.5, salt concentration of 0.821 M, and temperature of 15 °C (288.15 K).
<br></br>
<br></br>We will then compare each variant’s stability using RMSD, RMSF and SASA.
<br></br>
<br></br><b>Due to time constraints, we are still in the process of running our second round of simulations. Talk to us at the Jamboree to discuss our final results!</b>

=======
                <br></br>
                <br></br>The first round of simulations was conducted on the
                original (003) version SpyCatcher and the original (003) version
                of SpyTag, as well each of the eight mutated versions of
                SpyCatcher with the original (003) version of SpyTag as well as
                each of the four mutated versions of SpyTag with the original
                (003) version of SpyCatcher. This was performed in a standard
                GROMACS environment. This came out to 13 total simulations.
                <br></br>
                <br></br>The first step in GROMACS pre-processing is generating
                a topology file, for which we had to select a force field and
                water model. We used the AMBER99SB-ILDN force field due to its
                high level of accuracy in protein-protein interface behavior,
                with the ILDN providing additional side-chain fixes that are
                particularly relevant for our protein due to the primary
                covalent bond being formed between the side-chain groups of
                lysine and aspartate (Lindorff‐Larsen et al., 2010). We used the
                SPC/E water model, due to it having been shown to have bulk
                properties, including density, self-diffusion, and dielectric
                constants, that are closer to experimental values than other
                3-site water models, such as TIP3P, while remaining less
                computationally expensive than 4-site water models, such as
                TIP4P/2005 (Vega & Abascal, 2011).
                <br></br>
                <br></br>The next step in pre-processing was placing our protein
                in a “box” so it did not exist in a vacuum. We selected a
                dodecahedral box, which is recommended for approximately
                spherical macromolecules, such as SpyTag/SpyCatcher, due to the
                dodecahedral shape being close to a sphere, so fewer solvent
                molecules are required to fill the box (GROMACS Development
                Team, 2024). Our box had the standard dimensions of 1.0 nm.
                <br></br>
                <br></br>We then solvated our system by adding 0.150 M NaCl to
                neutralize it and reflect a standard physiological salt
                concentration (Bergh et al., 2024). We could now started running
                short simulations for energy minimization (EM), Number of
                Particles-Volume-Temperature (NVT) equilibration, and Number of
                Particles-Pressure-Temperature (NPT) equilibration. Each of
                these, along with the final production simulation, were
                conducted using the standard Verlet cutoff-scheme, which ensures
                accurate and stable treatment of nonbonded interactions, and the
                Particle Mesh Ewald (PME) method for treating long-range
                non-bonding interactions (GROMACS Development Team, 2018).
                <br></br>
                <br></br>The steepest descent algorithm was used for EM with a
                maximum force of 1000 kJ mol-1 nm-1. This step removes steric
                clashes and relaxes the system into a stable starting
                configuration. Then, the system was equilibrated in two stages:
                NVT and NPT. NVT equilibration was performed for 0.1 ns using a
                modified Berendsen thermostat at 300 K, and NPT equilibration
                was performed in two subphases: the initial Berendsen barostat
                phase, lasting 5 ns, to aid in quick pressure stabilization, and
                the final Parrinello-Rahman barostat phase, lasting 10 ns, which
                maintained a target pressure of 1 bar and a compressibility of
                4.5x10^-5bar^-1 for accurate density equilibration.
                <br></br>
                <br></br>Once the pre-processing was complete, we ran the
                production simulation for 200 ns. We determined this number by
                looking at whether the root mean square deviation (RMSD) graph
                of the original SpyTag/SpyCatcher converged within that time
                frame, indicating that the model had arrived at a stable
                conformation. RMSD is a standard stability diagnostic in
                molecular dynamics that measures the average distance between
                atoms in a protein over the course of the simulation, with a low
                or stable RMSD over time indicating a structure that remains
                stable while a high or fluctuating RMSD indicates potential
                instability (GROMACS Development Team, 2025).
                <br></br>
                <br></br>Once all of the variants had been simulated, we
                compared the final RMSD between each structure to determine the
                three most stable SpyCatcher mutants, and the single most stable
                SpyTag mutant.
                <br></br>
                <br></br>
                <b>Second round of simulations</b>
                <br></br>
                <br></br>We proceeded to run three additional simulations on the
                original SpyTag/SpyCatcher, the top variant of SpyCatcher with
                the original SpyTag, and the top variant of SpyTag with the
                original SpyCatcher. Each new simulation reflected the
                environment of one of the three applications detailed in the wet
                lab. More specifically, we modified the pH, salt concentration,
                and temperature. For reference, the SpyTag-SpyCatcher complex
                has been shown to form at salt concentrations ranging from 50 mM
                to 200 mM, although its optimal range has not been assessed (Li
                et al., 2014); pHs from 5 - 8; and temperatures from 4 - 37 °C.
                However, its effectiveness decreases at lower temperatures and
                higher pHs (Reddington & Howarth, 2015).
                <br></br>
                <br></br>For the natural rubber synthesis application, the
                environment would be a standard bioreactor running optimal yeast
                fermentation conditions, with a pH ranging from 4 - 6
                (Narendranath & Power, 2005) and temperature ranging from 25 -
                30 °C (Li & Smolke, 2016). There is no specific salt
                concentration, so we kept the standard 0.150 M. For the
                colorectal cancer (CRC) therapy application, the pH of the colon
                ranges from 6.5 - 7.5 (Yang et al., 2023), the salt
                concentration from 0.130 M to 0.135 M (Beck et al., 2019), and
                the temperature remains stable around 37.2 °C (Del Bene, 1990).
                Finally, the wastewater treatment application, based on the
                optimal performance of algae and bacteria, calls for a pH
                ranging from 7 - 8.5 (Chen et al., 2025), salt concentration of
                up to 0.821 M (Wu et al., 2021), and temperature ranging from 15
                - 30 °C (Ji et al., 2021). In order to truly test the ability of
                each variant to withstand environments outside of the normal
                range of SpyTag/SpyCatcher, we selected values for each
                simulation that were the farthest from said range.
                <br></br>
                <br></br>While salt concentration could be set in a simple
                GROMACS command and temperature could be changed by modifying
                the files we created for the equilibration and productions runs,
                pH required more extensive alterations to our pipeline. We used
                constant pH molecular dynamics (CpHMD), which works by treating
                the protonation state of titratable residues, such as histidine,
                as a continuous variable, allowing the simulation to dynamically
                sample protonation states alongside configurational space (Aho
                et al., 2022). Additionally, we utilized the pHbuilder tool,
                which simplifies and automates the setup for the CpHMD
                implementation in GROMACS (Jansen et al., 2024).
                <br></br>
                <br></br>CpHMD is designed to work with the CHARMM36m force
                field, which is in turn parameterized in line with the TIP3P
                water model, so we modified our job script to run with these
                parameters (Sajadi & Rowley, 2018). To accommodate for the
                different force field, our process for adding the isopeptide
                bond was slightly different, with additional dihedral-type
                parameters having to be added. There were several parameters,
                namely Van der Waals interactions and electrostatics, that were
                CHARMM36-optimized, thus deviating slightly from the
                AMBER-optimized parameters. Other than these modifications and
                the different pHs, salt concentrations, and temperatures, all
                other parameterizations remained the same.
                <br></br>
                <br></br>We ran the natural rubber synthesis simulation with a
                pH of 4, salt concentration of 0.150 M, and temperature of 25 °C
                (298.15 K); the CRC simulation with a pH of 7.5, salt
                concentration of 0.130 M, and temperature of 37.2 °C (310.35 K);
                and the wastewater treatment simulation with a pH of 8.5, salt
                concentration of 0.821 M, and temperature of 15 °C (288.15 K).
                <br></br>
                <br></br>We then compared each variant’s stability, this time
                using more detailed metrics. In addition to RMSD, we also
                compared root mean square fluctuation (RMSF), and
                solvent-accessible surface area (SASA) of hydrophobic residues.
                RMSF is a measure of the average displacement of atoms from
                their average position during a molecular dynamics simulation;
                in other words, it measures local instability (GROMACS
                Development Team, 2025). If a mutation increases the RMSF around
                its location in the protein, we know that we’ve introduced a
                local instability in the structure. The SASA of hydrophobic
                residues is a standard proxy for the hydrophobic effect of
                proteins and can relate structural changes to folding propensity
                (Durham et al., 2009).
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="DBTL">
            <div id="DBTL 4">
              <p>
                Goal: Find a validation method for comparing the generated
                mutated variants of SpyTag/SpyCatcher.
                <br></br>
                <br></br>
                <b>Iteration 1</b>
                <br></br>
                <br></br>Design: Our first idea was to use semi-empirical
                quantum chemistry methods to measure the binding dissociation
                energies (BDEs) of each mutated sequence. The model we tested
                in-depth was GFN2-xTB, which is used for fast calculations of
                molecular structures.
                <br></br>
                <br></br>Build: We wrote several bash scripts to 1) create a
                coordinate file in xyz format, 2) optimize the geometry of the
                protein complex to find its equilibrium structure, and 3)
                attempt to perform homolytic cleavage on the isopeptide bond
                between SpyTag/SpyCatcher to generate two fragments. The BDE
                would be the difference between the sum of the fragment energies
                and the energy of the original molecule.
                <br></br>
                <br></br>Test: We tested our script on the original
                SpyTag/SpyCatcher complex, using its experimental PDB file
                (4MLI). Our code ran into issues when performing the homolytic
                cleavage step.
                <br></br>
                <br></br>Learn: As we looked more into of GFN2-xTB, we found
                that this method’s primary focus is on non-covalent
                interactions, resulting in GFN2-xTB systematically
                overestimating BDEs of covalent bonds (Bannwarth, Ehlert, &
                Grimme, 2019). This, along with the shift in our use of machine
                learning to optimize stability and fitness instead of the
                covalent bond, led us to conclude that GFN2-xTB and quantum
                chemistry methods as a whole were no longer appropriate for our
                purpose. We then changed our focus to molecular dynamics.
                <br></br>
                <br></br>
                <b>Iteration 2</b>
                <br></br>
                <br></br>Design: We decided to use the molecular dynamics
                software GROMACS to compare stability metrics of
                SpyTag/SpyCatcher variants. In order to input the variants in
                GROMACS, we first used AlphaFold-Multimer to predict the 3D
                structure of each variant.
                <br></br>
                <br></br>Build: AlphaFold-Multimer takes amino acid sequences as
                inputs and generates multiple possible structures. We used pLDDT
                to determine the best structure.
                <br></br>
                <br></br>Test: We inputted the SpyTag/SpyCatcher 003 amino acid
                sequence into AlphaFold-Multimer, converted the output file to a
                pdb format, then verified the structure in PyMOL (Schrödinger,
                LLC, 2015).
                <br></br>
                <br></br>Learn: While AlphaFold Multimer modelled the correct
                secondary structure of SpyTag/SpyCatcher, with the expected
                β-sandwich domain (Li et al., 2014), it placed the atoms forming
                the covalent bond between SpyTag/SpyCatcher, the side-chain
                nitrogen of SpyCatcher’s lysine residue and the side-chain
                carbon of SpyTag’s aspartate residue, too far away from one
                another for that bond to feasibly be formed (about 19.2 Å). We
                also found that the N-terminal and C-terminal of SpyCatcher were
                disordered, but did not modify these extensively as both the
                N-terminal and C-terminal segments of SpyCatcher have been found
                to be dispensable for its interactions with SpyTag (Li et al.,
                2014).
                <br></br>
                <br></br>
                <b>Iteration 3</b>
                <br></br>
                <br></br>Design: We decided to use MODELLER to refine the
                AlphaFold-Multimer outputs by moving the SpyTag and SpyCatcher
                closer to one another and refining the disordered SpyCatcher
                N-terminal before inputting them into GROMACS.
                <br></br>
                <br></br>Build: We wrote a python script to run MODELLER,
                bringing the lysine and aspartate 1.3 Å from one another with a
                standard deviation of 0.1 Å. We had the program generate five
                possible models, then used DOPE to select the most stable one.
                <br></br>
                <br></br>Test: We took our AlphaFold-Multimer-generated
                structure of the original SpyTag/SpyCatcher 003 and ran our
                MODELLER scripts, then verified the distance between lysine’s
                nitrogen and aspartate’s carbon in PyMOL. This time, the
                distance was 1.4 Å, much closer to experimental values. We then
                ran a short GROMACS molecular dynamics script using this
                structure.
                <br></br>
                <br></br>Learn: In the simulation, we saw that even after
                repositioning, the SpyCatcher and SpyTag still drifted apart
                during equilibration, likely because the isopeptide bond was
                missing from the force field topology.
                <br></br>
                <br></br>
                <b>Iteration 4</b>
                <br></br>
                <br></br>Design: Before running the simulation, we manually
                edited the PDB file and force field topology files to explicitly
                define the isopeptide bond between SpyTag and SpyCatcher.
                <br></br>
                <br></br>Build: We generated a custom GROMACS topology that
                included two new residues representing lysine and aspartate as
                they exist when a bond is formed between them, then incorporated
                the bond between these two new residues, their position
                restraints, and corrected protonation states.
                <br></br>
                <br></br>Test: We ran the full GROMACS workflow on our newly
                refined SpyTag/SpyCatcher 003 structure: we first verified that
                the generated topology file included the isopeptide bond, then
                ran energy minimization, equilibration, and 10 ns production
                simulations and analyzed stability using RMSD.
                <br></br>
                <br></br>Learn: Initial simulations showed high RMSD
                fluctuations and separation between SpyTag and SpyCatcher,
                caused by the isopeptide bond not being correctly applied. After
                verifying bond formation visually in VMD and correcting the
                topology, RMSD stabilized and the complex remained structurally
                consistent throughout the simulation.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="Discussion" style={styles.headingContainer}>
            <h2 style={styles.heading}>Discussion</h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Limitations and assumptions">
            <div id="Limitations and assumptions">
              <p>
                <b>Optimizing protein fitness</b>
<<<<<<< HEAD
<br></br>
<br></br>ESM models are trained on sequences of natural proteins. SpyCatcher and SpyTag are both engineered, which limits the ability of our model to assess their fitness with the same accuracy as with natural proteins.
<br></br>
<br></br><b>Optimizing protein stability</b>
<br></br>
<br></br>Our thermodynamic stability database predominantly contained smaller protein sequences, making our model significantly more accurate at predicting ddG for smaller proteins. Although this is not a significant concern due to SpyCatcher and SpyTag being 113 and 16 amino acids respectively, this limits the applicability of our model to larger proteins. Moreover, our database predominantly contained single-point mutations, making our model more accurate at predicting the ddG caused by this type of mutation.
<br></br>
<br></br><b>Bayesian optimization</b>
<br></br>
<br></br>Bayesian optimization is only able to estimate the minimum of a function, and does not guarantee finding it. It is limited by:
<br></br>
<br></br>1. The number of sampling iterations: our limit in computational resources restricts the number of times we can sample our function.
<br></br>
<br></br>2. The assumptions of the Gaussian process in representing our function: the Gaussian process may misrepresent sharp / rugged areas of the protein fitness landscape.
<br></br>
<br></br>3. The optimization of the acquisition function: the Gaussian process may not always choose the best acquisition function to use, resulting in poor sampling choices.
<br></br>
<br></br><b>Validation</b>
<br></br>
<br></br>Classical force fields treat bonds as fixed harmonic springs and do not account for reaction mechanisms because of this an important limitation arises: classical MD simulations cannot model the formation or breaking of covalent bonds (González, 2011).
<br></br>
<br></br>In the case of SpyTag/SpyCatcher, the isopeptide bond between the two protein complexes must be manually added during preprocessing.
<br></br>
<br></br>While the AMBER99SB-ILDN force field is a strong choice, the ideal force field for our purposes would have been the AMBER19SB, due to it being able to work with both folded and intrinsically disordered protein regions, which SpyTag/SpyCatcher contains (Amber Development Team, 2025). Unfortunately, this force field is only available in the most recent versions of GROMACS, which we are unable to use due to our need to access GPU nodes, which are only available on older versions of GROMACS, taking precedence. We were modelling proteins for this project in a limited amount of time, so we needed GPU access to ensure we could finish all our simulations.

=======
                <br></br>
                <br></br>ESM models are trained on sequences of natural
                proteins. SpyCatcher and SpyTag are both engineered, which
                limits the ability of our model to assess their fitness with the
                same accuracy as with natural proteins.
                <br></br>
                <br></br>
                <b>Optimizing protein stability</b>
                <br></br>
                <br></br>Our thermodynamic stability database predominantly
                contained smaller protein sequences, making our model
                significantly more accurate at predicting ddG for smaller
                proteins. Although this is not a significant concern due to
                SpyCatcher and SpyTag being 113 and 16 amino acids respectively,
                this limits the applicability of our model to larger proteins.
                Moreover, our database predominantly contained single-point
                mutations, making our model more accurate at predicting the ddG
                caused by this type of mutation.
                <br></br>
                <br></br>
                <b>Bayesian optimization</b>
                <br></br>
                <br></br>Bayesian optimization is only able to estimate the
                minimum of a function, and does not guarantee finding it. It is
                limited by:
                <br></br>
                <br></br>The number of sampling iterations: our limit in
                computational resources restricts the number of times we can
                sample our function.
                <br></br>
                <br></br>The assumptions of the Gaussian process in representing
                our function: the Gaussian process may misrepresent sharp /
                rugged areas of the protein fitness landscape.
                <br></br>
                <br></br>The optimization of the acquisition function: the
                Gaussian process may not always choose the best acquisition
                function to use, resulting in poor sampling choices.
                <br></br>
                <br></br>
                <b>Validation</b>
                <br></br>
                <br></br>Classical force fields treat bonds as fixed harmonic
                springs and do not account for reaction mechanisms because of
                this an important limitation arises: classical MD simulations
                cannot model the formation or breaking of covalent bonds
                (González, 2011).
                <br></br>
                <br></br>In the case of SpyTag/SpyCatcher, the isopeptide bond
                between the two protein complexes must be manually added during
                preprocessing.
                <br></br>
                <br></br>While the AMBER99SB-ILDN force field is a strong
                choice, the ideal force field for our purposes would have been
                the AMBER19SB, due to it being able to work with both folded and
                intrinsically disordered protein regions, which
                SpyTag/SpyCatcher contains (Amber Development Team, 2025).
                Unfortunately, this force field is only available in the most
                recent versions of GROMACS, which we are unable to use due to
                our need to access GPU nodes, which are only available on older
                versions of GROMACS, taking precedence. We were modelling
                proteins for this project in a limited amount of time, so we
                needed GPU access to ensure we could finish all our simulations.
>>>>>>> feat/engineering-content-fill
              </p>
            </div>
          </DropdownSection>

          {/* Subheading using DropdownSection */}
          <DropdownSection title="Future extensions">
            <div id="Future extensions">
              <p>
<<<<<<< HEAD
CoheraTune is a highly exploratory model for protein redesign. We test a variety of mutation strategies, with different numbers and types of mutations (insertions, deletions and substitutions), as well as different methods of optimization (PPPL-first versus ddG-first). Due to limits in time and computational power, we were only able to generate one mutated protein for each mutation strategy.
<br></br>
<br></br>The model we are presenting is a strong proof of concept showing that our pipeline is a feasible alternative to early wet lab experimentation in the protein design process. However, the future of CoheraTune would necessarily involve generating a larger quantity of mutated proteins for each strategy, to allow for a more robust examination of the effect of different mutations. Lastly, although our model is capable of narrowing down the mutation and fitness search-space, wet-lab experimentation will eventually be required to validate our mutated proteins.            </p>
=======
                CoheraTune is a highly experimental model for protein redesign.
                We test a variety of mutation strategies, with different numbers
                and types of mutations, as well as different methods of
                optimization (PPPL-first versus ddG-first). However, due to
                limits in time and computational power, we were only able to
                generate one mutated protein for each mutation strategy. A
                future extension on this project would include generating a
                larger quantity of mutated proteins for each strategy, to allow
                for a more robust examination of how different mutations affect
                protein fitness and stability. Moreover, as beneficial mutations
                are very rare, this would increase the likelihood of improving
                fitness and stability.
              </p>
>>>>>>> feat/engineering-content-fill
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="References" style={styles.headingContainer}>
            <h2 style={styles.heading}>References</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            <br></br>
            Abraham, M., Alekseenko, A., Andrews, B., Basov, V., Bauer, P.,
            Bird, H., Briand, E., Brown, A., Doijade, M., Fiorin, G.,
            Fleischmann, S., Gorelov, S., Gouaillardet, G., Gray, A., Irrgang,
            E. M., Jalaypour, F., Johansson, P., Kutzner, C., Lazarski, G., …
            Lindahl, E. (2025). <i>GROMACS 2025.2 Manual</i>. <i>Zenodo.</i>{" "}
            https://doi.org/10.5281/zenodo.15387070. <br></br>
            <br></br>
            Ahmad, F. (2022). Protein stability [determination] problems.{" "}
            <i>Frontiers in Molecular Biosciences</i>, <i>9</i>, 880358.
            https://pmc.ncbi.nlm.nih.gov/articles/PMC9388781/. <br></br>
            <br></br>
            Aho, N., Buslaev, P., Jansen, A., Bauer, P., Groenhof, G., & Hess,
            B. (2022). Scalable Constant pH Molecular Dynamics in GROMACS.{" "}
            <i>Journal of Chemical Theory and Computation</i>, <i>18</i>(10).{" "}
            <br></br>
            <br></br>
            Amber Development Team. (2025, June 10). <i>
              Amber force fields
            </i>. <i>AmberMD.</i> https://ambermd.org/AmberModels.php. <br></br>
            <br></br>
            Bannwarth, C., Ehlert, S., & Grimme, S. (2019). GFN2-xTB—an accurate
            and broadly parametrized self-consistent tight-binding quantum
            chemical method with multipole electrostatics and density-dependent
            dispersion contributions.{" "}
            <i>Journal of Chemical Theory and Computation</i>, <i>15</i>(3),
            1652–1671. https://doi.org/10.1021/acs.jctc.8b01176. <br></br>
            <br></br>
            Beck, D. E., Wexner S. D., & Rafferty, J. F. (2019).{" "}
            <i>
              Gordon and Nivatvongs’ Principles and Practice of Surgery for the
              Colon, Rectum, and Anus.
            </i>{" "}
            <i>Thieme Publishers New York.</i> <br></br>
            <br></br>
            Bergh, C., Majdolhosseini, M., & Villa, A. (2024).{" "}
            <i>
              Molecular dynamics simulation of a small protein using GROMACS
            </i>{" "}
            [Documentation]. In <i>GROMACS 2024.4 tutorial.</i>{" "}
            https://tutorials.gromacs.org/docs/md-intro-tutorial.html. <br></br>
            <br></br>
            Best, R. B., Hummer, G., & Eaton, W. A. (2013). Native contacts
            determine protein folding mechanisms in atomistic simulations.{" "}
            <i>
              Proceedings of the National Academy of Sciences of the United
              States of America
            </i>
            , <i>110</i>(44), 17874–17879.
            https://doi.org/10.1073/pnas.1311599110. <br></br>
            <br></br>
            Bianchin de Oliveira, G. B., Pedrini, H., & Dias, Z. (2025). Scaling
            up ESM2 architectures for long protein sequences analysis: Long and
            quantized approaches. <i>arXiv.</i>{" "}
            https://doi.org/10.5753/bsb.2024.244804. <br></br>
            <br></br>
            Chen, S., Wang, J., Feng, X., Zhao, F. (2025). Algal–Bacterial
            Symbiotic Granular Sludge Technology in Wastewater Treatment: A
            Review on Advances and Future Prospects. <i>Water</i>, <i>17</i>
            (11), 1647. https://doi.org/10.3390/w17111647. <br></br>
            <br></br>
            Del Bene, V. E. (1990). Temperature. In H. K. Walker, W. D. Hall, &
            J. W. Hurst (Eds.),{" "}
            <i>
              Clinical methods: The history, physical, and laboratory
              examinations
            </i>{" "}
            (3rd ed., Chap. 218). <i>Butterworths.</i> <br></br>
            <br></br>
            Durham, E., Dorr, B., Woetzel, N., Staritzbichler, R., & Meiler, J.
            (2009). Solvent accessible surface area approximations for rapid and
            accurate protein structure prediction.{" "}
            <i>Journal of Molecular Modeling</i>, <i>15</i>(9), 1093–1108.
            https://doi.org/10.1007/s00894-009-0454-9. <br></br>
            <br></br>
            EMBL-EBI (2024). <i>pLDDT: Understanding local confidence.</i>{" "}
            <i>AlphaFold: A practical guide.</i>{" "}
            https://www.ebi.ac.uk/training/online/courses/alphafold/inputs-and-outputs/evaluating-alphafolds-predicted-structures-using-confidence-scores/plddt-understanding-local-confidence/.{" "}
            <br></br>
            <br></br>
            Evans, R., O’Neill, M., Pritzel, A., Antropova, N., Senior, A.,
            Green, T., Žídek, A., Bates, R., Blackwell, S., Yim, J.,
            Ronneberger, O., Bodenstein, S., Zielinski, M., Bridgland, A.,
            Potapenko, A., Cowie, A., Tunyasuvunakool, K., Jain, R., Clancy, E.,
            … Hassabis, D. (2021). Protein complex prediction with
            Alphafold-Multimer. <i>bioRxiv.</i>{" "}
            https://doi.org/10.1101/2021.10.04.463034. <br></br>
            <br></br>
            Frazier, P. I. (2018). <i>
              A tutorial on Bayesian optimization.
            </i>{" "}
            <i>arXiv.</i> https://arxiv.org/abs/1807.02811. <br></br>
            <br></br>
            González, M. A. (2011). Force fields and molecular dynamics
            simulations. <i>Collection SFN</i>, <i>12,</i> 169–200.
            https://doi.org/10.1051/sfn/201112009. <br></br>
            <br></br>
            GROMACS Development Team. (2018). <i>
              Non-bonded cut-off schemes.
            </i>{" "}
            <i>User guide.</i>{" "}
            https://manual.gromacs.org/2019/user-guide/cutoff-schemes.html.{" "}
            <br></br>
            <br></br>
            GROMACS Development Team. (2024). <i>About GROMACS.</i>{" "}
            https://www.gromacs.org/about.html. <br></br>
            <br></br>
            GROMACS Development Team. (2024).{" "}
            <i>Periodic boundary conditions</i> [Documentation]. In{" "}
            <i>GROMACS 2024.4 manual.</i>{" "}
            https://manual.gromacs.org/2024.4/reference-manual/algorithms/periodic-boundary-conditions.html.{" "}
            <br></br>
            <br></br>
            GROMACS Development Team. (2025).{" "}
            <i>gmx rmsf: root mean square fluctuation analysis</i>{" "}
            [Documentation]. In <i>GROMACS 2025.2 manual.</i>{" "}
            https://manual.gromacs.org/current/onlinehelp/gmx-rmsf.html.{" "}
            <br></br>
            <br></br>
            GROMACS Development Team. (2025).{" "}
            <i>Root mean square deviation (RMSD) analysis</i> [Documentation].
            In <i>GROMACS 2025.2 manual.</i>{" "}
            https://manual.gromacs.org/current/reference-manual/analysis/rmsd.html.{" "}
            <br></br>
            <br></br>
            Hollingsworth, S. A., & Dror, R. O. (2018). Molecular dynamics
            simulation for all. <i>Neuron</i>, <i>99</i>(6), 1129–1143.
            https://doi.org/10.1016/j.neuron.2018.08.011. <br></br>
            <br></br>
            Hou, C., Liu, D., Zafar, A., & Shen, Y. (2025). Understanding
            protein language model scaling on mutation effect prediction.{" "}
            <i>bioRxiv.</i> https://doi.org/10.1101/2025.04.25.650688. <br></br>
            <br></br>
            Hu, E. J., Shen, Y., Wallis, P., Allen-Zhu, Z., Li, Y., Wang, S.,
            Wang, L., & Chen, W. (2021). LoRA: Low-rank adaptation of large
            language models. <i>arXiv.</i>{" "}
            https://doi.org/10.48550/arXiv.2106.09685. <br></br>
            <br></br>
            Jansen, A., Aho, N., Groenhof, G., Buslaev, P., & Hess, B. (2024).
            phbuilder: A tool for efficiently setting up constant pH molecular
            dynamics simulations in GROMACS.{" "}
            <i>Journal of Chemical Information and Modeling</i>, <i>64</i>(3),
            567–574. https://doi.org/10.1021/acs.jcim.3c01313. <br></br>
            <br></br>
            Ji et al., Zhu, L., Wang, S., Liu, Y. (2021). Temperature-effect on
            the performance of non-aerated microalgal-bacterial granular sludge
            process in municipal wastewater treatment.{" "}
            <i>Journal of Environmental Management</i>, <i>282</i>, 111955.
            https://doi.org/10.1016/j.jenvman.2021.111955. <br></br>
            <br></br>
            Jumper, J., Evans, R., Pritzel, A., Green, T., Figurnov, M.,
            Ronneberger, O., Tunyasuvunakool, K., Bates, R., Žídek, A.,
            Potapenko, A., Bridgland, A., Meyer, C., Kohl, S. A., Ballard, A.
            J., Cowie, A., Romera-Paredes, B., Nikolov, S., Jain, R., Adler, J.,
            … Hassabis, D. (2021). Highly accurate protein structure prediction
            with alphafold. <i>Nature</i>, <i>596</i>(7873), 583–589.
            https://doi.org/10.1038/s41586-021-03819-2. <br></br>
            <br></br>
            Jurafsky, D., & Martin, J. H. (2025).{" "}
            <i>Speech and language processing</i> (3rd ed., Draft of January 12,
            2025). https://web.stanford.edu/~jurafsky/slp3/. <br></br>
            <br></br>
            Kantroo, P., Wagner, G. P., & Machta, B. B. (2024, July 9).{" "}
            <i>
              Pseudo‑perplexity in One Fell Swoop for protein fitness estimation
            </i>{" "}
            [Preprint]. <i>arXiv.</i> https://arxiv.org/abs/2407.07265.{" "}
            <br></br>
            <br></br>
            Karplus, M., & Petsko, G. (1990). Molecular dynamics simulations in
            biology. <i>Nature</i>, <i>347</i>(6294), 631–639.
            https://doi.org/10.1038/347631a0. <br></br>
            <br></br>
            Li, L., Fierer, J. O., Rapoport, T. A., & Howarth, M. (2013).
            Structural Analysis and Optimization of the Covalent Association
            between SpyCatcher and a Peptide Tag.
            https://doi.org/10.2210/pdb4MLI/pdb. <br></br>
            <br></br>
            Li, L., Fierer, J. O., Rapoport, T. A., & Howarth, M. (2014).
            Structural analysis and optimization of the covalent association
            between SpyCatcher and a peptide Tag.{" "}
            <i>Journal of Molecular Biology</i>, <i>426</i>(2), 309–317.
            https://doi.org/10.1016/j.jmb.2013.10.021. <br></br>
            <br></br>
            Li, Y., & Smolke, C. (2016). Engineering biosynthesis of the
            anticancer alkaloid noscapine in yeast. <i>Nature Communications</i>
            , <i>7</i>, 12137. https://doi.org/10.1038/ncomms12137. <br></br>
            <br></br>
            Li, Z., & Luo, Y. (2025). Rewiring protein sequence and structure
            generative models to enhance protein stability prediction.{" "}
            <i>bioRxiv: The preprint server for biology</i>, 2025.02.13.638154.{" "}
            <br></br>
            <br></br>
            Lin, T., Wang, Y., Liu, W., Qiu, X. (2022). A survey of
            transformers. <i>AI Open</i>, <i>3,</i> 111–132.
            https://www.sciencedirect.com/science/article/pii/S2666651022000146.{" "}
            <br></br>
            <br></br>
            Lin, Z., Akin, H., Rao, R., Hie, B., & Rives, A., <i>et al.</i>{" "}
            (2023). Evolutionary-scale prediction of atomic-level protein
            structure with a language model. <i>Science</i>, <i>379</i>(6637),
            1123–1130. https://doi.org/10.1126/science.ade2574. <br></br>
            <br></br>
            Lin, Z., Akin, H., Rao, R., Hie, B., Zhu, Z., Lu, W., dos Santos
            Costa, A., Fazel-Zarandi, M., Sercu, T., Candido, S., & Rives, A.
            (2022). Language models of protein sequences at the scale of
            evolution enable accurate structure prediction. <i>bioRxiv.</i>{" "}
            https://doi.org/10.1101/2022.07.20.500902. <br></br>
            <br></br>
            Lindorff‐Larsen, K., Piana, S., Palmo, K., Maragakis, P., Klepeis,
            J. L., Dror, R. O., & Shaw, D. E. (2010). Improved side‐chain
            torsion potentials for the AMBER ff99SB protein force field.{" "}
            <i>Proteins: Structure, Function, and Bioinformatics</i>, <i>78</i>
            (8), 1950–1958. https://doi.org/10.1002/prot.22711. <br></br>
            <br></br>
            Mirdita, M., Schütze, K., Moriwaki, Y., Heo, L., Ovchinnikov, S., &
            Steinegger, M. (2022). Colabfold: Making protein folding accessible
            to all. <i>Nature Methods</i>, <i>19</i>(6), 679–682.
            https://doi.org/10.1038/s41592-022-01488-1. <br></br>
            <br></br>
            Narendranath, N., & Power, R. (2005). Relationship between pH and
            medium dissolved solids in terms of growth and metabolism of{" "}
            <i>Lactobacilli</i> and <i>Saccharomyces cerevisiae</i> during
            ethanol production. <i>Applied and Environmental Microbiology</i>,{" "}
            <i>71</i>(5), 2239. https://doi.org/10.1128/AEM.71.5.2239-2243.2005.{" "}
            <br></br>
            <br></br>
            Reddington, S. C., & Howarth, M. (2015). Secrets of a covalent
            interaction for biomaterials and biotechnology: SpyTag and
            SpyCatcher. <i>Current Opinion in Chemical Biology</i>, <i>29</i>,
            94–99. https://doi.org/10.1016/j.cbpa.2015.10.002. <br></br>
            <br></br>
            Ruffolo, J. A., & Madani, A. (2024). Designing proteins with
            language models. <i>Nature Biotechnology</i>, <i>42</i>(2), 200–202.
            https://doi.org/10.1038/s41587-024-02123-4. <br></br>
            <br></br>
            Sajadi, F., & Rowley, C. (2018). Simulations of lipid bilayers using
            the CHARMM36 force field with the TIP3P-FB and TIP4P-FB water
            models. <i>PeerJ</i>, <i>6</i>:e5472.
            https://doi.org/10.7717/peerj.5472. <br></br>
            <br></br>
            Šali, A., & Blundell, T. L. (1993). Comparative protein modelling by
            satisfaction of spatial restraints.{" "}
            <i>Journal of Molecular Biology</i>, <i>234</i>(3), 779–815.
            https://doi.org/10.1006/jmbi.1993.1626. <br></br>
            <br></br>
            Savino, S., Desmet, T., & Franceus, J. (2022). Insertions and
            deletions in protein evolution and engineering.{" "}
            <i>Biotechnology Advances</i>, <i>60</i>, 108010.
            https://doi.org/10.1016/j.biotechadv.2022.108010. <br></br>
            <br></br>
            Savojardo, C., Manfredi, M., Martelli, P. L., & Casadio, R. (2025).
            DDGemb: Predicting protein stability change upon single- and
            multi-point variations with embeddings and deep learning.{" "}
            <i>Bioinformatics</i>, <i>41</i>(1), btaf019.
            https://academic.oup.com/bioinformatics/article/41/1/btaf019/7952013.{" "}
            <br></br>
            <br></br>
            Schmirler, R., Heinzinger, M., & Rost, B. (2024). Fine-tuning
            protein language models boosts predictions across diverse tasks.{" "}
            <i>Nature Communications</i>, <i>15</i>, 7407.
            https://doi.org/10.1038/s41467-024-51844-2. <br></br>
            <br></br>
            Schrödinger, LLC. (2015). <i>
              The PyMOL molecular graphics system
            </i>{" "}
            (Version 1.8) [Computer software]. https://www.pymol.org/. <br></br>
            <br></br>
            scikit-optimize contributors. (n.d.). <i>skopt.gp_minimize</i>{" "}
            (Version 0.8.1) [API documentation]. In{" "}
            <i>scikit-optimize documentation.</i>{" "}
            https://scikit-optimize.github.io/stable/modules/generated/skopt.gp_minimize.html.{" "}
            <br></br>
            <br></br>
            Steinegger, M., & Söding, J. (2017). MMseqs2 enables sensitive
            protein sequence searching for the analysis of massive data sets.{" "}
            <i>Nature Biotechnology</i>, <i>35</i>(11), 1026–1028.
            https://doi.org/10.1038/nbt.3988. <br></br>
            <br></br>
            Stourac, J., Dubrava, J., Musil, M., Horackova, J., Damborsky, J.,
            Mazurenko, S., & Bednar, D. (2021). FireProtDB: Database of manually
            curated protein stability data. <i>Nucleic Acids Research</i>,{" "}
            <i>49</i>(D1), D319–D324. https://doi.org/10.1093/nar/gkaa981.{" "}
            <br></br>
            <br></br>
            Tsuboyama, K., Dauparas, J., Chen, J., Laine, E., Mohseni Behbahani,
            Y., Weinstein, J. J., Mangan, N. M., Ovchinnikov, S., & Rocklin, G.
            J. (2023). Mega-scale experimental analysis of protein folding
            stability in biology and design. <i>Nature</i>, <i>620</i>, 434–444.
            https://www.nature.com/articles/s41586-023-06328-6#Abs1. <br></br>
            <br></br>
            Vega, C., & Abascal, J. L. F. (2011). Simulating water with rigid
            non-polarizable models: A general perspective.{" "}
            <i>Physical Chemistry Chemical Physics</i>, <i>13</i>(44), 19663.
            https://doi.org/10.1039/c1cp22168j. <br></br>
            <br></br>
            Wang, L., Li, X., Zhang, H., Wang, J., Jiang, D., Xue, Z., & Wang,
            Y. (2025, February 8).{" "}
            <i>
              A comprehensive review of protein language models
            </i> [Preprint]. <i>arXiv.</i>{" "}
            https://doi.org/10.48550/arXiv.2502.06881. <br></br>
            <br></br>
            Webb, B. (2005).{" "}
            <i>
              model.assess_dope() -- assess a model with the DOPE method.
            </i>{" "}
            <i>Sali Lab.</i>{" "}
            https://salilab.org/modeller/8v1/manual/node155.html. <br></br>
            <br></br>
            Wettig, A., Gao, T., Zhong, Z., & Chen, D. (2022). Should you mask
            15% in masked language modeling? <i>arXiv preprint</i>,
            arXiv:2202.08005. https://arxiv.org/abs/2202.08005. <br></br>
            <br></br>
            Wu, X., Li, H., Wang, M., Zhang, T., Li, J., Liu, Y. (2024).
            Resistance to salt stresses in cyanobacteria enhanced by redirection
            of hydrogen production and carbon flux in vivo.{" "}
            <i>Synthetic and Systems Biotechnology</i>, <i>9</i>(2), 849–857.
            https://doi.org/10.1016/j.synbio.2024.08.001. <br></br>
            <br></br>
            Xavier, J. S., Nguyen, T.-B., Karmarkar, M., Portelli, S., Rezende,
            P. M., Velloso, J. P. L., Ascher, D. B., & Pires, D. E. V. (2021).
            ThermoMutDB: A thermodynamic database for missense mutations.{" "}
            <i>Nucleic Acids Research</i>, <i>49</i>(D1), D475–D479.
            https://doi.org/10.1093/nar/gkaa925. <br></br>
            <br></br>
            Yang, Z., McClements, D. J., Li, C., Sang, S., Chen, L., Long, J.,
            Qiu, C., & Jin, Z. (2023). Targeted delivery of hydrogels in human
            gastrointestinal tract: A review. <i>Food Hydrocolloids</i>,{" "}
            <i>134</i>, 108013. https://doi.org/10.1016/j.foodhyd.2022.108013.{" "}
            <br></br>
            <br></br>
            Zakeri, B., Fierer, J. O., Celik, E., Chittock, E. C.,
            Schwarz-Linek, U., Moy, V. T., & Howarth, M. (2012). Peptide tag
            forming a rapid covalent bond to a protein, through engineering a
            bacterial adhesin.{" "}
            <i>Proceedings of the National Academy of Sciences</i>, <i>109</i>
            (12), E690–E697. https://doi.org/10.1073/pnas.1115485109. <br></br>
            <br></br>
          </p>
        </div>
      </div>
    </>
  );
}
