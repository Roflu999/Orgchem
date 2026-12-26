# v3.12.0: Rotate a bond and explore Newman projections

- **Model workspace → Model kit → Butane** opens a live Newman view of the middle bond. Compare anti (180°), gauche (±60°) and methyl-on-methyl eclipse (0°). Dragging changes the camera; **Dihedral** turns the rear side of the molecule. **Restore shape** undoes all bond turns.
- **Rotate a bond · Newman view** also works on locally built models. Pick a single bond outside a ring between saturated carbons, then choose the two reference atoms. Try **Bromoethane** at 180° to see the anti-periplanar geometry commonly needed for E2 elimination.
- **Print study sheet** includes the open projection when available. **Download SVG** keeps the rotated illustration alone. A new **Tutorial & wiki** task covers both examples; the five-step first visit is unchanged.
- Runs offline after loading, without RDKit or WebGL. These illustrations may show clashes and do not predict energies, reaction outcomes or verified conformers. No changes to workspace files, reaction plates or undo history.

## v3.11.0: Follow a bond and practise what you read

- **Model workspace → Model kit → Inspect atom** lets you tap an atom or select it by number. Follow a bond to a neighbour, compare single, double and triple bonds and see why the number of neighbours can differ from the bond order sum. Try the oxygen in ethanol and methoxymethane. This works on the 11 study models and locally built structures.
- **Download SVG** and **Print study sheet** keep the inspection rings and numbered labels. Choose **Whole model** for a clean illustration. Rotation and finish changes keep the selection; changing molecules clears it. The numbers identify atoms in this illustration only, not positions for naming or mapping.
- **Model workspace → University organic chemistry → Practise these topics** turns any selection of the 45 readings into a self-check round. Try a question, optionally jot down your reasoning, reveal the worked answer and pitfall, then choose **Got it** or **Review again**. **Retry marked topics** repeats only the questions you marked. Ending practice returns to the original reading and solution state. Notes clear on advancing or closing. The app neither grades nor saves your work in practice.
- **Clear filters** restores the full reading list. Narrowing or widening the search no longer hides an open solution when the selected topic stays the same.
- **Tutorial & wiki → Browse the wiki → Search the guide** finds tasks by title, instructions or version. Matching titles and release labels get priority. Short terms like IR match whole words only. Finishing a topic walkthrough returns to its filtered list. The five-step introduction is unchanged; the guide now contains 43 versioned tasks.
- All three workflows are local once the page has loaded. They require neither WebGL nor RDKit, and leave the model list, reaction plates, undo history and `.orgchem.json` format unchanged.

## v3.10.0: Model kit, study sheets and a refreshed workspace

- **Model workspace → Model kit** adds 11 rotatable teaching models, from methane to benzene. Follow the bonds with a mouse, touch or arrow keys, switch between Satin, Enamel and Ink, turn on atom labels and check a prediction with **Show reasoning**. The English lessons and illustrations work after loading without WebGL, RDKit or internet access. These are illustrative shapes, not verified conformers or stereo assignments.
- **Build model** from a copy of a workspace row or a locally supported name or neutral SMILES (up to 100 characters and 12 non-hydrogen atoms). **Download SVG** saves the current illustration as `orgchem-model.svg`. **Print study sheet** includes the reasoning only when expanded. Neither action replaces desk models, plates or history. Kit state is not written to workspace files.
- **Display & accessibility** adds **Canvas texture** (Dots, Graph paper or Plain) and **3D model style** (Ball and stick, Fine bonds or Bold). These are browser preferences, independent of the workspace format. Higher contrast hides patterns. The WebGL styles do not change coordinates or measurements; generating verified 3D shapes still requires the chemistry service.
- The workspace has a clearer tool rail, larger 2D drawings, more distinct molecule rows and responsive dialogs. Changing the colour theme no longer resets desk zoom; open plate drawings now follow the theme too. Resetting preferences notifies active views. The 3D π clouds use a stronger translucent finish so they stand out against the model canvas.
- Resonance drawings now use the available width rather than icon sizing. Formal charges in these drawings and university readings no longer require a system font with superscript signs. Product and route comparisons reuse loaded structures after a disconnect. **What changed?** recognises locally rebuilt forks and checks the saved reagents, media, conditions and products before explaining the ethanol and bromoethane examples.
- The opening views leave room for atom labels, including on the new staggered ethane model. Three optional walkthroughs and wiki articles cover the new tools. The five-step introduction and existing `.orgchem.json` files are unchanged.

## v3.9.0: Explore a reaction fork and follow the electrons

