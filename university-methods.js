(globalThis.OrgchemUniversity ||= []).push(
  {
    id: 'naming-to-structure', area: 'Methods and connections', title: 'From a systematic name to a structure',
    keywords: 'nomenclature IUPAC systematic naming',
    concepts: [
      'Read a substitutive name in layers. The suffix identifies the principal characteristic group; the parent must accommodate it. Locants locate groups on that parent, not on a convenient shorter fragment. Only after choosing and numbering the parent should you attach substituents and consider stereochemical descriptors.',
      'A name can specify connectivity without specifying a stereoisomer. Work in both directions: draw the bonds implied by the name, then audit valence, total atoms, and whether any stereogenic units remain unspecified.'
    ],
    question: 'Draw 3-methylpent-3-en-2-ol. Why is the alcohol carbon numbered 2 rather than 4, and does the name specify a single stereoisomer?',
    answer: 'The connectivity is CH3-CH(OH)-C(CH3)=CH-CH3. The alcohol is the suffix group and receives the lower locant before the alkene is considered. C2 has four different substituents. Each alkene carbon also has two different substituents, so E/Z is possible. Without descriptors the name specifies neither configuration; it does not imply an equal mixture.',
    pitfall: 'An unspecified stereocenter is not the same thing as a racemic sample. The name alone tells you nothing about its composition.'
  },
  {
    id: 'carbon-nucleophiles', area: 'Methods and connections', title: 'Carbon nucleophiles and carbon accounting',
    keywords: 'organometallics Grignard reagents retrosynthesis',
    concepts: [
      'Polarizing a carbon-metal bond toward carbon makes that carbon a nucleophile. In addition to a carbonyl, the nucleophilic carbon joins the carbonyl carbon; the carbonyl oxygen remains attached and can subsequently be protonated. Count carbons across the new bond before naming the product.',
      'Retrosynthetic analysis reverses this accounting. At an alcohol-bearing carbon, disconnect a candidate C-C bond and restore a carbonyl. Not every disconnection is equally plausible: an unprotected acidic proton can consume an organometallic reagent by acid-base chemistry rather than the desired addition.'
    ],
    question: 'Two students disconnect 2-methylbutan-2-ol at different C-C bonds next to the OH-bearing center. Can both arrive at a ketone plus a carbon nucleophile?',
    answer: 'Yes. Removing the ethyl fragment leaves two methyl groups attached to the center, so acetone plus an ethyl nucleophile fits. Removing one methyl leaves a methyl and an ethyl group, so butan-2-one plus a methyl nucleophile also fits. Both give the same tertiary alcohol after protonation. These are different disconnections, not two regioisomers.',
    pitfall: 'The oxygen does not come from the carbon nucleophile. It is the original carbonyl oxygen in this addition model.'
  },
  {
    id: 'coupling-cycle', area: 'Methods and connections', title: 'Cross-coupling and the catalytic cycle',
    keywords: 'organometallics palladium catalysis Suzuki cross-coupling',
    concepts: [
      'In a simplified palladium cross-coupling cycle, oxidative addition brings an organic group and a leaving group onto Pd(0). Transmetalation transfers a second organic group to palladium; reductive elimination joins the groups and returns the lower oxidation state. Ligands, counterions and the transfer partner affect the real sequence.',
      'Formal oxidation states are bookkeeping, not measured partial charges. Neutral phosphines do not change the charge balance. With two anionic carbon ligands and otherwise neutral ligands, a neutral diorganopalladium intermediate is formally Pd(II).'
    ],
    question: 'In a Suzuki coupling of bromobenzene and 4-methylphenylboronic acid, mark the two atoms that become neighbors. Does the methyl carbon make the new bond?',
    answer: 'Join the ipso carbon formerly bonded to bromine to the aromatic carbon formerly bonded to boron. Reductive elimination makes the biaryl bond of 4-methylbiphenyl. The methyl group stays para to that bond; its carbon never binds the other ring. In the idealized final step Pd(II) is reduced to Pd(0).',
    pitfall: 'Oxidative addition and reductive elimination refer to the metal center. They do not mean the final organic product gains oxygen or hydrogen.'
  },
  {
    id: 'partition-extraction', area: 'Methods and connections', title: 'Partitioning, ionization and extraction',
    keywords: 'separations partition coefficient liquid-liquid extraction',
    concepts: [
      'A partition coefficient K compares equilibrium concentrations of one chemical form in two immiscible phases. A distribution ratio D instead compares total analytical concentrations, including all protonation states. For an acid, changing pH can change D substantially even if the neutral species has the same K.',
      'For a neutral solute starting in water, mass balance gives the fraction left in water as Vwater / (Vwater + K Vorg) when K = corg / cwater. Fresh successive extractions multiply the fractions retained; the recovered fraction is one minus that product.'
    ],
    question: 'A neutral solute has K = 4. From 100 mL of water, compare one extraction with 50 mL of organic phase to two extractions with fresh 25 mL portions. Assume equilibrium and constant volumes.',
    answer: 'One extraction leaves 100/(100 + 4 x 50) = 1/3, so about 67% is recovered. With 25 mL, half stays in water each time. After two extractions 1/2 x 1/2 = 1/4 remains, so 75% is recovered using the same total organic volume.',
    pitfall: 'K is a concentration ratio, not a ratio of masses. Ignoring phase volumes gives the wrong recovery.'
  },
  {
    id: 'chiral-analysis', area: 'Methods and connections', title: 'Chromatography, resolution and enantiomeric excess',
    keywords: 'separations chromatography resolution ee',
    concepts: [
      'Retention depends on how an analyte partitions between a mobile and a stationary phase. A single spot or peak is not proof of purity: different compounds can co-elute. Enantiomers in an achiral environment usually have identical retention. A chiral stationary phase can form distinguishable transient interactions with them.',
      'For just two enantiomers, enantiomeric excess (ee) is the absolute difference in their mole fractions, expressed as a percentage. Peak areas can estimate fractions if the detector responds equally and the peaks are resolved. A reference or independent assignment is needed to label either peak R or S.'
    ],
    question: 'A chiral chromatogram of an alcohol has two resolved enantiomer peaks in an 87:13 area ratio. What is its ee? Can you name the major configuration from the areas?',
    answer: 'With equal response and no co-eluting impurities, ee = (87 - 13)/(87 + 13) x 100% = 74%. The major enantiomer is 87%, not 74%. The chromatogram alone does not tell which peak is R; even the sign of optical rotation has no universal correspondence with R/S.',
    pitfall: 'Do not calculate ee from a diastereomer ratio. Diastereomers are not a pair of mirror images.'
  },
  {
    id: 'heterocycle-lone-pairs', area: 'Methods and connections', title: 'Heterocycles: which lone pair is available?',
    concepts: [
      'In pyridine, one electron from nitrogen participates in the aromatic pi system; its lone pair lies in an in-plane orbital. Protonation of that pair preserves the six-electron aromatic system. In pyrrole, the nitrogen lone pair itself supplies two of the six pi electrons. Using it for a new sigma bond disrupts that arrangement.',
      'In imidazole these two roles coexist. One neutral ring nitrogen bears H and contributes a lone pair to the aromatic loop. The other has an available in-plane lone pair. Track individual orbitals, not just how many nitrogen symbols appear in the formula.'
    ],
    question: 'Which nitrogen is preferentially protonated in neutral imidazole, and why is the resulting cation stabilized?',
    answer: 'The pyridine-like nitrogen accepts the proton using the lone pair outside the pi system. The ring can remain aromatic, and resonance drawings distribute the positive charge over the two nitrogens. Protonating the pyrrole-like lone pair instead would sacrifice its contribution to the aromatic sextet.',
    pitfall: 'A cyclic compound containing nitrogen is a heterocycle, not necessarily an aromatic compound or a benzene derivative.'
  },
  {
    id: 'uv-visible', area: 'Methods and connections', title: 'Electronic absorption and the limits of UV-visible evidence',
    keywords: 'UV-vis ultraviolet visible spectroscopy Beer Lambert law',
    concepts: [
      'Electronic absorption measures the energy needed to promote an electron. In related planar polyenes, lengthening conjugation usually lowers the energy gap for the lowest intense pi-to-pi-star transition and shifts absorption to a longer wavelength. Counting double bonds without checking overlap can be misleading: a twisted bond can interrupt conjugation.',
      'At a fixed wavelength the Beer-Lambert relation is A = epsilon b c within the linear range. Absorbance is dimensionless; the path length and concentration units must agree with the molar absorptivity. Band position and band intensity answer different questions.'
    ],
    question: 'At its absorption maximum a compound has epsilon = 12,000 L mol^-1 cm^-1. A 1.00 cm cell gives A = 0.600. What is the concentration, and would doubling it establish that the conjugated chain got longer?',
    answer: 'c = 0.600/(12,000 x 1.00) = 5.00 x 10^-5 mol/L. Doubling concentration should double absorbance if the sample remains in the linear range and does not associate. It does not by itself shift the absorption maximum or change the molecule.',
    pitfall: 'A stronger band is not the same as a red shift. UV-visible data alone rarely identify a unique constitution.'
  },
  {
    id: 'amino-acids-peptides', area: 'Methods and connections', title: 'Amino acids, peptides and net charge',
    keywords: 'biomolecules peptide chemistry',
    concepts: ['Amino acids can carry both positive and negative formal charges in the same molecule. For each ionizable site, compare pH with its own pKa: raising pH favors loss of a proton. The isoelectric point is the pH at which the population has zero average net charge, not a pH at which every site is neutral.', 'A peptide bond is an amide. Forming it uses the carboxyl group of one residue and the amino group of the next. In a short linear peptide, first find the two free termini, then add any ionizable side chains. Do not count each amide nitrogen as an ordinary amine.'],
    question: 'Compare free lysine with the dipeptide glycyllysine near pH 7. Assume free carboxyl groups are predominantly deprotonated and free amino groups predominantly protonated. Which nitrogens carry positive charge in the dipeptide?',
    answer: 'Free lysine has two protonated amino groups and one carboxylate, net +1. In glycyllysine the lysine alpha nitrogen is now an amide, not a free basic amine. The glycine N terminus and lysine side-chain amine carry +1 each; the lysine C terminus carries -1. The predominant net charge is again +1, but the positive sites are not the same.',
    pitfall: 'A net charge of zero does not imply absence of charged atoms. A zwitterion contains opposite formal charges.'
  },
  {
    id: 'lipid-structure', area: 'Methods and connections', title: 'Lipids: ester connectivity and chain geometry',
    keywords: 'biomolecules lipids fatty acids',
    concepts: ['A triacylglycerol is a triester of glycerol; its three acyl chains need not be identical. Base-promoted cleavage at each acyl carbon ultimately gives glycerol and carboxylate salts. By contrast, hydrogenating a C=C alters a hydrocarbon chain without severing its attachment to glycerol.', 'A cis internal double bond fixes a bend that interrupts close packing; a trans double bond often gives a more extended chain. Compare chains of equal length before attributing a melting-point trend to geometry. A drawing that omits alkene geometry does not specify a unique packing arrangement.'],
    question: 'A triacylglycerol has three identical C18 acyl chains, each with one C=C. How many equivalents of H2 saturate those alkenes, and how many equivalents of hydroxide are consumed by complete saponification of the original molecule?',
    answer: 'Three equivalents of H2 add across three C=C bonds in the stipulated selective hydrogenation. Independently, three ester groups consume three equivalents of hydroxide in saponification, giving glycerol plus three carboxylates whose C=C bonds remain. The matching numbers arise from different features; they would no longer agree if one chain were already saturated.',
    pitfall: 'An acyl chain is attached through a carbonyl. Do not count that carbonyl as a carbon-carbon double bond.'
  },
  {
    id: 'orbital-symmetry', area: 'Methods and connections', title: 'Electrocyclic reactions and sigmatropic rearrangements',
    concepts: ['In an electrocyclic ring closure the termini of a conjugated chain approach to make one sigma bond. In the simplest concerted ground-state model, a 4n-electron system closes by conrotation and a 4n+2 system by disrotation. These terms describe the relative rotations at the two termini. Exciting an electron can reverse the allowed mode; it does not guarantee a high chemical yield.', 'A sigmatropic rearrangement moves a sigma bond across a conjugated system while the pi bonds shift. In a thermal [3,3] example, such as the Cope rearrangement of a 1,5-diene, six electrons move in a cyclic array. Marking the terminal atoms before drawing arrows prevents inventing a change in molecular formula.'],
    question: 'Number hexa-1,5-diene from C1 to C6. What bonds change in its [3,3] rearrangement? Why could isotope labeling detect a rearrangement that the ordinary structural formula conceals?',
    answer: 'Break C3-C4, form C1-C6, and move C1=C2 and C5=C6 to C2=C3 and C4=C5. Follow the new chain from C3 through C2, C1, C6 and C5 to C4: the unlabeled result is again a 1,5-diene. An isotope originally at terminal C1 is now on an internal saturated carbon. Atom identity distinguishes the paths even when the unmarked starting and product formulas look identical.',
    pitfall: 'Do not apply a conrotatory/disrotatory rule to every six-electron process. Identify the reaction class before applying its selection rule.'
  },
  {
    id: 'carbonyl-olefination', area: 'Methods and connections', title: 'Carbonyl olefination and alkene disconnections',
    concepts: ['In a Wittig olefination the carbonyl carbon and the carbon of a phosphorus ylide become the two alkene carbons. A four-membered oxaphosphetane intermediate fragments to an alkene and a phosphine oxide. This is distinct from elimination: the new double bond joins carbons that began in different partners.', 'For a backward disconnection, split the desired double bond and keep the original substituents on each end. Either end might in principle be assigned to the carbonyl partner, but accessibility of the other partner and stereochemical selectivity constrain the choice. Assigning connectivity is not the same as predicting an E/Z ratio.'],
    question: 'Disconnect 2-methylbut-2-ene so the carbonyl precursor is acetone. What carbon fragment must the ylide transfer? Would an E/Z label be meaningful for this target?',
    answer: 'The acetone carbon keeps both methyl groups and becomes the (CH3)2C= end. The other end is =CHCH3, so the required ylide carbon bears H and methyl, not two hydrogens. A methylene ylide would give 2-methylpropene instead. One alkene carbon in the target bears two identical methyl groups, so no E/Z descriptor exists.',
    pitfall: 'Do not retain the ketone oxygen as an OH in the product. In the Wittig atom balance the oxygen goes to phosphorus.'
  },
  {
    id: 'asymmetric-catalysis', area: 'Methods and connections', title: 'Asymmetric catalysis: selectivity from a barrier difference',
    concepts: ['Opposite faces of a planar prochiral carbonyl give enantiomeric products when an addition creates a single stereocenter. In an achiral environment the mirror-related pathways have equal energies. A single enantiomer of a chiral catalyst can instead create diastereomeric transition states with different activation free energies.', 'Under irreversible kinetic control, with comparable prefactors, the product ratio can reflect exp(delta-delta-G‡/RT). This is a difference between barriers, not between final enantiomer energies. If a later process racemizes the products, the final ratio need not preserve that kinetic information.'],
    question: 'At 298 K a reduction of an achiral ketone gives two enantiomeric alcohols in a 95:5 ratio. Assuming parallel irreversible pathways with comparable prefactors, how large is the barrier advantage of the major pathway? Use RT = 0.592 kcal/mol.',
    answer: 'The rate ratio is 19:1. The favored pathway has a barrier lower by RT ln(19), or about 1.74 kcal/mol. The mixture is 90% ee. No absolute configuration follows from the ratio alone. A modest transition-state energy difference can thus give a large preference without making one isolated enantiomer thermodynamically more stable in an achiral medium.',
    pitfall: 'Use the enantiomer ratio, not the percentage ee, inside the logarithm.'
  }
);
