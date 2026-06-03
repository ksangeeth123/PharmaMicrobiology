const microbiologyQuestions = [
  {
    id: 1,
    category: "Medical Mycology",
    question: "Explain how the cellular membranes of fungi differ from those of humans and bacteria, and detail the mechanisms of action and selective toxicity of Amphotericin B and the Azole class of antifungals.",
    answer: `
      <p><strong>1. Membrane Sterol Differences:</strong></p>
      <ul>
        <li><strong>Fungi:</strong> The cytoplasmic membrane of fungi contains <strong>ergosterol</strong> as the primary sterol. Ergosterol regulates membrane fluidity and permeability, maintaining cell integrity.</li>
        <li><strong>Humans (Hosts):</strong> Human cell membranes contain <strong>cholesterol</strong> instead of ergosterol.</li>
        <li><strong>Bacteria:</strong> Bacterial cell membranes completely <strong>lack sterols</strong> (with the sole exception of the genus <em>Mycoplasma</em>).</li>
      </ul>

      <p><strong>2. Amphotericin B (and Nystatin) - Mechanism of Action:</strong></p>
      <p>Amphotericin B is a polyene antifungal that directly binds to ergosterol in the fungal cell membrane. Upon binding, it aggregates to form transmembrane pores or channels. This increases membrane permeability, leading to the rapid leakage of vital intracellular ions (primarily potassium, K⁺) and molecules, resulting in fungal cell death. Its selective toxicity relies on its much higher affinity for ergosterol than for host cholesterol, though binding to host cholesterol can still occur, explaining its significant clinical side effects (e.g., nephrotoxicity).</p>

      <p><strong>3. Azoles (e.g., Fluconazole, Ketoconazole, Itraconazole) - Mechanism of Action:</strong></p>
      <p>Azoles act by inhibiting the fungal enzyme <strong>lanosterol 14-alpha-demethylase</strong>, which is a cytochrome P450-dependent enzyme. This enzyme is crucial for converting lanosterol into ergosterol. The inhibition of this pathway leads to:
        <ul>
          <li>Depletion of ergosterol in the cell membrane, disrupting its structure and function.</li>
          <li>Accumulation of toxic methylated sterol precursors within the cell, which alters membrane permeability and halts fungal growth (fungistatic effect).</li>
        </ul>
      Their selective toxicity is based on their significantly higher binding affinity for fungal cytochrome P450 enzymes compared to human microsomal P450 enzymes.</p>
    `,
    tags: ["Cell Membrane", "Antifungals", "Amphotericin B", "Azoles", "Selective Toxicity"]
  },
  {
    id: 2,
    category: "Medical Mycology",
    question: "Discuss the unique biochemical composition of the fungal cell wall compared to bacteria, and explain why fungi are insensitive to beta-lactam antibiotics like penicillin. Describe the target and mechanism of action of Echinocandins.",
    answer: `
      <p><strong>1. Biochemical Composition:</strong></p>
      <ul>
        <li><strong>Fungal Cell Wall:</strong> Composed of complex polysaccharides, primarily <strong>chitin</strong> (a long-chain polymer of N-acetylglucosamine) and <strong>beta-glucans</strong> (polymers of D-glucose), along with mannan and glycoproteins. It lacks peptidoglycan entirely.</li>
        <li><strong>Bacterial Cell Wall:</strong> Composed of <strong>peptidoglycan</strong> (murein), which is a polymer of alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) cross-linked by short peptide chains.</li>
      </ul>

      <p><strong>2. Insensitivity to Penicillin:</strong></p>
      <p>Beta-lactam antibiotics (such as penicillin) specifically target the transpeptidase enzymes (penicillin-binding proteins) that cross-link the peptidoglycan layers in bacterial cell walls. Because fungi are eukaryotic organisms that do not synthesize peptidoglycan, the biochemical target of penicillin is completely absent. Therefore, antibacterial cell-wall inhibitors have no effect on fungi.</p>

      <p><strong>3. Echinocandins (e.g., Caspofungin, Micafungin) - Mechanism of Action:</strong></p>
      <p>Echinocandins are referred to as the "penicillins of the fungal world" because they target the fungal cell wall. They selectively inhibit the enzyme <strong>1,3-beta-glucan synthase</strong>. This enzyme is responsible for synthesizing 1,3-beta-glucan, which is the major structural polysaccharide that gives the fungal cell wall its strength and rigidity. Inhibition leads to osmotic instability, cell lysis, and death (fungicidal against <em>Candida</em>, fungistatic against <em>Aspergillus</em>). Since mammalian cells do not possess a cell wall or glucan synthase, echinocandins display outstanding selective toxicity with minimal side effects in humans.</p>
    `,
    tags: ["Cell Wall", "Chitin", "Glucan", "Echinocandins", "Penicillin Resistance"]
  },
  {
    id: 3,
    category: "Medical Mycology",
    question: "Describe the concept of thermal dimorphism in medically important fungi. Detail the morphological states at different temperatures and name at least three systemic pathogens that exhibit this property.",
    answer: `
      <p><strong>1. Concept of Thermal Dimorphism:</strong></p>
      <p>Thermal dimorphism is a specialized adaptational mechanism where a fungus changes its morphology (shape, structure, and metabolic state) in response to temperature alterations. This property is typical of several highly pathogenic systemic fungi and is directly tied to their virulence and ability to survive host defenses.</p>

      <p><strong>2. Morphological States:</strong></p>
      <ul>
        <li><strong>Environment / Room Temperature (25°C - 30°C):</strong> The fungus exists in the <strong>saprophytic mold (filamentous) phase</strong>. It grows as multicellular hyphae, forming a mycelium, and reproduces by producing infectious asexual spores (conidia).</li>
        <li><strong>Host Tissue / Body Temperature (37°C):</strong> Once inhaled or inoculated into host tissue, the elevated temperature triggers a transformation into the <strong>parasitic yeast (unicellular) phase</strong>. In this phase, the cells are spherical or oval, reproduce by budding, and adapt metabolically to survive inside host tissues (often within macrophages).</li>
      </ul>

      <p><strong>3. Medically Important Dimorphic Pathogens:</strong></p>
      <ol>
        <li><strong><em>Histoplasma capsulatum</em>:</strong> Causative agent of Histoplasmosis. Inhaled from soil enriched with bird or bat droppings. Inside the lungs, spores germinate into small budding yeasts that are phagocytosed by macrophages.</li>
        <li><strong><em>Coccidioides immitis</em>:</strong> Causes Coccidioidomycosis (Valley Fever). Endemic to arid regions. The mold forms arthrospores which, when inhaled, transform into large, thick-walled spherules filled with endospores inside human lung tissue.</li>
        <li><strong><em>Blastomyces dermatitidis</em>:</strong> Causes Blastomycosis. Endemic to moist soils. In host tissues, it presents as large, thick-walled yeasts with broad-based budding.</li>
        <li><strong><em>Paracoccidioides brasiliensis</em>:</strong> Causes Paracoccidioidomycosis. Characterized in the yeast phase by a "pilot's wheel" appearance under the microscope due to multiple buds.</li>
      </ol>
    `,
    tags: ["Thermal Dimorphism", "Yeast Phase", "Mold Phase", "Histoplasma", "Systemic Pathogens"]
  },
  {
    id: 4,
    category: "Medical Mycology",
    question: "Provide a structured classification of human fungal infections (mycoses) based on tissue invasion levels, giving specific examples of pathogens and disease entities for each class.",
    answer: `
      <p>Human mycoses are clinically classified into four primary groups based on the level of tissue penetration and the mode of entry into the host:</p>
      
      <table class="study-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Description & Characteristics</th>
            <th>Key Pathogens</th>
            <th>Clinical Conditions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Superficial / Cutaneous</strong></td>
            <td>Infections restricted to the dead, keratinized layers of the skin, hair, and nails. Living tissue is not invaded, but metabolites induce host inflammatory/allergic responses. Pathogens are keratinophilic (produce keratinase).</td>
            <td>Dermatophytes (<em>Trichophyton</em>, <em>Microsporum</em>, <em>Epidermophyton</em>), <em>Malassezia furfur</em></td>
            <td>Tinea / Ringworm (e.g., Tinea pedis/athlete's foot, Tinea capitis/scalp ringworm), Pityriasis versicolor.</td>
          </tr>
          <tr>
            <td><strong>Subcutaneous</strong></td>
            <td>Infections of the dermis, subcutaneous tissues, and adjacent bones. Usually result from traumatic inoculation of soil saprophytes via thorns or splinters. Chronic, localized, and highly destructive.</td>
            <td><em>Sporothrix schenckii</em>, <em>Madurella grisea</em>, <em>Cladophialophora</em></td>
            <td>Sporotrichosis (rose gardener's disease), Mycetoma (fungal tumor with draining sinuses), Chromoblastomycosis.</td>
          </tr>
          <tr>
            <td><strong>Systemic (True Pathogens)</strong></td>
            <td>Infections initiating in the lungs through inhalation of airborne spores, subsequently disseminating to internal organs. Caused by thermally dimorphic fungi that can infect healthy, immunocompetent individuals.</td>
            <td><em>Histoplasma capsulatum</em>, <em>Coccidioides immitis</em>, <em>Blastomyces dermatitidis</em></td>
            <td>Histoplasmosis, Coccidioidomycosis, Blastomycosis (often presents as chronic pulmonary or disseminated granulomatous disease).</td>
          </tr>
          <tr>
            <td><strong>Opportunistic</strong></td>
            <td>Infections occurring almost exclusively in immunocompetent compromised hosts (e.g., AIDS, chemotherapy, transplant, prolonged antibiotics). Fungi have very low inherent virulence but take advantage of failing host defenses.</td>
            <td><em>Candida albicans</em>, <em>Aspergillus fumigatus</em>, <em>Cryptococcus neoformans</em>, <em>Pneumocystis jiroveci</em>, <em>Rhizopus</em></td>
            <td>Systemic Candidiasis / Oral Thrush, Invasive Aspergillosis, Cryptococcal Meningitis, Pneumocystis Pneumonia (PCP), Mucormycosis.</td>
          </tr>
        </tbody>
      </table>
    `,
    tags: ["Mycoses Classification", "Superficial", "Subcutaneous", "Systemic", "Opportunistic"]
  },
  {
    id: 5,
    category: "Medical Mycology",
    question: "Outline the laboratory methods used to diagnose and identify fungal infections. Detail the utility of KOH smears, teased mounts, and cellotape mounts.",
    answer: `
      <p>Fungal diagnosis relies heavily on a combination of culture morphology and microscopic examination due to the distinct physical structures of molds and yeasts:</p>

      <p><strong>1. Direct Examination / KOH Smear:</strong></p>
      <p>Clinical specimens (skin scrapings, hair, nail clippings) are mixed with a 10%-20% <strong>Potassium Hydroxide (KOH)</strong> solution on a slide. KOH digests host cellular debris, keratin, and proteins without damaging the alkali-resistant fungal cell walls (which are reinforced with chitin). This clears the background, allowing the examiner to visualize hyphae, budding yeasts, or arthrospores under a light microscope.</p>

      <p><strong>2. Slide Preparations for Microscopy:</strong></p>
      <ul>
        <li><strong>Teased Mount:</strong> A small portion of a fungal colony is removed from the agar using inoculating needles, placed in a drop of mounting fluid (typically Lactophenol Cotton Blue, which kills, preserves, and stains the chitin blue), and teased apart to separate the hyphae. <em>Drawback:</em> The teasing process often disrupts the delicate sporing arrangements, making genus identification difficult.</li>
        <li><strong>Cellotape (Adhesive Tape) Mount:</strong> A piece of clear adhesive tape is gently pressed against the surface of the mold colony. The tape collects the aerial hyphae and intact reproductive structures (conidiophores, conidia) in their natural orientation. The tape is then adhered to a slide containing a drop of Lactophenol Cotton Blue for microscopic viewing.</li>
      </ul>

      <p><strong>3. Culture and Histology:</strong></p>
      <ul>
        <li><strong>Sabouraud Dextrose Agar (SDA):</strong> The gold-standard selective medium for fungi. It has a low pH (~5.6) and high dextrose concentration, which discourages bacterial growth while promoting fungal growth. Colony appearance (colour, texture—velvety, powdery, cottony—and growth rate) is recorded.</li>
        <li><strong>Histological Stains:</strong> Staining tissue sections with <strong>Hematoxylin & Eosin (H&E)</strong> and specialized stains like <strong>Gomori Methenamine Silver (GMS)</strong> or Periodic Acid-Schiff (PAS) is essential for detecting deep tissue invasion and distinguishing septate from aseptate hyphae.</li>
      </ul>
    `,
    tags: ["Diagnosis", "KOH Smear", "Teased Mount", "Cellotape Mount", "SDA Agar"]
  },
  {
    id: 6,
    category: "Virology I",
    question: "Differentiate viruses from cellular microorganisms based on cellular organization, genome composition, metabolic activity, and susceptibility to therapeutics.",
    answer: `
      <p>Viruses represent a unique class of infectious agents that occupy a distinct biological niche compared to bacteria, fungi, and protozoa:</p>

      <table class="study-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Viruses</th>
            <th>Cellular Microorganisms (e.g., Bacteria)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Cellular Organization</strong></td>
            <td><strong>Acellular (Non-cellular).</strong> Lack cytoplasm, organelles, and a true cell membrane. Consist simply of a nucleic acid core enclosed within a protein coat (capsid), and sometimes a lipid envelope.</td>
            <td><strong>Cellular.</strong> Prokaryotic (bacteria) or Eukaryotic (fungi/protozoa) structure with cytoplasm, ribosomes, metabolic machinery, and active cell membranes.</td>
          </tr>
          <tr>
            <td><strong>Nucleic Acid Content</strong></td>
            <td>Contain <strong>either DNA or RNA</strong> as their genetic material, never both simultaneously. Genomes can be single-stranded or double-stranded, linear or circular, segmented or non-segmented.</td>
            <td>Contain <strong>both DNA and RNA</strong>. DNA serves as the double-stranded genome, while RNA is synthesized as messenger, transfer, and ribosomal variants.</td>
          </tr>
          <tr>
            <td><strong>Metabolic Activity</strong></td>
            <td><strong>Metabolically Inert.</strong> Do not generate energy (no ATP synthesis) and lack ribosomes for protein synthesis. They are obligate intracellular parasites dependent on host machinery.</td>
            <td><strong>Metabolically Active.</strong> Capable of independent protein synthesis, DNA replication, and energy production (cellular respiration or fermentation).</td>
          </tr>
          <tr>
            <td><strong>Reproduction Mode</strong></td>
            <td>Replicate via **assembly** of pre-synthesized viral components within the host cell, rather than binary fission or cell division.</td>
            <td>Reproduce by binary fission (bacteria), budding/spores (fungi), or mitosis (protozoa).</td>
          </tr>
          <tr>
            <td><strong>Therapeutic Susceptibility</strong></td>
            <td>Insensitive to antibacterial antibiotics. Sensitive to **interferons** (host glycoproteins that inhibit viral translation) and specific antiviral agents.</td>
            <td>Sensitive to specific classes of antibacterial, antifungal, or antiparasitic antibiotics. Insensitive to interferons.</td>
          </tr>
        </tbody>
      </table>
    `,
    tags: ["Virology Introduction", "Virus vs Bacteria", "Acellular", "Obligate Parasite", "Interferon"]
  },
  {
    id: 7,
    category: "Virology I",
    question: "Compare and contrast enveloped viruses with naked (non-enveloped) viruses in terms of structure, environmental stability, transmission, and host exit.",
    answer: `
      <p>The presence or absence of a lipid envelope is one of the most important structural determinants of a virus's biological behavior, transmission routes, and clinical characteristics:</p>

      <p><strong>1. Enveloped Viruses:</strong></p>
      <ul>
        <li><strong>Structure:</strong> The nucleocapsid (nucleic acid + protein capsid) is surrounded by an outer lipoprotein membrane. The lipids are derived from host cell membranes (plasma, nuclear, or ER membrane) during exit, while the embedded glycoproteins (spikes) are viral-encoded.</li>
        <li><strong>Stability:</strong> <strong>Less stable / fragile.</strong> The lipid envelope is highly susceptible to heat, drying, acid, detergents, and alcohol. If the envelope is disrupted, the virus loses its infectivity because the glycoproteins required for binding host receptors are damaged.</li>
        <li><strong>Transmission:</strong> Must remain wet. Transmitted primarily via <strong>direct contact</strong>, blood, sexual fluids, respiratory droplets, or animal bites (e.g., HIV, Influenza, Herpes, Rabies, Coronaviruses). They cannot survive the acidic gastric environment of the gut.</li>
        <li><strong>Cell Exit:</strong> Typically exit the host cell by <strong>budding</strong> through the cell membrane, which preserves host cell integrity for a period.</li>
      </ul>

      <p><strong>2. Naked (Non-enveloped) Viruses:</strong></p>
      <ul>
        <li><strong>Structure:</strong> Consist solely of the nucleocapsid (nucleic acid + capsid). Protein structures on the capsid surface bind directly to host cell receptors.</li>
        <li><strong>Stability:</strong> <strong>Highly stable.</strong> Resistant to heat, drying, acids (including gastric acid and bile), and mild detergents. They can persist on environmental surfaces (fomites) for extended periods.</li>
        <li><strong>Transmission:</strong> Easily transmitted via **indirect routes** such as the <strong>fecal-oral route</strong>, contaminated food and water, and dust (e.g., Poliovirus, Hepatitis A, Rotavirus, Adenovirus).</li>
        <li><strong>Cell Exit:</strong> Usually exit the host cell by **lysis** (rupturing and killing the host cell to release progeny).</li>
      </ul>
    `,
    tags: ["Enveloped Virus", "Naked Virus", "Budding", "Lysis", "Fecal-Oral Transmission"]
  },
  {
    id: 8,
    category: "Virology I",
    question: "Detail the Baltimore Classification system for viruses. Outline the seven genomic classes, their replication pathways, and provide a clinical example of each.",
    answer: `
      <p>Proposed by Nobel laureate David Baltimore in 1971, the <strong>Baltimore Classification</strong> groups viruses based on their genome type and the pathway they use to generate messenger RNA (mRNA) for translation by host ribosomes. Because host ribosomes can only translate positive-sense single-stranded RNA (+ssRNA), all viruses must navigate their genomes to this common intermediate:</p>

      <table class="study-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Genome Type</th>
            <th>mRNA Synthesis Pathway</th>
            <th>Key Example Family / Virus</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Class I</strong></td>
            <td>Double-stranded DNA (dsDNA)</td>
            <td>Uses host or viral DNA-dependent RNA polymerase to transcribe dsDNA directly into mRNA. Replication occurs in the nucleus (except Poxviruses).</td>
            <td><em>Adenoviridae</em> (Adenovirus), <em>Herpesviridae</em> (HSV, VZV), <em>Poxviridae</em> (Smallpox)</td>
          </tr>
          <tr>
            <td><strong>Class II</strong></td>
            <td>Single-stranded DNA (ssDNA)</td>
            <td>Synthesizes a complementary DNA strand to form a dsDNA intermediate, which is then transcribed into mRNA.</td>
            <td><em>Parvoviridae</em> (Parvovirus B19)</td>
          </tr>
          <tr>
            <td><strong>Class III</strong></td>
            <td>Double-stranded RNA (dsRNA)</td>
            <td>The segmented dsRNA is transcribed into mRNA using a viral-encoded RNA-dependent RNA polymerase (RdRp) carried within the virion.</td>
            <td><em>Reoviridae</em> (Rotavirus)</td>
          </tr>
          <tr>
            <td><strong>Class IV</strong></td>
            <td>Positive-sense single-stranded RNA (+ssRNA)</td>
            <td>The viral RNA is identical to host mRNA and can be **directly translated** by host ribosomes into proteins upon entering the cell.</td>
            <td><em>Picornaviridae</em> (Polio, HAV), <em>Flaviviridae</em> (Dengue, HCV), <em>Togaviridae</em> (Rubella)</td>
          </tr>
          <tr>
            <td><strong>Class V</strong></td>
            <td>Negative-sense single-stranded RNA (-ssRNA)</td>
            <td>The genome is complementary to mRNA and cannot be translated directly. The virus must package an **RNA-dependent RNA polymerase (RdRp)** in its virion to transcribe the negative strand into a positive mRNA strand.</td>
            <td><em>Orthomyxoviridae</em> (Influenza), <em>Rhabdoviridae</em> (Rabies), <em>Paramyxoviridae</em> (Measles, Mumps)</td>
          </tr>
          <tr>
            <td><strong>Class VI</strong></td>
            <td>Single-stranded RNA with a DNA intermediate (ssRNA-RT)</td>
            <td>Uses a viral-encoded <strong>Reverse Transcriptase (RT)</strong> to copy its +ssRNA genome into a complementary dsDNA intermediate. This dsDNA integrates into the host genome (provirus) and is transcribed into mRNA.</td>
            <td><em>Retroviridae</em> (HIV-1, HIV-2)</td>
          </tr>
          <tr>
            <td><strong>Class VII</strong></td>
            <td>Double-stranded DNA with an RNA intermediate (dsDNA-RT)</td>
            <td>The gapped dsDNA is filled in, transcribed into a pre-genomic RNA intermediate, which is then reverse-transcribed by a viral polymerase back into dsDNA during virion assembly.</td>
            <td><em>Hepadnaviridae</em> (Hepatitis B virus)</td>
          </tr>
        </tbody>
      </table>
    `,
    tags: ["Baltimore Classification", "mRNA Synthesis", "Reverse Transcriptase", "RNA-Dependent RNA Polymerase", "Genomes"]
  },
  {
    id: 9,
    category: "Virology I",
    question: "Detail the steps of the viral replication cycle, from adsorption to release, highlighting structural interactions.",
    answer: `
      <p>The replicative cycle of viruses is a multi-step sequence that hijacks host cellular processes to produce progeny virions:</p>

      <ol>
        <li><strong>Adsorption (Attachment):</strong>
          <p>The initial interaction between viral surface proteins (glycoprotein spikes on enveloped viruses, or capsid surface proteins on naked viruses) and specific host cell surface receptors. This receptor-ligand interaction is highly specific and determines the **host range** (species specificity) and **tissue tropism** (organ specificity) of the virus. For example, HIV binds to CD4 molecules on helper T cells, while Influenza binds to sialic acid residues on respiratory epithelial cells.</p>
        </li>
        <li><strong>Penetration (Entry):</strong>
          <p>The virus crosses the host cell membrane. This occurs via two main mechanisms:</p>
          <ul>
            <li><strong>Membrane Fusion:</strong> Enveloped viruses bind, and their lipid envelope fuses directly with the host plasma membrane, releasing the nucleocapsid directly into the cytosol.</li>
            <li><strong>Receptor-Mediated Endocytosis:</strong> Both naked and enveloped viruses can be engulfed in a host cell vesicle (endosome). Enveloped viruses then fuse with the endosomal membrane to release their cores.</li>
          </ul>
        </li>
        <li><strong>Uncoating:</strong>
          <p>The physical separation of the viral nucleic acid from its protective protein capsid. This is mediated by cellular or lysosomal enzymes within the cytosol or endosome, leaving the bare viral genome exposed and ready for replication.</p>
        </li>
        <li><strong>Macromolecular Synthesis (Replication & Translation):</strong>
          <p>The virus halts host cell protein synthesis and directs the host machinery to synthesize viral components:</p>
          <ul>
            <li><strong>Transcription:</strong> Generation of viral mRNA (varies by Baltimore class).</li>
            <li><strong>Translation:</strong> Ribosomes translate mRNA into structural proteins (capsomeres) and functional proteins (early enzymes like polymerases).</li>
            <li><strong>Replication:</strong> The parental genome acts as a template to synthesize new viral genomes.</li>
          </ul>
        </li>
        <li><strong>Assembly (Maturation):</strong>
          <p>The newly synthesized viral genomes and capsid proteins associate to form new nucleocapsids. This occurs in specific cellular compartments (e.g., nucleus for Herpes, cytoplasm for Polio).</p>
        </li>
        <li><strong>Release:</strong>
          <p>Progeny virions exit the host cell:</p>
          <ul>
            <li><strong>Lysis:</strong> Naked viruses accumulate until the cell ruptures, causing cell death (typical of poliovirus).</li>
            <li><strong>Budding:</strong> Enveloped viruses push through altered regions of host cell membranes (plasma membrane, nuclear envelope, or ER), acquiring their envelope as they exit (typical of influenza and HIV).</li>
          </ul>
        </li>
      </ol>
    `,
    tags: ["Replication Cycle", "Adsorption", "Penetration", "Uncoating", "Budding vs Lysis"]
  },
  {
    id: 10,
    category: "Virology I",
    question: "Explain the differences between direct viral cytopathic effects and immunopathogenesis. Provide clinical examples of each.",
    answer: `
      <p>The clinical signs and symptoms of viral diseases are not always caused by the virus killing cells directly. Pathology is broadly divided into two mechanisms:</p>

      <p><strong>1. Direct Cytopathic Effects (CPE):</strong></p>
      <p>Pathology results from **direct cellular damage, death, or loss of function** caused by the viral replication cycle. Cells are destroyed when macromolecular synthesis is shut down, when viral proteins build up to toxic levels, or when the cell lyses during viral release.
        <ul>
          <li><em>Example:</em> <strong>Poliovirus</strong> infects and replicates within the motor neurons of the anterior horn of the spinal cord. The rapid replication and lytic release of the virus kills the neurons directly. Because neurons cannot regenerate, this results in permanent flaccid paralysis (loss of function).</li>
          <li><em>Example:</em> <strong>Rotavirus</strong> infects and kills mature enterocytes of the intestinal villi, resulting in brush border destruction and acute diarrheal malabsorption.</li>
        </ul>
      </p>

      <p><strong>2. Immunopathogenesis:</strong></p>
      <p>The symptoms of disease are **caused by the host's own immune system** attempting to eliminate the virus, rather than by viral replication itself. The host's inflammatory response, cytokine release, and cellular immune response (CD8⁺ Cytotoxic T lymphocytes) destroy infected host tissues.
        <ul>
          <li><em>Example:</em> <strong>Hepatitis B Virus (HBV)</strong>. Hepatocytes infected with HBV are not damaged by the virus itself; the virus replicates slowly and buds without killing the cell. However, cytotoxic T lymphocytes (CTLs) recognize viral antigens displayed on the hepatocyte surface (via MHC Class I) and destroy the cells. This cell death leads to hepatitis, jaundice, and long-term cirrhosis. If the immune response is weak, fewer cells are destroyed, but the virus is not cleared, leading to a chronic carrier state.</li>
          <li><em>Example:</em> **Cytokine Storms** in severe influenza or COVID-19, where hyper-activation of the innate immune response leads to alveolar damage and acute respiratory distress syndrome (ARDS).</li>
        </ul>
      </p>
    `,
    tags: ["Pathogenesis", "Cytopathic Effect", "Immunopathogenesis", "Poliovirus", "Hepatitis B"]
  },
  {
    id: 11,
    category: "Virology II",
    question: "Differentiate between the subviral entities: Viroids, Virusoids, and Prions, comparing their structural features and clinical importance.",
    answer: `
      <p>Subviral agents are infectious particles that are smaller and simpler than conventional viruses, lacking standard capsid/envelope structures or complete genomes:</p>

      <table class="study-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Viroids</th>
            <th>Virusoids (Satellite RNAs)</th>
            <th>Prions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Biochemical Composition</strong></td>
            <td>Consist <strong>solely of a single molecule of circular RNA</strong>. They have no protein coat (naked RNA) and no envelope.</td>
            <td>Consist of a **single molecule of circular RNA** enclosed within a protein coat, but the coat is borrowed.</td>
            <td>Consist <strong>entirely of protein</strong>. They contain <strong>no nucleic acid (no DNA or RNA)</strong>.</td>
          </tr>
          <tr>
            <td><strong>Protein Coding Capacity</strong></td>
            <td><strong>No.</strong> The RNA is very small (~246-467 nucleotides) and does not code for any proteins. They replicate using host cell RNA polymerases.</td>
            <td><strong>No.</strong> The RNA does not code for structural proteins. They rely on host replication and helper virus enzymes.</td>
            <td><strong>No.</strong> Prions are misfolded cellular proteins ($\text{PrP}^{\text{Sc}}$) that propagate by template-directed refolding of normal proteins ($\text{PrP}^{\text{C}}$).</td>
          </tr>
          <tr>
            <td><strong>Dependency</strong></td>
            <td>Replicate independently using host cell enzymes.</td>
            <td>**Dependent.** Require that the host cell be co-infected with a specific <strong>"helper" virus</strong> to provide the replication machinery and capsid packaging.</td>
            <td>Replicate by converting normal host cellular proteins into the pathological misfolded conformation.</td>
          </tr>
          <tr>
            <td><strong>Host Range</strong></td>
            <td>Primarily **plants** (cause agricultural diseases like potato spindle tuber). No human disease is linked to viroids.</td>
            <td>Primarily **plants**. However, a human analogue is **Hepatitis D (Delta) virus**, which is a defective agent requiring Hepatitis B as its helper.</td>
            <td>**Humans and Animals**. Cause neurodegenerative diseases.</td>
          </tr>
          <tr>
            <td><strong>Clinical Conditions</strong></td>
            <td>Coconut cadang-cadang, potato spindle tuber.</td>
            <td>Agricultural crop infections; Hepatitis D (co-infection with HBV).</td>
            <td>**Transmissible Spongiform Encephalopathies (TSEs):** Creutzfeldt-Jakob Disease (CJD), Kuru in humans; Bovine Spongiform Encephalopathy (BSE/Mad Cow) in cattle; Scrapie in sheep.</td>
          </tr>
        </tbody>
      </table>
    `,
    tags: ["Subviral Agents", "Viroids", "Virusoids", "Prions", "TSEs", "CJD"]
  },
  {
    id: 12,
    category: "Virology II",
    question: "Describe the structure of the Influenza virus, and detail the mechanisms of antigenic drift and antigenic shift.",
    answer: `
      <p><strong>1. Influenza Virus Structure:</strong></p>
      <p>Influenza belongs to the family <em>Orthomyxoviridae</em>. Key features include:
        <ul>
          <li><strong>Genome:</strong> Single-stranded, negative-sense segmented RNA. Influenza A and B contain <strong>8 segments</strong>, while Influenza C has 7. Segmented genomes allow for genetic reassortment.</li>
          <li><strong>Envelope:</strong> Lipoprotein membrane acquired from host cell budding.</li>
          <li><strong>Surface Glycoproteins:</strong>
            <ul>
              <li><strong>Hemagglutinin (HA):</strong> A trimeric spike protein that binds to sialic acid receptors on host respiratory cells, mediating adsorption and entry. Target of neutralizing antibodies.</li>
              <li><strong>Neuraminidase (NA):</strong> An enzyme spike that cleaves sialic acid residues, allowing newly assembled virions to release from the host cell surface and prevent auto-aggregation.</li>
            </ul>
          </li>
          <li><strong>Matrix Proteins (M1 and M2):</strong> M1 forms a shell beneath the envelope, providing structural support. M2 is an ion channel required for uncoating.</li>
        </ul>
      </p>

      <p><strong>2. Antigenic Drift vs. Antigenic Shift:</strong></p>
      <ul>
        <li><strong>Antigenic Drift (Minor Variation):</strong>
          <p>Occurs due to the accumulation of **point mutations** in the genes encoding HA and NA. This is driven by the high error rate of the viral RNA-dependent RNA polymerase (which lacks proofreading). Over time, these mutations change the antigenic epitopes of HA and NA, allowing the virus to evade neutralizing antibodies in previously immune hosts. Antigenic drift occurs in <strong>Influenza A, B, and C</strong> and is responsible for seasonal epidemics, necessitating annual vaccine updates.</p>
        </li>
        <li><strong>Antigenic Shift (Major Variation):</strong>
          <p>Occurs through **genetic reassortment**. When a single host cell (typically in pigs or birds) is co-infected with two different strains of Influenza A, the packaging of the 8 RNA segments during assembly can mix. This results in a new progeny virus containing a completely novel HA or NA segment. Because the human population has no pre-existing immunity to this new subtype, antigenic shift can lead to **worldwide pandemics** (e.g., 1918 Spanish Flu, 2009 H1N1 Swine Flu). It occurs <strong>only in Influenza A</strong> because it infects a wide animal reservoir (birds, pigs, horses), whereas Influenza B is primarily restricted to humans.</p>
        </li>
      </ul>
    `,
    tags: ["Influenza", "Antigenic Drift", "Antigenic Shift", "Hemagglutinin", "Neuraminidase"]
  },
  {
    id: 13,
    category: "Virology II",
    question: "Compare the clinical characteristics, transmission, and complications of Measles, Mumps, and Rubella. Explain Congenital Rubella Syndrome.",
    answer: `
      <p>Measles, Mumps, and Rubella are highly contagious childhood infections prevented by the combined live-attenuated **MMR vaccine**:</p>

      <table class="study-table">
        <thead>
          <tr>
            <th>Virus / Disease</th>
            <th>Family & Genus</th>
            <th>Primary Transmission</th>
            <th>Clinical Manifestations</th>
            <th>Major Complications</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Measles (Sarampa)</strong></td>
            <td><em>Paramyxoviridae</em><br>Gen: <em>Morbillivirus</em></td>
            <td>Inhalation of respiratory droplets (highly contagious).</td>
            <td>Flu-like prodrome, high fever, cough, runny nose, watery red eyes. **Koplik's spots** (red spots with bluish-white centers inside the cheek), followed by a spreading maculopapular rash.</td>
            <td>Otitis media, primary giant cell pneumonia, post-measles encephalitis. Late fatal complication: **Sub-acute Sclerosing Panencephalitis (SSPE)**, a slow brain inflammation occurring years later.</td>
          </tr>
          <tr>
            <td><strong>Mumps</strong></td>
            <td><em>Paramyxoviridae</em><br>Gen: <em>Paramyxovirus</em></td>
            <td>Respiratory droplets and direct contact with saliva.</td>
            <td>Fever, headache, muscle aches, and characteristic bilateral or unilateral swelling of the salivary glands (**parotitis**), making eating and swallowing painful.</td>
            <td>Orchitis (testicular inflammation, which can lead to sterility in post-pubertal males), oophoritis, aseptic meningitis, pancreatitis.</td>
          </tr>
          <tr>
            <td><strong>Rubella (German Measles)</strong></td>
            <td><em>Togaviridae</em><br>Gen: <em>Rubivirus</em></td>
            <td>Inhalation of aerosols / respiratory droplets.</td>
            <td>Mild fever, lymphadenopathy (swelling of suboccipital and postauricular lymph nodes), and a light macular rash. Mild in children, but severe in pregnancy.</td>
            <td>Arthralgia/arthritis in adult females. Primary concern is transplacental transmission to the fetus leading to **Congenital Rubella Syndrome (CRS)**.</td>
          </tr>
        </tbody>
      </table>

      <p><strong>Congenital Rubella Syndrome (CRS):</strong></p>
      <p>If a non-immune pregnant woman contracts Rubella during her <strong>first trimester</strong>, the virus crosses the placenta and infects the developing fetus. The virus disrupts fetal cell division and organogenesis. CRS presents with a classic triad of birth defects:
        <ul>
          <li><strong>Ocular Defects:</strong> Cataracts, microphthalmia, glaucoma.</li>
          <li><strong>Cardiac Defects:</strong> Patent Ductus Arteriosus (PDA) where a major fetal blood vessel fails to close after birth, pulmonary artery stenosis.</li>
          <li><strong>Central Nervous System / Sensory:</strong> Sensorineural **deafness** (most common), microcephaly (abnormally small head), intellectual disability.</li>
        </ul>
      To prevent CRS, females of childbearing age who did not receive the MMR vaccine in childhood are prioritized for immunization.</p>
    `,
    tags: ["MMR", "Measles", "Koplik's Spots", "Rubella", "Congenital Rubella Syndrome", "Mumps"]
  },
  {
    id: 14,
    category: "Virology II",
    question: "Compare the structure and pathogenesis of Adenoviruses and Coronaviruses, detailing the clinical progression of severe COVID-19.",
    answer: `
      <p><strong>1. Structural Comparison:</strong></p>
      <ul>
        <li><strong>Adenovirus:</strong> Double-stranded DNA (dsDNA) genome, **non-enveloped (naked)**, icosahedral capsid with prominent projecting fibers (penton bases). Its naked structure makes it highly stable in the environment.</li>
        <li><strong>Coronavirus:</strong> Positive-sense single-stranded RNA (+ssRNA) genome, **enveloped**, with prominent crown-like glycoprotein spikes (Spike protein, S) projecting from the surface. Highly sensitive to detergents and alcohol.</li>
      </ul>

      <p><strong>2. Clinical Manifestations:</strong></p>
      <ul>
        <li><strong>Adenoviruses:</strong> Cause a wide spectrum of localized mucosal infections:
          <ul>
            <li>Respiratory tract: Pharyngitis, tonsillitis, atypical pneumonia ("cold" rhinitis).</li>
            <li>Ocular: Epidemic keratoconjunctivitis (pink eye), pharyngoconjunctival fever.</li>
            <li>Genitourinary: Acute hemorrhagic cystitis (blood in urine, common in children).</li>
            <li>Gastrointestinal: Acute infantile gastroenteritis.</li>
          </ul>
        </li>
        <li><strong>Coronaviruses:</strong> Primarily cause respiratory infections, ranging from the common cold to Severe Acute Respiratory Syndrome (SARS-CoV, MERS-CoV, and SARS-CoV-2).</li>
      </ul>

      <p><strong>3. Pathogenesis and Complications of SARS-CoV-2 (COVID-19):</strong></p>
      <p>The spike protein (S) of SARS-CoV-2 binds to the **ACE2 receptor** on host cells, abundant in type II alveolar pneumocytes in the lungs. Progression is categorized by severity:
        <ul>
          <li><strong>Mild/Moderate (80% of cases):</strong> Infection is restricted to the upper respiratory tract. Symptoms include fever, dry cough, fatigue, loss of taste/smell.</li>
          <li><strong>Severe (15% of cases):</strong> The virus infects the lower respiratory tract, causing viral pneumonia. Alveolar damage impairs gas exchange, leading to dyspnea (shortness of breath) and hypoxaemia (low blood oxygen), requiring oxygen therapy.</li>
          <li><strong>Critical (5% of cases):</strong> Patients develop hyper-inflammatory syndrome ("cytokine storm"). The massive systemic release of pro-inflammatory cytokines leads to:
            <ul>
              <li><strong>Acute Respiratory Distress Syndrome (ARDS):</strong> Fluid floods the alveoli, causing respiratory failure.</li>
              <li><strong>Sepsis and Septic Shock:</strong> Extreme blood pressure drop and tissue hypoperfusion.</li>
              <li><strong>Thromboembolism:</strong> Hypercoagulability leading to blood clots, strokes, and pulmonary embolisms.</li>
              <li><strong>Multi-Organ Failure:</strong> Direct injury and hypoperfusion damage the heart, kidneys, and liver.</li>
            </ul>
          </li>
        </ul>
      </p>
    `,
    tags: ["Adenovirus", "Coronavirus", "COVID-19", "ACE2 Receptor", "ARDS"]
  },
  {
    id: 15,
    category: "Virology II",
    question: "Identify the primary viral agents causing acute gastroenteritis. Focus on the pathophysiology, clinical features, and complications of Rotavirus.",
    answer: `
      <p><strong>1. Viral Agents Causing Gastroenteritis:</strong></p>
      <p>Viral infections are the most common cause of acute diarrhea in infants and young children worldwide. The key pathogens are:
        <ol>
          <li><strong>Rotavirus:</strong> Family <em>Reoviridae</em>, naked dsRNA, double-layered capsid. The single most common cause of severe, dehydrating diarrhea in infants and young children.</li>
          <li><strong>Enteric Adenoviruses:</strong> Naked dsDNA, stable.</li>
          <li><strong>Astroviruses:</strong> Star-like naked +ssRNA.</li>
          <li><strong>Norwalk-like Viruses (Noroviruses):</strong> Naked +ssRNA, highly contagious, cause outbreaks in semi-closed communities (schools, cruise ships).</li>
        </ol>
      </p>

      <p><strong>2. Pathophysiology of Rotavirus:</strong></p>
      <p>Rotavirus is transmitted via the **fecal-oral route**. Upon ingestion, it selectively infects the **mature enterocytes** lining the tips of the villi in the small intestine. The virus replicates within these cells, causing:
        <ul>
          <li><strong>Cell Lysis:</strong> Destruction of the enterocytes leads to shortening and blunting of the intestinal villi.</li>
          <li><strong>Loss of the Brush Border:</strong> Loss of villous surface area and digestive enzymes (especially lactase). This halts the absorption of water, electrolytes, and nutrients.</li>
          <li><strong>Osmotic Diarrhea:</strong> Undigested nutrients (like lactose) remain in the intestinal lumen, drawing water and electrolytes into the bowel, resulting in profuse, watery stools.</li>
          <li><strong>Viral Enterotoxin:</strong> The viral non-structural protein 4 (NSP4) acts as an enterotoxin, stimulating secretory pathways via calcium signaling.</li>
        </ul>
      </p>

      <p><strong>3. Clinical Features and Complications:</strong></p>
      <p>The infection begins abruptly after a short incubation period (1-3 days). It presents with a classic triad:
        <ul>
          <li><strong>High Fever:</strong> Systemic response to viral replication.</li>
          <li><strong>Vomiting:</strong> Often precedes the diarrhea, making oral rehydration difficult.</li>
          <li><strong>Watery Diarrhea:</strong> Voluminous, non-bloody, lasting 3-8 days.</li>
        </ul>
      The primary and most dangerous complication is **severe dehydration** due to massive fluid and electrolyte loss. If untreated, dehydration leads to hypovolemic shock, metabolic acidosis, and death. Management relies on oral rehydration therapy (ORT) or intravenous fluids.</p>
    `,
    tags: ["Gastroenteritis", "Rotavirus", "Dehydration", "Brush Border", "Fecal-Oral"]
  },
  {
    id: 16,
    category: "Virology II",
    question: "Review the Herpesviridae family, explaining the mechanism of viral latency. Detail the clinical presentations and associated malignancies of HSV-1, HSV-2, VZV, EBV, and CMV.",
    answer: `
      <p><strong>1. Herpesviridae and the Mechanism of Latency:</strong></p>
      <p>All herpesviruses are large, enveloped double-stranded DNA (dsDNA) viruses. Their defining biological characteristic is the ability to establish **latent infections**. During a primary infection, the virus replicates actively in epithelial cells, causing vesicular lesions. It then travels via sensory nerve endings retrogradely to the neuronal cell bodies (sensory ganglia) or mononuclear cells. In these cells, the viral DNA remains as a circular, non-integrated episome in the cell nucleus. The viral lytic genes are turned off, and only specific latency-associated transcripts (LATs) are expressed, shielding the virus from host immune detection. Upon triggers like stress, fever, UV light, or immunosuppression, the virus reactivates, travels anterogradely along the axon, and replicates again at the epithelial surface.</p>

      <p><strong>2. Clinical Presentations and Malignancies:</strong></p>
      <ul>
        <li><strong>Herpes Simplex Virus 1 (HSV-1):</strong>
          <ul>
            <li><em>Clinical:</em> Typically causes oral herpes (cold sores, vesicular lesions on lips), eye infections (keratoconjunctivitis), and **herpetic whitlow** (painful blisters on fingers). Reactivation can cause sporadic, life-threatening **HSV encephalitis** (temporal lobe localizing).</li>
          </ul>
        </li>
        <li><strong>Herpes Simplex Virus 2 (HSV-2):</strong>
          <ul>
            <li><em>Clinical:</em> Primarily causes painful vesicular lesions on the genitalia. Can be transmitted to newborns during delivery (**neonatal herpes**), causing disseminated, high-mortality infection.</li>
          </ul>
        </li>
        <li><strong>Varicella-Zoster Virus (VZV):</strong>
          <ul>
            <li><em>Primary:</em> Causes **Chickenpox (Varicella)**, characterized by a generalized, highly itchy vesicular skin rash.</li>
            <li><em>Reactivation:</em> Causes **Shingles (Herpes Zoster)**, where VZV reactivates from a dorsal root ganglion, producing a painful, localized vesicular eruption restricted to one or two **dermatomes**. Can lead to post-herpetic neuralgia.</li>
          </ul>
        </li>
        <li><strong>Epstein-Barr Virus (EBV):</strong>
          <ul>
            <li><em>Clinical:</em> Infects B lymphocytes via CD21. Causes **Infectious Mononucleosis** (the "kissing disease"), presenting with fever, severe sore throat, lymphadenopathy (swollen neck lymph nodes), splenomegaly, and hepatomegaly. Under a smear, **atypical reactive T-lymphocytes (Downey cells)** are visible.</li>
            <li><em>Malignancies:</em> Strongly associated with **Burkitt's Lymphoma** (jaw tumor in African children), **Nasopharyngeal Carcinoma** (endemic to South China), Hodgkin's disease, and post-transplant lymphoproliferative disorders.</li>
          </ul>
        </li>
        <li><strong>Cytomegalovirus (CMV):</strong>
          <ul>
            <li><em>Clinical:</em> Asymptomatic or mild mononucleosis-like illness in healthy individuals. In immunocompromised patients (AIDS, transplant), it causes severe disseminated disease (CMV retinitis leading to blindness, pneumonitis, colitis).</li>
            <li><em>Congenital:</em> The most common viral cause of congenital defects. Maternal primary infection during pregnancy can lead to microcephaly, hepatosplenomegaly, and **sensorineural deafness**.</li>
          </ul>
        </li>
      </ul>
    `,
    tags: ["Herpesviridae", "Latency", "HSV", "Varicella Zoster", "Epstein-Barr Virus", "CMV", "Acyclovir"]
  },
  {
    id: 17,
    category: "Virology II",
    question: "Detail the structure, transmission, clinical manifestations, and oncogenic mechanism of Human Papillomavirus (HPV).",
    answer: `
      <p><strong>1. Structure and Transmission:</strong></p>
      <p>Human Papillomavirus (HPV) is a small, **non-enveloped (naked) double-stranded DNA (dsDNA)** virus. Because it lacks an envelope, it is highly stable on surfaces. Transmission occurs through:
        <ul>
          <li>Direct skin-to-skin contact.</li>
          <li>Sexual contact (most common sexually transmitted infection).</li>
          <li>Vertical transmission from mother to baby during childbirth.</li>
        </ul>
      </p>

      <p><strong>2. Clinical Manifestations:</strong></p>
      <ul>
        <li><strong>Benign / Cutaneous Warts:</strong> Low-risk HPV types (typically HPV-1 to HPV-4) cause benign hyperkeratotic skin lesions, such as common warts on hands and plantar warts on feet.</li>
        <li><strong>Genital Warts (Condyloma Acuminata):</strong> Low-risk HPV types 6 and 11 cause benign cauliflower-like warts on the genitalia, vulva, cervix, penis, and anus. They rarely transition to malignancy.</li>
        <li><strong>Malignant Warts / Cervical Cancer:</strong> High-risk HPV types, primarily **HPV 16 and 18**, cause intraepithelial neoplasia of the cervix, penis, anus, and oropharynx, which can progress to invasive cancers.</li>
      </ul>

      <p><strong>3. Oncogenic Mechanism:</strong></p>
      <p>HPV infects the basal cells of the epithelium. In low-grade lesions, the viral DNA replicates extrachromosomally (episome). However, in high-grade lesions that progress to cancer, the viral genome **integrates into the host cell's DNA**. This integration leads to the overexpression of two key viral oncogenes:
        <ul>
          <li><strong>E6 Protein:</strong> Binds to and targets the host cell's tumor suppressor protein <strong>p53</strong> for degradation. Without p53, the cell cannot trigger apoptosis in response to DNA damage.</li>
          <li><strong>E7 Protein:</strong> Binds to and inactivates the host cell's tumor suppressor protein **Retinoblastoma (Rb)**. Rb normally prevents cell division by binding the E2F transcription factor. Inactivation of Rb releases E2F, causing uncontrolled cell cycle progression into the S phase.</li>
        </ul>
      The combined action of E6 and E7 drives accumulation of DNA mutations and malignant transformation. Prevention is achieved via the recombinant HPV vaccine, which targets the L1 capsid protein to generate neutralizing antibodies.</p>
    `,
    tags: ["HPV", "Oncogenesis", "p53", "Rb", "Cervical Cancer", "Warts"]
  },
  {
    id: 18,
    category: "Virology II",
    question: "Provide a comparative analysis of Hepatitis viruses A, B, C, D, and E, comparing transmission, genome structure, chronicity, and prevention.",
    answer: `
      <p>Hepatitis viruses are a diverse group of pathogens that primarily target the liver, but they belong to entirely different viral families and utilize different replication strategies:</p>

      <table class="study-table">
        <thead>
          <tr>
            <th>Virus</th>
            <th>Family & Envelope</th>
            <th>Genome Type</th>
            <th>Transmission Route</th>
            <th>Risk of Chronicity</th>
            <th>Prevention & Vaccines</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>HAV</strong></td>
            <td><em>Picornaviridae</em><br>Naked</td>
            <td>Positive ssRNA (+ssRNA)</td>
            <td>**Fecal-oral** (contaminated food/water, direct contact).</td>
            <td>**No.** Always acute, self-limiting infection. Never causes chronic hepatitis.</td>
            <td>Inactivated HAV vaccine; improving sanitation and food hygiene.</td>
          </tr>
          <tr>
            <td><strong>HBV</strong></td>
            <td><em>Hepadnaviridae</em><br>Enveloped</td>
            <td>Partially double-stranded circular DNA (dsDNA-RT)</td>
            <td>**Parenteral / Sexual / Vertical** (blood, needles, childbirth, semen).</td>
            <td>**Yes.** 5-10% of adults, but up to 90% of newborns. Can lead to cirrhosis and **Hepatocellular Carcinoma (HCC)**.</td>
            <td>Recombinant vaccine (HBsAg); Hepatitis B Immunoglobulin (HBIG) for post-exposure.</td>
          </tr>
          <tr>
            <td><strong>HCV</strong></td>
            <td><em>Flaviviridae</em><br>Enveloped</td>
            <td>Positive ssRNA (+ssRNA)</td>
            <td>**Parenteral** (primarily blood transfusions, shared needles). Sexual/vertical is less efficient.</td>
            <td>**High (50-70%).** The majority of patients develop chronic infection, leading to silent cirrhosis and HCC.</td>
            <td>**No vaccine available** (high mutation rate of viral envelope). Prevention relies on blood screening and needle exchange programs.</td>
          </tr>
          <tr>
            <td><strong>HDV</strong></td>
            <td>Defective virus<br>Enveloped (borrowed)</td>
            <td>Circular negative ssRNA (-ssRNA)</td>
            <td>Same as HBV (parenteral, sexual, vertical). **Requires co-infection or super-infection with HBV.**</td>
            <td>**Yes.** Co-infection is usually acute; super-infection of a chronic HBV carrier leads to rapid cirrhosis.</td>
            <td>**HBV Vaccination** (prevents HDV by preventing its helper virus).</td>
          </tr>
          <tr>
            <td><strong>HEV</strong></td>
            <td><em>Hepeviridae</em><br>Naked</td>
            <td>Positive ssRNA (+ssRNA)</td>
            <td>**Fecal-oral** (contaminated water).</td>
            <td>**No** (except chronic cases reported in severely immunosuppressed transplant patients).</td>
            <td>Ensure safe drinking water; vaccine available in some regions (China), not widely global.</td>
          </tr>
        </tbody>
      </table>

      <p><strong>Clinical Note on HEV in Pregnancy:</strong> While HEV is generally self-limiting, it is associated with a high mortality rate (~15%-25%) in pregnant women due to acute liver failure and obstetric complications.</p>
    `,
    tags: ["Hepatitis", "HAV", "HBV", "HCV", "Fecal-Oral", "Parenteral", "HCC"]
  },
  {
    id: 19,
    category: "Virology II",
    question: "Detail the structural features of the Rabies virus, its retrogradely moving pathogenesis, and the complete protocol for Post-Exposure Prophylaxis.",
    answer: `
      <p><strong>1. Structural Features:</strong></p>
      <p>The Rabies virus belongs to the family <em>Rhabdoviridae</em>. Key features:
        <ul>
          <li><strong>Morphology:</strong> Distinctive **bullet-shaped** virion with a helical nucleocapsid.</li>
          <li><strong>Genome:</strong> Single-stranded, negative-sense, non-segmented RNA (-ssRNA).</li>
          <li><strong>Envelope:</strong> Lipoprotein envelope spiked with glycoprotein (G protein), which binds to nicotinic acetylcholine receptors on host muscle cells.</li>
        </ul>
      </p>

      <p><strong>2. Pathogenesis (Neurotropic Progression):</strong></p>
      <p>The virus enters the body via the bite or scratch of an infected animal (saliva containing the virus):
        <ol>
          <li><strong>Local Replication:</strong> The virus replicates locally in skeletal muscle cells at the site of inoculation. This incubation phase can last from weeks to months (depending on bite distance from the brain).</li>
          <li><strong>Neuromuscular Junction:</strong> The virus binds to acetylcholine receptors and enters peripheral sensory or motor nerves.</li>
          <li><strong>Retrograde Axonal Transport:</strong> The virus travels **retrogradely** along axons within the axoplasm to the dorsal root ganglia and spinal cord at a speed of approximately 8-20 mm per day.</li>
          <li><strong>CNS Infection:</strong> Upon reaching the brain, it replicates rapidly in the limbic system and cortex, causing **100% fatal encephalitis**. Classic histology reveals **Negri bodies** (eosinophilic cytoplasmic inclusion bodies containing viral nucleocapsids) inside cerebellar Purkinje cells or hippocampal neurons.</li>
          <li><strong>Centrifugal Spread:</strong> The virus travels anterogradely along autonomic nerves from the brain to highly innervated tissues, particularly the salivary glands, where it is shed in saliva to continue its lifecycle.</li>
        </ol>
      </p>

      <p><strong>3. Post-Exposure Prophylaxis (PEP) Protocol:</strong></p>
      <p>Because rabies is virtually 100% fatal once symptoms appear, PEP must be initiated immediately after exposure:
        <ul>
          <li><strong>Wound Cleansing:</strong> Immediate, thorough washing of all bite wounds and scratches with soap and running water for at least 15 minutes. This physically removes and inactivates a large amount of the enveloped virus.</li>
          <li><strong>Passive Immunization (Rabies Immunoglobulin, RIG):</strong> Infiltration of human rabies immunoglobulin (RIG) directly into and around the margins of the wound. RIG provides immediate neutralizing antibodies before the patient's immune system can respond.</li>
          <li><strong>Active Immunization (Rabies Vaccine):</strong> Intramuscular injection of cell-culture rabies vaccine on days 0, 3, 7, and 14. This stimulates the host's immune system to produce its own active antibodies.</li>
        </ul>
      </p>
    `,
    tags: ["Rabies", "Rhabdovirus", "Negri Bodies", "Retrograde Transport", "Encephalitis", "PEP"]
  },
  {
    id: 20,
    category: "Virology II",
    question: "Explain the transmission and pathogenesis of the Dengue virus. Contrast Classic Dengue Fever with Severe Dengue, explaining the mechanism of Antibody-Dependent Enhancement.",
    answer: `
      <p><strong>1. Transmission and Vector:</strong></p>
      <p>Dengue virus is a member of the family <em>Flaviviridae</em> (enveloped +ssRNA) with **four distinct serotypes (DEN-1, DEN-2, DEN-3, and DEN-4)**. It is an arbovirus transmitted to humans via the bite of infected female **<em>Aedes aegypti</em>** or **<em>Aedes albopictus</em>** mosquitoes. The mosquitoes breed in clean, stagnant water in urban areas.</p>

      <p><strong>2. Classic Dengue Fever ("Breakbone Fever"):</strong></p>
      <p>Follows an incubation period of 3-14 days. It is characterized by:
        <ul>
          <li>Sudden onset of high fever and severe frontal headache.</li>
          <li>Severe retro-orbital (behind the eyes) pain.</li>
          <li>**Severe joint and muscle pain** (hence the name "breakbone fever").</li>
          <li>Maculopapular rash, nausea, vomiting, and mild hemorrhagic manifestations (e.g., nosebleeds, bleeding gums).</li>
        </ul>
      It is generally self-limiting, with recovery taking 2-7 days. Infection provides lifelong immunity to that specific serotype, but only temporary, partial immunity to the other three.</p>

      <p><strong>3. Severe Dengue (Dengue Hemorrhagic Fever - DHF / Dengue Shock Syndrome - DSS):</strong></p>
      <p>DHF/DSS is a life-threatening complication characterized by plasma leakage, thrombocytopenia (low platelet count, &lt;100,000/mm³), severe bleeding, and circulatory collapse (shock). The key driver of severe dengue is **Antibody-Dependent Enhancement (ADE)** during a secondary infection:
        <ol>
          <li><strong>Primary Infection:</strong> The patient is infected with a single serotype (e.g., DEN-1), recovers, and develops neutralizing IgG antibodies against DEN-1.</li>
          <li><strong>Secondary Infection:</strong> Years later, the patient is infected with a **different serotype** (e.g., DEN-2).</li>
          <li><strong>Non-Neutralizing Antibody Binding:</strong> The pre-existing anti-DEN-1 antibodies bind to the DEN-2 virus, but they cannot neutralize it because the epitopes differ. Instead, they form antibody-virus complexes.</li>
          <li><strong>Fc-Receptor Mediated Entry:</strong> The Fc portion of the bound antibodies attaches to Fc receptors on macrophages and monocytes. This acts as a "Trojan Horse," facilitating the entry and replication of the DEN-2 virus into these immune cells, leading to a much higher viral load.</li>
          <li><strong>Vasoactive Mediator Release:</strong> The infected macrophages release a storm of cytokines and vasoactive mediators (like TNF-alpha). This causes a sudden increase in **vascular permeability**, leading to plasma leakage out of blood vessels into pleural and peritoneal cavities.</li>
          <li><strong>Shock & Death:</strong> The loss of plasma volume leads to hemoconcentration, hypovolemic shock (Dengue Shock Syndrome), multi-organ failure, and potentially death.</li>
        </ol>
      </p>
    `,
    tags: ["Dengue", "Arbovirus", "Aedes aegypti", "ADE", "Plasma Leakage", "DHF", "DSS"]
  }
];
