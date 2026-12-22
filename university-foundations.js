(globalThis.OrgchemUniversity ||= []).push(
  {
    id: 'foundations-bonding', area: 'Foundations', title: 'What survives a twist in a double bond?',
    keywords: 'hybridization hybridisation molecular orbital theory sigma pi',
    concepts: [
      'In a local bonding model, a carbon with four tetrahedral bonding directions uses four sp3 hybrids. An sp2 carbon uses three coplanar hybrids about 120 degrees apart and retains one perpendicular p orbital. An sp carbon uses two opposed hybrids and retains two mutually perpendicular p orbitals. These labels describe directions of overlap, not the number of lines drawn between a pair of atoms.',
      'In ethene, two sp2 hybrids overlap end to end to form the C-C sigma bond. The remaining p orbitals overlap side by side. Combining them in phase produces a bonding pi molecular orbital with density above and below the molecular plane; combining them out of phase produces a pi-star antibonding orbital with an additional node between the carbons. In the ground state the two pi electrons occupy the bonding orbital. The two lobes of density do not represent two bonds.'
    ],
    question: 'In propyne, CH3-C≡CH, how many sigma and pi bonds are there? Why can the methyl group turn about its C-C bond without losing the stabilization that ethene would lose on a 90-degree twist?',
    answer: 'Four C-H bonds and two C-C connections give six sigma bonds. The two sp carbons each supply two p orbitals, making two perpendicular pi bonds in the triple bond. Rotation of the methyl group about the single bond leaves the alkyne p orbitals aligned with their partners. In ethene the corresponding twist about C=C would make the two p orbitals perpendicular: the sigma overlap survives, but the bonding pi overlap is lost.',
    pitfall: 'Counting a triple bond as three sigma bonds misses its geometry. Only one of the three bonds uses head-on overlap along the internuclear axis.'
  },
  {
    id: 'foundations-conjugation', area: 'Foundations', title: 'Follow an electron pair through an enolate and an amide',
    example: {id:'acetone-enolate', name:'Acetone enolate'},
    keywords: 'resonance electron delocalization delocalisation tautomerism',
    concepts: [
      'Conjugation requires adjacent orbitals that can overlap. Removing an alpha proton from acetone leaves an electron pair on a carbon adjacent to the carbonyl. In the enolate, that pair can occupy a p orbital aligned with the carbonyl p orbitals. The two limiting drawings, CH3-C(=O)-CH2⁻ and CH3-C(O⁻)=CH2, locate charge differently but have the same nuclei and total charge.',
      'In an amide the nitrogen lone pair can overlap with the carbonyl pi system. Moving that pair toward the C-N bond and the C=O pi pair onto oxygen gives a contributor with C=N, N positive and O negative. This accounts for a nearly planar nitrogen and restricted C-N rotation even though the neutral contributor shows a single C-N bond. Neither contributor is a separately populated conformer.'
    ],
    question: 'An acetone enolate can accept a proton at carbon or at oxygen. Trace the products without moving any other nucleus. Are the products resonance contributors in the same way that the two drawings of the enolate are?',
    answer: 'Adding H to the alpha carbon of the carbon-charged drawing gives CH3-C(=O)-CH3, acetone. Adding H to oxygen in the oxygen-charged drawing gives CH3-C(OH)=CH2, its enol. The carbonyl oxygen helps stabilize negative charge, but the conjugated ion also has a reactive carbon end. The neutral products are tautomers: an H is bonded to a different atom, so interconversion requires proton transfer rather than merely another way of drawing electrons.',
    pitfall: 'Do not move only the nitrogen lone pair when drawing the amide contributor. Without moving the carbonyl pi pair as well, carbon would be shown with ten valence electrons.'
  },
  {
    id: 'foundations-proton-equilibria', area: 'Foundations', title: 'From pKa to an equilibrium composition',
    keywords: 'acid base acidity basicity pKa acid-base equilibria equilibrium constants',
    concepts: [
      'For HA + B in equilibrium with A(-) + BH(+), divide the acid dissociation constant of HA by that of BH(+). The proton activity cancels, giving K = 10^[pKa(BH+) - pKa(HA)]. A positive difference favors products: the stronger acid and stronger base have reacted to give the weaker pair. Use pKa values measured in the same solvent, not a water value for one acid and a different solvent for the other.',
      'An equilibrium constant constrains a ratio of activities, not the percentage converted. In a dilute solution we can approximate that ratio with concentrations. For equal starting concentrations c of HA and B and no initial products, formation of x of each product leaves c - x of each reactant. Both product concentrations grow together, so K is approximately [x/(c - x)] squared.'
    ],
    question: 'In water, mix equal mole amounts of acetic acid and ammonia. Use pKa = 4.76 for acetic acid and 9.25 for ammonium. Neglect activity corrections and water autoionization. What is K for acetate and ammonium formation, and what fraction of the acid transfers a proton?',
    answer: 'The pKa difference is 9.25 - 4.76 = 4.49, so K is about 3.09 x 10^4. Taking the square root gives x/(c - x) about 176. The transferred fraction x/c is therefore 176/177, about 0.994, or 99.4%. A large K need not mean that literally no neutral acid or base remains.',
    pitfall: 'K/(1 + K) is not the converted fraction here. That shortcut would ignore the simultaneous consumption of the second reactant and formation of the second product.'
  },
  {
    id: 'foundations-aromaticity', area: 'Foundations', title: 'Which electrons go around the ring?',
    example: {id:'benzene', name:'Benzene'},
    concepts: [
      'Start with benzene: each of six ring carbons supplies one p electron. Either alternating-bond drawing places the same six electrons around the same ring. Moving all three drawn double bonds by one edge neither creates another molecule nor changes the electron count.',
      'For a simple monocyclic ring, first look for a continuous loop of overlapping p orbitals. In a planar conjugated loop, 4n + 2 pi electrons (n = 0, 1, 2, ...) fill a closed bonding shell and favor aromaticity. A planar, fully conjugated 4n loop is antiaromatic. If an sp3 center interrupts overlap, or puckering prevents a continuous planar array, a 4n count on paper does not establish antiaromaticity. Cyclohexane is alicyclic: it is a nonaromatic carbocycle with no pi loop.',
      'A ring heteroatom is not automatically a two-electron donor. In pyridine, nitrogen supplies one p electron to a ring pi bond; its lone pair lies in an in-plane orbital outside the six-electron loop. In pyrrole the two C=C bonds supply only four electrons. Its nitrogen lone pair occupies a perpendicular p orbital, providing the other two. Count the orbital that participates, not every electron pair drawn beside the atom.'
    ],
    question: 'Compare cyclopentadiene, its conjugate base formed by removing a proton from the CH2 group, and planar cyclobutadiene. Why are the two neutral rings not in the same category despite each containing two C=C bonds?',
    answer: 'Cyclopentadiene has an sp3 CH2 that interrupts the p-orbital path, so it is nonaromatic. Deprotonation leaves an electron pair at that carbon; in a p orbital it completes a five-atom loop with 4 + 2 = 6 electrons. The planar cyclopentadienyl anion is aromatic. Planar cyclobutadiene instead has a continuous four-atom loop but only four pi electrons, making it antiaromatic.',
    pitfall: 'A heterocycle is simply a ring containing a noncarbon ring atom. Pyrrole is aromatic, but saturated pyrrolidine has no loop of overlapping p orbitals.'
  },
  {
    id: 'foundations-stereochemistry', area: 'Foundations', title: 'Assign local descriptors, then test the whole molecule',
    keywords: 'CIP chirality stereocenters R/S E/Z enantiomers',
    concepts: [
      'Cahn-Ingold-Prelog priorities begin with the atomic numbers of directly attached atoms. For a tie, compare descending lists of atoms one bond farther out until the first difference; treat a multiple bond using duplicate atoms. At a tetrahedral center, point priority 4 away: the path 1 to 2 to 3 is clockwise for R and counterclockwise for S. In a Fischer projection horizontal bonds point toward you, so reverse the apparent result when group 4 is horizontal.',
      'For an alkene, rank the two substituents at each end separately. If each end has distinguishable groups, the higher-priority groups on the same side give Z; on opposite sides they give E. R and S, in contrast, are local tetrahedral assignments. To decide chirality, compare the whole molecule with its mirror image: a meso compound has stereocenters but is superposable on its mirror image.'
    ],
    question: 'Draw 2,3-dichlorobutane as a Fischer projection with C1 (CH3) at the top, C4 (CH3) at the bottom and both chlorines on the right. Assign C2 and C3 and decide whether the molecule is meso. Separately, draw CH3-C(Cl)=CH-CH3 with both methyl groups above the double bond. Is it E or Z?',
    answer: 'At both centers Cl ranks first, the neighboring CHCl second (Cl,C,H outranks H,H,H), methyl third and H fourth. At C2 the path right-down-up is clockwise but H points forward, so C2 is S. At C3 the path right-up-down is counterclockwise; reversing gives R. Reflection exchanging the identical ends maps the Fischer projection onto itself, so this is the meso form. On the alkene, Cl outranks methyl at the left carbon and methyl outranks H at the right. Cl is below and the right methyl is above, so the alkene is E.',
    pitfall: 'One R and one S do not by themselves establish a meso compound. If the two ends of the chain differ, the symmetry operation that exchanged the centers here may no longer exist.'
  },
  {
    id: 'foundations-conformation', area: 'Foundations', title: 'Track a substituent through a chair flip',
    concepts: [
      'Rotation around the central bond of butane interconverts staggered anti and gauche conformations; the gauche methyl groups come closer in space. A cyclohexane chair also keeps neighboring bonds staggered, but its ring constrains which rotations can occur together. Each carbon has one axial and one equatorial bond, and the axial directions alternate up and down as you walk round the ring.',
      'A chair flip exchanges axial and equatorial at every carbon without changing up into down. An axial methyl group crowds axial hydrogens on the same face at positions 3 and 5 relative to it. The free-energy cost of the axial form relative to the equatorial form is called its A value. A conformer population is a Boltzmann ratio, so even a modest cost measured in units of RT can strongly favor one chair.'
    ],
    question: 'An up methyl group in methylcyclohexane starts axial. Its axial free-energy penalty at 298 K is 1.74 kcal/mol. Where does it point after the flip, and what percentage of molecules have equatorial methyl at equilibrium? Use RT = 0.592 kcal/mol.',
    answer: 'The methyl becomes equatorial but remains up. Because the equatorial chair is lower in free energy, [equatorial]/[axial] = exp(1.74/0.592), about 18.9. The equatorial fraction is 18.9/(1 + 18.9), about 95%. Both chairs represent the same configuration; a large population difference does not make the minor chair a separate stereoisomer of fixed configuration.',
    pitfall: 'Equatorial is not a synonym for down. In a disubstituted ring, label both substituents up or down before flipping; a flip cannot convert cis into trans.'
  },
  {
    id: 'foundations-energy-control', area: 'Foundations', title: 'Predict the first product and the equilibrium product',
    keywords: 'kinetics thermodynamics kinetic thermodynamic control activation energy',
    concepts: [
      'Imagine two pathways leaving the same reactant. The lower activation free energy gives the faster pathway, even if it arrives at the less stable product. For competing elementary pathways of equal molecularity with comparable transmission factors, a difference in activation free energies predicts an initial rate ratio. The height of each barrier is measured from the common reactant, not from its product.',
      'At equilibrium, by contrast, relative product free energies determine the population ratio; the transition states determine how long it takes to get there. A trapped early mixture records which exit the reactant took. To reach the equilibrium mixture, products must be able to exchange, for example by returning to the common reactant. Merely waiting longer after irreversible consumption of the reactant cannot produce that exchange.'
    ],
    question: 'At 298 K the barrier from R to A is 2.0 kcal/mol lower than the barrier from R to B. Product B lies 1.0 kcal/mol below A in standard free energy. For parallel unimolecular reactions with equal transmission factors, what A:B ratio appears initially? If exchange is possible, what A:B ratio holds at equilibrium? Use RT = 0.592 kcal/mol.',
    answer: 'Initially the A:B formation-rate ratio is exp(2.0/0.592), about 29:1, because the route to A has the lower barrier. At equilibrium B is more stable, so B:A is exp(1.0/0.592), about 5.4:1. In the requested A:B order that is 1:5.4. The preference reverses without either barrier having to change.',
    pitfall: 'Low temperature does not define kinetic control, nor does high temperature guarantee equilibrium. Compare the time available with the time required for reversible exchange under those conditions.'
  },
  {
    id: 'foundations-isotope-evidence', area: 'Foundations', title: 'Use isotope effects to weigh a mechanism',
    keywords: 'kinetics kinetic isotope effects KIE',
    concepts: [
      'Replacing H by D changes nuclear mass without changing electron count. A C-D stretching vibration has a lower frequency and a lower zero-point energy than the corresponding C-H vibration. If that bond is substantially weakened on the way to the transition state, some of the ground-state energy difference disappears there. The effective barrier can then be higher for D, giving a normal primary kinetic isotope effect, kH/kD greater than one.',
      'An isotope label answers two different questions. Finding D in a product traces an atom, provided exchange is excluded. Measuring a rate change tests how isotopic substitution affects the observed barrier. In a multistep reaction a slow step preceding bond cleavage can mask its intrinsic isotope effect, and an equilibrium before a slow step can contribute an isotope effect of its own. The rate ratio is evidence to combine with a rate law or an independent exchange test.'
    ],
    question: 'In matched runs at 298 K with base in large excess, a substrate with one candidate C-H bond has a first-order half-life of 40 s. Replacing only that H by D gives a half-life of 240 s. Assuming equal transmission factors, estimate kH/kD and the difference in apparent activation free energy. Does this establish a concerted elimination mechanism? Use RT = 0.592 kcal/mol.',
    answer: 'Since k = ln(2)/half-life, kH/kD = 240/40 = 6.0. The D-labeled substrate has the larger apparent barrier by RT ln(6.0), about 1.06 kcal/mol. The large normal effect supports involvement of the labeled bond in the rate-controlling chemistry. It does not establish when a leaving group departs: slow proton removal in a stepwise reaction can also give a primary isotope effect.',
    pitfall: 'Do not divide the half-lives in H:D order when calculating kH/kD. The faster substrate has the larger rate constant but the shorter half-life.'
  },
  {
    id:'foundations-acetate', area:'Foundations', title:'Why are the two C–O bonds in acetate alike?',
    keywords:'resonance carboxylate equivalent oxygen delocalisation delocalization', example:{id:'acetate',name:'Acetate'},
    concepts:[
      'Label the oxygens A and B. In one acetate drawing A has the double bond and B carries −1. Use a lone pair on oxygen B to form a double bond to carbon, while moving the old π pair onto oxygen A. The net charge stays −1; the methyl group and both oxygens stay attached to the same carbon.',
      'In an isolated acetate ion the oxygen sites are equivalent. Neither drawing alone explains this: each assigns two different bond orders. Taken together they predict two equivalent C–O bonds rather than one permanently short bond and one permanently long bond.'
    ],
    question:'Suppose a sketch shows CH₃C(=O)OH instead. Can you exchange the two oxygen labels and make an equally important contributor without moving the hydrogen?',
    answer:'No. In acetic acid only one oxygen has an O–H bond. Keeping the proton there while moving the π bond gives an O⁺H double-bonded to carbon and an O⁻ singly bonded to it. That charge-separated drawing is not equivalent to the neutral one. An actual transfer of H to the other oxygen is not a resonance step.',
    pitfall:'Equivalent contributors do not mean the ion switches back and forth between two geometries. They describe one distribution of electrons.'
  },
  {
    id:'foundations-amide-rotation', area:'Foundations', title:'Why does an amide resist twisting?',
    keywords:'resonance acetamide nitrogen lone pair planar partial double bond', example:{id:'acetamide',name:'Acetamide'},
    concepts:[
      'Follow the lone pair on nitrogen in acetamide, CH₃C(=O)NH₂. It can supply the π pair of a C=N bond if the C=O π pair goes to oxygen. Nitrogen then has four bonds and a positive formal charge; oxygen has one bond and a negative formal charge. The amide is still neutral overall.',
      'For this interaction the nitrogen orbital must align with the carbonyl p orbitals. The planar geometry allows that alignment; twisting about C–N disrupts it. The charge-separated contributor helps explain a real rotational barrier even though the neutral contributor has greater weight.'
    ],
    question:'Both methylamine and acetamide can be drawn with a single C–N bond. In which molecule would twisting the C–N bond by a quarter turn interrupt conjugation with a carbonyl?',
    answer:'Acetamide. At that twist the nitrogen lone-pair orbital loses overlap with the carbonyl π system. In methylamine the adjacent methyl carbon has no carbonyl p orbital for the lone pair to overlap with. Identical bond symbols in one drawing need not mean identical rotational barriers.',
    pitfall:'The contributor containing C=N is not a second amide molecule you could separate. Nor does the barrier mean that C–N rotation is impossible.'
  },
  {
    id:'foundations-allyl-charge', area:'Foundations', title:'Where is the charge in an allyl cation?',
    keywords:'resonance allylic carbocation delocalisation delocalization', example:{id:'allyl-cation',name:'Allyl cation'},
    concepts:[
      'Number the three carbons of CH₂=CH–CH₂⁺ from left to right. The last carbon has an empty p orbital. Moving the π pair from C1–C2 to C2–C3 fills that end and leaves the empty orbital at C1 in the other drawing; no C–H bond moves.',
      'The two terminal CH₂ groups play equivalent roles in this unsubstituted ion. The drawings place a positive formal charge at either end, not one whole positive charge at each end. The total charge is +1.'
    ],
    question:'If C1 were labelled with carbon-13, where would the label go in the drawing with a C2=C3 bond? Would it have to move with the π bond?',
    answer:'The label remains at C1, now the singly bonded terminal carbon bearing the formal positive charge in that drawing. The C1–C2 and C2–C3 connections remain. Using an isotope label as a bookmark separates tracking a particular nucleus from tracking where we draw electrons.',
    pitfall:'Do not place the plus sign on C2 while leaving all other bonds unchanged. Check the number of bonds at each carbon after moving the electron pair.'
  },
  {
    id:'foundations-bicarbonate', area:'Foundations', title:'Which oxygens share charge in bicarbonate?',
    keywords:'resonance hydrogen carbonate bicarbonate protonation equivalent oxygen', example:{id:'bicarbonate',name:'Bicarbonate'},
    concepts:[
      'In HCO₃⁻ one oxygen bears hydrogen. Mark that O–H bond before drawing any electrons. The other two oxygens can exchange the drawn C=O and C–O⁻ positions while the O–H group stays exactly where it was.',
      'Those two major contributors are equivalent for the isolated ion. This differs from carbonate, CO₃²⁻, which has no O–H group and three equivalent choices for its drawn C=O bond. Count chemically distinct oxygen sites, not just oxygen atoms.'
    ],
    question:'A third drawing of bicarbonate keeps H on the same oxygen but gives that oxygen the C=O bond. What formal charges would be required? Is it equivalent to either major contributor?',
    answer:'The oxygen bonded to both H and C by three bonds in total would be +1. The other two oxygens, each singly bonded only to C, would each be −1. The sum is still −1, but the extra charge separation makes this a minor contributor, not a third equivalent major drawing.',
    pitfall:'Moving H to a different oxygen may exchange the roles of two nuclei, but it is a proton transfer, not another contributor of the fixed structure.'
  },
  {
    id:'foundations-nitro-charges', area:'Foundations', title:'Why does nitromethane need two formal charges?',
    keywords:'resonance nitro group octet formal charge nitromethane', example:{id:'nitromethane',name:'Nitromethane'},
    concepts:[
      'Nitromethane is neutral, but its usual octet drawing is CH₃–N⁺(=O)–O⁻. Nitrogen has four bonds and no lone pair. The singly bonded oxygen has three lone pairs. Their formal charges cancel; the double-bonded oxygen and methyl group are neutral.',
      'To obtain an equivalent contributor, use a lone pair on O⁻ for a π bond to N and move the old N=O π pair to the other oxygen. Only the location of the negative formal charge changes; nitrogen stays positive.'
    ],
    question:'A sketch removes both charge symbols by drawing two N=O bonds alongside the C–N bond. Count the electrons around nitrogen. Why is that not an acceptable neutral alternative?',
    answer:'Five bonding pairs would put ten electrons around this second-period nitrogen. Instead draw one N=O and one N–O in each contributor, giving N an octet and preserving the neutral molecule through opposite formal charges. Either oxygen can take the single bond.',
    pitfall:'A neutral molecular formula fixes the sum of the formal charges, not the charge on each individual atom.'
  }
);