- **Explore the bromoethane fork** adds a downloadable five-plate workspace. Compare ethanol and ethene from the *same* bromoethane plate: both branches use hydroxide and heat, but one medium is water and the other ethanol. **What changed?** explains the favoured pathways without predicting product ratios. The example uses the existing workspace format; opening replaces models and plates, while reading, downloading and inspecting do not.
- **Resonance structures** adds bicarbonate and nitromethane. All seven pairs still open side by side by default. Choose **Explore one drawing first** to consider where bonds and charges can move, then **Reveal contributor B** for the comparison and explanation. There is no score or saved answer.
- **University organic chemistry** grows from 40 to 45 worked readings. Seven readings now open a matching resonance example on request. **Back to reading** returns to the same search, question and solution state. The new readings and drawings work without RDKit once the app is loaded.
- The tutorial and wiki cover all three workflows. The five-step first visit, v3.8.0 ethanol example and v3.6.0 route controls remain available.

## v3.8.0: University organic chemistry, resonance and reaction routes

- **Model workspace → University organic chemistry** adds a searchable, offline reference with 40 worked problems across foundations, reactivity, analysis and synthesis, and methods and connections. Each topic includes a reasoned solution and a common pitfall. Its optional tutorial and wiki article explain how to search and try a problem without changing the workspace.

- **Model workspace → Resonance structures** compares contributors for acetate, acetone enolate, acetamide, the allyl cation and benzene. Fixed atom positions make it easier to follow changes in bond order and formal charge. The worked examples run offline, do not change your workspace and have an optional tutorial and wiki article.

- **Find structural isomers → Functional group** now separates **Benzene ring**, **Alicyclic hydrocarbon** and **Enolate**. **Cyclic** still includes any ring, including heterocycles. Benzene and cyclohexene both match Cyclic, but only cyclohexene matches Alicyclic hydrocarbon.
- The local RDKit service recognizes the oxygen- and carbon-charged drawings of an enolate and shows the matching atoms. A neutral enol or ordinary alkoxide does not match. Try both representations in the new optional **Tutorial & wiki** walkthrough; charged input requires the service.

- In **Auto-detect**, submitting a supported family name by itself filters the current collection instead of starting a new formula search. Result captions retain the matching family alongside the ring description. Cycloalkanes no longer match **Alkane**; fused rings no longer count as multiple hydrocarbon molecules. Neutral enols, quinone C=C bonds and pyrrolic nitrogen are classified consistently for the documented examples online and offline.
- Relationship comparisons recognize a direct O/C enolate resonance shift instead of reporting different functional-group isomers. The university reference also indexes subject names such as *nomenclature* and *mass spectrometry*; short abbreviations like *IR* match whole words.

- **Tutorial & wiki → Explore the ethanol routes** offers a downloadable five-plate workspace. Trace the direct route from ethanol to ethanoic acid or follow it through ethanal, then compare where the routes diverge. The example is new; **Trace route** and **Compare routes** have been available since v3.6.0.
- Reading the topic or downloading the example leaves your work alone. **Open workspace…** replaces both models and plates; immediate **Undo** restores both. The example uses the existing workspace file format.

## v3.7.0: Workspace cleanup and first-time guide

- Open **Tutorial & wiki** from any workspace. Close the five-step tutorial to try a step, return to continue, or restart it at any time. The English wiki has a walkthrough and version history for each task. Features present before the first tagged release are marked as such.
- A pasted tab in a model name no longer prevents saving the workspace. Save as allows one pending write, and an older operation no longer replaces newer file feedback. Existing workspace formats stay unchanged.
- If the first 3D frame fails to render, the existing 2D drawings and zoom are preserved.
- Removing a plate preserves the other selection; redrawing the rack does not silently enable a same-plate reaction. Selecting the solvent role clears and disables the inapplicable medium field.
- The local launcher protects setup retries from a partial marker update. Cancelled workers release capacity only after the process exits.

## v3.6.0: Trace and compare reaction routes

- **Compare routes** shows where two collected products diverged from the same recorded plate. Compare each branch’s reagent, medium, catalyst, condition and selected pathway with its own endpoint drawing. Matching names or structures alone never establish a shared route.

- Open **Trace route** on a collected product to follow its recorded reactions in order. Each step identifies both organic plates, the reagent, condition and selected pathway. Reagent preparation stays in the step details, not in the organic sequence.
- Removing an intermediate leaves its snapshot on its child. The trace stops at that plate rather than guessing earlier steps from a matching molecule. Save before removal to keep the complete route; reopening the file and undoing the open restore the corresponding traces. No workspace format change is needed.

