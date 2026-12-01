(globalThis.OrgchemUniversity ||= []).push(
  {
    id:'reactivity-sn1-sn2', area:'Reactivity', title:'Substitution: who participates in the slow step?',
    concepts:[
      'In SN2, a nucleophile approaches the carbon from the side opposite the leaving group. The new bond begins to form while the old one breaks, so both partners appear in the rate law. Groups that block this approach slow the reaction; methyl and unhindered primary centers are particularly accessible.',
      'In SN1, the leaving group departs first. If ionization is the slow step, changing the concentration of the incoming nucleophile need not change the rate. A solvent that stabilizes separated charges and a substrate that can support a carbocation favor this path. Capture can occur on either face of the nearly planar cation, and a rearrangement can precede capture.'
    ],
    question:'Two substitutions start from single enantiomers. At fixed substrate concentration in the same solvent, doubling the nucleophile concentration doubles the initial rate for A but leaves it unchanged for B. A inverts at the reacting carbon; B gives both configurations. Which mechanism fits each set of observations?',
    answer:'A fits SN2: the rate notices the incoming partner, and backside attack explains inversion. B fits SN1: the slow bond cleavage needs no nucleophile, and the intermediate offers two faces for capture. The two configurations need not occur equally; a leaving group still nearby can shield one face.',
    pitfall:'Inversion describes the geometry at the reacting center. It need not change an R label to S, because replacing a group can change the priority order.'
  },
  {
    id:'reactivity-e1-e2', area:'Reactivity', title:'Elimination: find the hydrogen that can leave',
    concepts:[
      'In E2, a base takes a hydrogen from a carbon adjacent to the leaving group. In one step the C-H electrons form the pi bond and the leaving group departs. The usual lowest-energy alignment is anti-periplanar: viewed along the bond between the carbons, the two departing bonds point 180 degrees apart. On a cyclohexane chair this requires a trans-diaxial pair.',
      'A base that can reach hydrogen more easily than the substitution center can favor E2 over SN2; secondary substrates often permit both. E1 competes instead with SN1 after ionization: the same carbocation can lose a neighboring proton or capture a nucleophile. E1 has no requirement that the original leaving group and hydrogen be anti when ionization occurs.'
    ],
    question:'Consider E2 on trans-1-bromo-2-methylcyclohexane. Call the brominated carbon C1 and its other neighbor C6. Which double bond can form from a chair, C1=C2 or C1=C6?',
    answer:'Choose the chair with axial bromine. Since bromine and methyl are trans on adjacent carbons, the methyl at C2 is also axial in that chair. Its hydrogen is equatorial, so it cannot supply the required anti bond. C6 has an axial hydrogen opposite bromine: removing it gives C1=C6. Flipping the chair frees the axial site at C2 but makes bromine equatorial.',
    pitfall:'Do not rank candidate alkenes by substitution until you have checked which hydrogens are geometrically available.'
  },
  {
    id:'reactivity-pi-additions', area:'Reactivity', title:'Alkene and alkyne additions: which end, which face?',
    concepts:[
      'Regiochemistry asks which end of a pi bond receives each group. Stereochemistry asks from which face each group arrives. In alkene halogenation, a halogen initially bridges both carbons; opening the bridge from the opposite face gives anti addition. Hydroboration instead delivers H and B together from one face, usually with B at the less substituted end. Oxidation replaces B with OH without reversing that carbon.',
      'An alkyne has two pi bonds, but consuming the first does not always leave an isolable alkene. Hydration initially places OH on an alkene carbon, giving an enol. Proton transfers and movement of the pi bond give the carbonyl tautomer: the carbon that bore OH becomes the carbonyl carbon. Tautomerization changes bonds to hydrogen, unlike resonance.'
    ],
    question:'Predict the relative positions of the bromines after bromine adds to cyclohexene. Then label the terminal carbon of propyne C1. Which carbonyl results if net hydration puts OH on C1, and which if it puts OH on C2?',
    answer:'Opening the bromonium bridge puts the bromines on opposite ring faces, giving trans-1,2-dibromocyclohexane. For propyne, OH on C1 gives an enol with OH at the chain end; its tautomer is propanal. This is the hydroboration-oxidation orientation. OH on C2 instead puts the carbonyl in the middle, giving propanone, the Markovnikov hydration outcome.',
    pitfall:'Anti addition and anti-Markovnikov addition are not synonyms. One describes opposite faces, the other a choice between two ends.'
  },
  {
    id:'reactivity-radicals', area:'Reactivity', title:'Radical chains: count both reactivity and opportunity',
    concepts:[
      'A radical carries an unpaired electron. Use single-headed arrows to track one electron at a time: homolytic cleavage gives one bonding electron to each fragment. Initiation generates chain carriers; a propagation step consumes one carrier and creates another. Termination uses up carriers without replacing them.',
      'In a simple alkane halogenation chain, a halogen atom abstracts H and leaves a carbon radical. That radical takes a halogen atom from a halogen molecule, making a closed-shell product and regenerating the halogen radical. The first step selects the carbon site; both the ease of abstraction per hydrogen and the number of eligible hydrogens matter.'
    ],
    question:'In a model of single substitution on propane, suppose each secondary H is abstracted four times as often as each primary H. What proportion of the products has halogen on the middle carbon? Is combination of two carbon radicals another propagation step?',
    answer:'The terminal methyl groups supply six primary H atoms with a combined weight of 6. The middle carbon supplies two secondary H atoms with a combined weight of 8. The middle-carbon product therefore accounts for 8/(6 + 8), or about 57%. Combining two radicals makes a bond but no new radical; that event terminates chains.',
    pitfall:'A relative rate per hydrogen is not a product ratio. The factor of four here is a model assumption, not a universal property of secondary hydrogens.'
  },
  {
    id:'reactivity-alcohols-ethers-epoxides', area:'Reactivity', title:'Alcohols, ethers and epoxides: when can a C-O bond break?',
    concepts:[
      'An ordinary alcohol rarely loses hydroxide in substitution: that would expel a strong base. Protonation makes water a possible leaving group, whereas deprotonation gives an alkoxide that acts as a nucleophile. An alkoxide can make an ether by SN2 attack on an unhindered carbon bearing a leaving group; a tertiary partner blocks this route and can undergo elimination instead.',
      'An unstrained ether generally resists cleavage by a nucleophile. An epoxide is different: opening its three-membered ring relieves strain. An anionic nucleophile normally attacks the less hindered carbon from the back. Protonating the epoxide first increases electrophilicity; in an unsymmetrical ring, positive charge development can then favor attack at the more substituted carbon. Backside opening still matters.'
    ],
    question:'An epoxide has a terminal CH2 and a neighboring carbon bearing two methyl groups. Track the original ring oxygen. Where does it end up after methoxide attacks under basic conditions? What changes if methanol attacks the protonated ring instead?',
    answer:'Methoxide attacks the terminal CH2, breaking its bond to the ring oxygen. After proton transfer the original oxygen is OH on the carbon bearing the methyl groups, and the terminal CH2 bears methoxy. In the protonated ring, methanol preferentially attacks the more substituted carbon; the original oxygen stays on the terminal CH2. The products have the same functional groups but different connectivity.',
    pitfall:'The incoming oxygen and the ring oxygen are different atoms. Marking the original oxygen before breaking a bond prevents swapping their roles.'
  },
  {
    id:'reactivity-aromatic-substitution', area:'Reactivity', title:'Aromatic substitution: a ring can donate or accept electrons',
    concepts:[
      'In electrophilic aromatic substitution the ring donates a pi pair to an electrophile; loss of a proton restores aromaticity. A substituent affects both the rate relative to benzene and the favored sites within its own ring. A methoxy group donates a lone pair and stabilizes the positively charged intermediate of ortho or para attack. A halogen also directs ortho/para, yet its inductive withdrawal slows reaction overall.',
      'Classical addition-elimination nucleophilic aromatic substitution reverses the electron flow. A nucleophile adds at a carbon bearing a leaving group, and departure of that group restores aromaticity. An electron-withdrawing group ortho or para to the reacting carbon can stabilize the electron-rich intermediate by resonance. Merely labelling a substituent as deactivating in electrophilic substitution does not settle this different question.'
    ],
    question:'For electrophilic substitution, would chlorobenzene react faster than benzene, and where would it favor attack? In a separate comparison of nucleophilic displacement of fluoride, would nitro para or meta to fluorine better assist addition-elimination?',
    answer:'Chlorobenzene reacts more slowly overall, but within chlorobenzene, ortho and para attack gain lone-pair stabilization unavailable to meta attack. In the fluoride comparison, para nitro can accept electron density through the ring from the anionic addition intermediate. Meta nitro still withdraws inductively but lacks that resonance connection, so it assists less.',
    pitfall:'Directing a reaction toward a particular site is not the same as activating the entire ring. Always identify which partner supplies the electrons.'
  },
  {
    id:'reactivity-carbonyl-addition', area:'Reactivity', title:'Aldehydes and ketones: addition to a flat carbonyl',
    concepts:[
      'The C=O bond is polarized toward oxygen. A nucleophile donates an electron pair to carbon while the pi pair moves to oxygen; the flat carbonyl carbon becomes tetrahedral. Protonation of the resulting alkoxide gives an alcohol. With a weak neutral nucleophile, acid activation of the carbonyl can precede attack instead.',
      'An aldehyde has at least one H on the carbonyl carbon. Compared with a similar ketone it generally offers an easier approach and less electron donation from alkyl groups. Its greater reactivity does not by itself predict stereochemistry: decide separately whether the two faces are equivalent and whether the product has four different groups.'
    ],
    question:'Imagine hydride addition and protonation for butanal and butan-2-one in an achiral environment. Both reactions make an alcohol. Which makes a pair of enantiomers, and why?',
    answer:'In butanal the original carbonyl carbon already bears H. Adding another H gives a terminal CH2OH group, so either approach gives butan-1-ol. Butan-2-one instead has methyl and ethyl groups on that carbon. After addition it bears methyl, ethyl, OH and H; the two equivalent-energy faces give opposite enantiomers of butan-2-ol in equal amounts.',
    pitfall:'A tetrahedral carbon is not automatically a stereocenter. List its four groups after, not before, the addition.'
  },
  {
    id:'reactivity-acyl-substitution', area:'Reactivity', title:'Acid derivatives: when the carbonyl comes back',
    concepts:[
      'Addition to a carboxylic acid derivative can be followed by elimination. First a nucleophile adds to the acyl carbon, making a tetrahedral intermediate. Then an oxygen lone pair restores the carbonyl as a group leaves. Compare the groups that could depart, taking account of proton transfers; formation of the intermediate alone does not guarantee replacement.',
      'Acid chlorides and anhydrides more readily transfer acyl groups than esters or ordinary amides. Chloride and carboxylate are more stable departing anions than alkoxide. In an amide, nitrogen also donates strongly into the carbonyl, reducing electrophilicity; expelling an unprotonated amino group as an anion is especially unfavorable. These trends compare derivatives, not arbitrary reaction conditions.'
    ],
    question:'The oxygen in the ethoxy group of ethyl acetate is isotopically labeled, but its carbonyl oxygen is not. In ordinary base-promoted hydrolysis by attack at the acyl carbon, where should the label appear? Why is carboxylate the final acyl species?',
    answer:'Hydroxide adds to the carbonyl carbon. Collapse breaks the bond between that carbon and the labeled ethoxy oxygen, not the bond between the labeled oxygen and ethyl. The label therefore travels with ethoxide into ethanol. Proton transfer from the initially formed carboxylic acid to ethoxide favors carboxylate and ethanol, making reversal unfavorable.',
    pitfall:'Do not transfer an entire ethyl group when drawing the leaving group. Mark the precise bond that breaks in the tetrahedral intermediate.'
  },
  {
    id:'reactivity-enolate-condensations', area:'Reactivity', title:'Enols and enolates: aldol or Claisen?',
    concepts:[
      'An alpha hydrogen sits on the carbon next to a carbonyl. Removing it as a proton gives an enolate, with electron density shared by the alpha carbon and oxygen. The neutral enol, by contrast, has an OH on the double bond. In the carbon-carbon bond-forming reactions here, the enolate attacks from its alpha carbon; the original donor carbonyl is retained.',
      'Name the acceptor before drawing the product. An aldehyde or ketone has no ordinary leaving group at its carbonyl: aldol addition leaves an alkoxide that becomes a beta-hydroxy carbonyl compound. Dehydration can then give a conjugated alkene. An ester acceptor can expel alkoxide after addition: Claisen condensation restores the acceptor carbonyl and gives a 1,3-dicarbonyl framework.'
    ],
    question:'Compare self-addition of ethanal with self-condensation of ethyl acetate. Which two carbons become bonded in each case? Predict the neutral products before any aldol dehydration, and explain why deprotonation favors the Claisen reaction.',
    answer:'In both cases the methyl-derived alpha carbon of one molecule bonds to the carbonyl carbon of the other. The ethanal acceptor retains its oxygen as OH, giving CH3CH(OH)CH2CHO (3-hydroxybutanal). The ester acceptor loses ethoxide, giving CH3COCH2COOCH2CH3 (ethyl acetoacetate) after protonation. Under basic conditions its central CH2 can lose H to form an enolate stabilized by both carbonyls; this removes neutral product from the equilibrium.',
    pitfall:'Do not remove water in every aldol problem. Aldol addition and the subsequent dehydration are separate changes with different products.'
  },
  {
    id:'reactivity-conjugate-addition', area:'Reactivity', title:'Conjugated carbonyls: two places to add',
    concepts:[
      'In an alpha,beta-unsaturated carbonyl, C=O and C=C share a conjugated pi system. Polarization makes both the carbonyl carbon and the beta carbon electrophilic. Number along the four-atom system starting at oxygen: position 2 is carbonyl carbon and position 4 is beta carbon. The terms 1,2 and 1,4 refer to this system, not the locants in the compound name.',
      'Direct (1,2) addition gives an alkoxide; protonation gives an allylic alcohol. Conjugate (1,4) addition at the beta carbon shifts electrons through the pi system to give an enolate; protonation and, if needed, tautomerization return a carbonyl. Hard, strongly polarized donors often favor direct attack; softer, more polarizable donors often favor conjugate attack. The actual substrate and donor matter.'
    ],
    question:'For cyclohex-2-en-1-one, compare the products if a methyl donor attacks directly or conjugately, followed by protonation. Which product keeps an alkene, and where is the new carbon-carbon bond?',
    answer:'Use the original ring labels: C1 is carbonyl carbon, C2 is alpha and C3 is beta. In direct addition methyl bonds to C1, which becomes an alcohol carbon, and C2=C3 remains. In conjugate addition methyl bonds to C3. The enolate ultimately gains H at C2, leaving a saturated ring with a ketone still at C1. Both products gain methyl, but only the first retains an alkene.',
    pitfall:'The 4 in 1,4-addition does not mean carbon 4 of the numbered ring. Locate the beta carbon relative to C=O.'
  },
  {
    id:'reactivity-redox-amines', area:'Reactivity', title:'Redox and amines: follow one carbon through the changes',
    concepts:[
      'At a given carbon, replacing a C-H bond with a bond to O or N is oxidation; the reverse is reduction. Count a double bond twice. A secondary alcohol can lose the O-H hydrogen and the hydrogen on the alcohol carbon to give a ketone. A tertiary alcohol has no hydrogen on that carbon, so it cannot give a carbonyl by the same change without breaking a C-C bond.',
      'A primary amine can add to a ketone through its nitrogen lone pair. Proton transfers give a tetrahedral species bearing OH and nitrogen on the same carbon. Loss of water and deprotonation yield an imine, with C=N in place of C=O. This exchange is a condensation, not a reduction. Reduction of the imine or its protonated form then converts the C=N unit into a C-N bond.'
    ],
    question:'Trace C2 of propan-2-ol as it becomes propanone, then the imine with methylamine, then an amine by reduction. Which steps change the oxidation state of C2, and is the final amine primary or secondary?',
    answer:'C2 starts at 0: one C-O bond counts +1 and one C-H counts -1. The ketone carbon is +2 from C=O; the imine carbon is also +2 from C=N. Reduction gives C2 one C-N and one C-H, returning it to 0. Nitrogen now bears methyl, isopropyl and H, so the product is a secondary amine. Its class follows the two carbon groups attached to nitrogen, not the oxidation state of C2.',
    pitfall:'Loss of oxygen is not enough to identify reduction. Replacing doubly bonded oxygen with doubly bonded nitrogen need not change the oxidation state of carbon.'
  }
);