## v3.5.0: Follow a reaction

- Compare a product plate with its starting molecule in 2D without changing the model workspace. Open **What changed?** for a supported transformation.
- Each collected plate records its immediate parents, conditions, and selected pathway. Removing a parent does not erase the child's record.
- Save the model workspace and reaction rack together in one local `.orgchem.json` file. **Save as…** lets you choose the folder where supported; **Download workspace** follows the browser's download settings. Older v3.4.0 files still open. Opening a workspace is undoable.

## v3.4.0: Reaction plates and molecular comparisons

- Combine two Cambridge International 9701 teaching plates and keep a selected product on a third. Ten worked pairs cover reductions, substitution, elimination and oxidation under distillation versus reflux. Parent plates remain available for a different pathway.
- Explore 32 reaction lessons across AQA, Cambridge, Edexcel, IB and Olympiad reading lists, with five original Olympiad problems. Supported multisite substrates expose equivalent sites, distinct products and E/Z alternatives rather than predicting yields.
- Inspect larger molecules with the local chemistry service (up to 256 base atoms). Focus on one atom in 2D or a verified 3D conformer, fit the whole molecule and see hydrogen deficiency where applicable.
- The README now walks a first-time Windows user from installing Python to opening the app. The sandboxed CI job includes the phone-width inspector check; see `UI_CHECK.md` for verification scope.

- **What changed?** highlights a structural difference for three curated pairs. Check two visible models to compare them, and open the explanation when you want it. Other pairs can still be explored side by side.
- **Move an oxygen**, **Branch a chain**, and **Look in a mirror** open editable pairs: ethanol/dimethyl ether, pentane/2-methylbutane, and the mirror forms of lactic acid. Undo returns to your previous list.
- **Keep original and compare** puts a changed sketch next to its source instead of replacing it. The new row is one undoable change.
- Save the workspace to a local `.orgchem.json` file and reopen it later. Files keep row order, input, visibility, selection and display mode. Use the download option in any supported browser or the native Save As picker where available. Opening a workspace is undoable; sketches are not automatically saved.

## v3.3.0: Molecule workspace and reaction mechanisms

- Compare up to eight molecules in a model-only canvas. In 3D, all molecules share one scale; bond lengths and molecular spans come from calculated conformer coordinates.
- Add, duplicate, hide or remove molecules individually or in batches. Edit atoms in the 2D sketcher and apply changes to the originating row. Undo and redo list changes or sketch edits.
- Open **Reagents** to match a starting structure to supported pathways. Step through 27 worked examples covering the AQA 7405 organic mechanism families and selected extensions, with products, intermediates and exam-style electron-flow arrows. Matches are not yield predictions.
- Compare the two Kekulé contributors of benzene, count its six pi electrons, or display the schematic delocalised electron cloud. The display choice does not change the molecule.

## v3.2.0: Student molecule simulator

- Sketch or edit a molecule in 2D, explore it in 3D, and return to the drawing. Desktop side-by-side mode links atom selection and flags out-of-date previews.
- Choose freehand or idealized chain-end angles. Select two model atoms for distance or three for the angle at the middle atom. Measurements identify the geometry source.
- Compare stereo-aware skeletal formulas for cis-, trans- and unspecified alkenes with E/Z annotations where assigned.
- Recover unfinished drawings on this device when opted in. Student exercises cover connectivity, sketch versus conformer angles, and stereochemistry; phone layouts put the drawing before advanced tools.

## Previous release: structure reasoning and chemical names

- Enter a molecular formula and open **Follow the deduction** to see how hydrogen counts, valence and bond order constrain the possible structures. Counts come from the current search, before filtering.
- Select a molecule and open **Reading the structure** to inspect the atoms and bonds behind recognized functional groups. Hydrogen-bond donor and acceptor counts describe potential sites, not measured properties.
- Enter familiar names or supported systematic names directly. With OPSIN 2.10.0 installed on the app server, names such as `(R)-butan-2-ol` and `(Z)-but-2-ene` open with their specified stereochemistry. No external name service receives the input. OPSIN reads names; it does not generate preferred IUPAC names from arbitrary structures.
- Use the keyboard to follow the deduction and move to the results. The new explanations support all six interface languages.

## Getting started

Run `python3.13 run_local.py` from the source checkout or unpacked source archive. The basic explorer does not need Java. For extended name input, follow `NAMING.md` to install the pinned Java runtime and checksummed Maven artifacts, then restart the server. `LOCAL_SETUP.md` covers the base installation and `BROWSER_CHECK.md` covers live interaction tests.
