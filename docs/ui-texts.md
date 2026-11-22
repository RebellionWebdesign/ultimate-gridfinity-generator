# Texts in the user interface

One table per source file. Column "Your text" is empty: write your wording there and give the table back; the ID stays. `{…}` marks a value the app fills in (a number, a name). "Kind": `text` is shown on the page, `attribute …` is a tooltip, a hint or a label that belongs to a control, `message` is a text built in code (warnings, errors, names). Some entries from code are not shown anywhere; delete those rows.

Generated on 22 November 2026 from the source in `src/`; the static pages (privacy statement, imprint) are not included.

## src/App.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0001 | attribute aria-label | Ultimate Gridfinity Generator, home | |
| T0002 | attribute aria-label | Model name | |
| T0003 | attribute title | Rename | |
| T0004 | attribute label | Part type | |
| T0005 | attribute aria-label | Open a saved model file | |
| T0006 | attribute aria-label | Parameters | |
| T0007 | attribute aria-label | Preview | |
| T0008 | attribute aria-label | Output | |
| T0009 | attribute aria-label | Export and model file | |
| T0010 | attribute aria-label | Close | |
| T0011 | text in an expression | Enter | |
| T0012 | text in an expression | yes | |
| T0013 | text in an expression | Not saved in this browser | |
| T0014 | text in an expression | Saved in this browser | |
| T0015 | text in an expression | baseplate | |
| T0016 | text in an expression | bin | |
| T0017 | text in an expression | label | |
| T0018 | text in an expression | connector | |
| T0019 | text in an expression | lid | |
| T0020 | text in an expression | assembly | |
| T0021 | text in an expression | Set Height to ${…} | |
| T0022 | text in an expression | Lower the lid to fit | |
| T0023 | text | Skip to content | |
| T0024 | text | Open | |
| T0025 | text | Report bug | |
| T0026 | text | Export | |
| T0027 | text | Ultimate Gridfinity Generator: {…} editor | |
| T0028 | text | Version {…} | |
| T0029 | text | Licenses | |
| T0030 | text | Privacy | |
| T0031 | text | Imprint | |
| T0032 | text | Computing… {…} s | |
| T0033 | text | The preview stopped. {…} | |
| T0034 | text | Your settings are kept. Make the {…} smaller, then try again. | |
| T0035 | text | Try again | |
| T0036 | text | This {…} does not fit {…}. | |
| T0037 | text | Z check: this {…} is {…} mm tall, {…} is only {…} mm high. | |
| T0038 | text | Split into pieces that fit | |
| T0039 | text | Set Width to {…} | |
| T0040 | text | Set Height to {…} | |
| T0041 | text | Set Depth to {…} | |
| T0042 | text | Drop a saved model (.json) to open it | |

## src/export/slicer3mf.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0043 | message | <metadata key="{…}" value="{…}"/> | |
| T0044 | message | {…}\n | |
| T0045 | message | <?xml version="1.0" encoding="UTF-8"?>\n<config>\n{…}\n</config>\n | |
| T0046 | message | <?xml version="1.0" encoding="UTF-8"?>\n | |
| T0047 | message | <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n | |
| T0048 | message | <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n | |
| T0049 | message | <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n | |
| T0050 | message | ; const RELS = | |
| T0051 | message | <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n | |
| T0052 | message | <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n | |

## src/export/stl.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0053 | message | Ultimate Gridfinity Generator | |

## src/export/threeMf.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0054 | message (short name) | Stacking lip | |
| T0055 | message (short name) | Text | |
| T0056 | message (short name) | Symbol | |
| T0057 | message | , symbol: | |
| T0058 | message | <m:colorgroup id="{…}"><m:color color="{…}"/></m:colorgroup> | |
| T0059 | message | <vertex x="{…}" y="{…}" z="{…}"/> | |
| T0060 | message | <triangle v1="{…}" v2="{…}" v3="{…}"/> | |
| T0061 | message | <object id="{…}" name="{…}" type="model" pid="{…}" pindex="0"> | |
| T0062 | message | <component objectid="{…}"/> | |
| T0063 | message | transform="1 0 0 0 1 0 0 0 1 {…} {…} 0" | |
| T0064 | message | {…} {…} | |
| T0065 | message | <object id="{…}" name="{…}" type="model"><components>{…}</components></object> | |
| T0066 | message | <item objectid="{…}"{…}/> | |
| T0067 | message | <?xml version="1.0" encoding="UTF-8"?> | |
| T0068 | message | <model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02"> | |
| T0069 | message | <metadata name="Title">{…}</metadata> | |
| T0070 | message | <metadata name="Application">Ultimate Gridfinity Generator</metadata> | |
| T0071 | message | <resources> {…} </resources> | |
| T0072 | message | <build>{…}</build> | |
| T0073 | message | ); }; export const modelXml = ( parts: readonly PartMesh[], colours: PartColours, title: string, bodyName = "Lid", ): string => modelXmlPieces([{ parts, name: title }], colours, title, bodyName); const CONTENT_TYPES = | |
| T0074 | message | <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n | |
| T0075 | message | <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n | |
| T0076 | message | <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n | |
| T0077 | message | ; const RELS = | |
| T0078 | message | <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n | |
| T0079 | message | <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n | |
| T0080 | message | Gridfinity lid | |

## src/geometry/drawer.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0081 | message | Base {…} + bin {…} + lid {…} = {…} mm, but the drawer ({…} mm) allows {…} mm with {…} mm of room above. It does not fit like this. | |
| T0082 | message | {…} {…} | |
| T0083 | message | a bin of {…} | |
| T0084 | message | a lid of {…} | |
| T0085 | message | {…} Suggestion: {…} fits. | |
| T0086 | message | {…} Even the lowest bin and lid do not fit: choose a higher drawer or a lower baseplate. | |

## src/lib/AssemblyPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0087 | text in an expression | bin | |
| T0088 | text | Assembly | |
| T0089 | text | The baseplate with every bin, its label and its lid, as they stand together. Pick a bin on the plate and place it here. Its size, label and lid are changed in its own tab. | |
| T0090 | text | Add a bin | |
| T0091 | text | The plate is full: every cell is in use. | |
| T0092 | text | Edit this bin | |

## src/lib/BaseplatePanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0093 | attribute label | Split to fit the printer bed | |
| T0094 | attribute hint | A plate larger than the bed is cut into pieces that each fit {…}. The cuts run between the cells where possible. | |
| T0095 | attribute label | Floor | |
| T0096 | attribute label | Slots for connectors | |
| T0097 | attribute label | Corner magnets | |
| T0098 | attribute hint | Four pockets in every cell, 26 mm apart. | |
| T0099 | attribute label | Centre magnet | |
| T0100 | attribute hint | One pocket in the middle of every cell. | |
| T0101 | attribute label | Corner studs | |
| T0102 | attribute hint | At the places of the corner magnets. Instead of those magnets, not with them. | |
| T0103 | attribute label | Centre stud | |
| T0104 | attribute hint | At the place of the centre magnet. Instead of that magnet, not with it. | |
| T0105 | attribute name | Size | |
| T0106 | attribute name | Fit a drawer | |
| T0107 | attribute name | Style | |
| T0108 | attribute name | Connectable | |
| T0109 | attribute name | Magnets | |
| T0110 | attribute name | Snap studs | |
| T0111 | attribute name | Advanced | |
| T0112 | attribute name | Colours | |
| T0113 | text in an expression | corner_magnet_d | |
| T0114 | text in an expression | center_magnet_d | |
| T0115 | text in an expression | stud_d | |
| T0116 | text in an expression | solid | |
| T0117 | text in an expression | Solid | |
| T0118 | text in an expression | skeleton | |
| T0119 | text in an expression | Skeleton | |
| T0120 | text in an expression | off | |
| T0121 | text in an expression | none | |
| T0122 | text in an expression | Off | |
| T0123 | text in an expression | edge_slot | |
| T0124 | text | Fill the bed of the chosen printer | |
| T0125 | text | Sets as many cells as fit the printer you chose under Output, at most 24 along each side. | |
| T0126 | text | {…} pieces. | |
| T0127 | text | 0 switches the width and depth off. Where the plate is smaller than the drawer, the rest is filled solid. | |
| T0128 | text | Use as many cells as fit the drawer | |
| T0129 | text | -1 puts the filler on the left (front), 1 on the right (back), 0 on both sides. | |
| T0130 | text | Solid: a closed floor under every cell. Skeleton: only a frame, which saves filament; pads stay under the magnets. | |
| T0131 | text | Cuts a slot into every edge of the plate, one for every cell along the edge, in the middle of it, {…} mm long. Two plates with the same variant are joined by a connector; make it in the Connector tab. A plate that is cut to fit the printer bed gets the slots on its cut edges too. | |
| T0132 | text | Four ribs tie the magnet's pad to the frame. | |
| T0133 | text | A round stud 3 mm tall on the floor of the pocket, exactly this wide. The bin gets a hole 0.1 mm wider or more. | |
| T0134 | text | The base under the cells. With magnets it is raised so that 0.4 mm of material stays under each pocket: now {…}. | |

## src/lib/BinPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0135 | attribute label | Height | |
| T0136 | attribute unit | × 7 mm | |
| T0137 | attribute label | Top edge | |
| T0138 | attribute label | Scoop | |
| T0139 | attribute hint | A curved ramp along a wall, across the whole width, so small parts slide out. It rises to the lower edge of the step under the stacking lip. It ends flush with the step. In a tall bin only the piece along the wall grows. | |
| T0140 | attribute label | Wall of the scoop | |
| T0141 | attribute label | Divider thickness | |
| T0142 | attribute unit | mm | |
| T0143 | attribute label | Direction | |
| T0144 | attribute aria-label | Dividers | |
| T0145 | attribute aria-label | Remove divider {…} | |
| T0146 | attribute label | Distance from the {…} wall | |
| T0147 | attribute why | The divider keeps its thickness in mm of room to the {…} wall | |
| T0148 | attribute label | Gap between dividers | |
| T0149 | attribute why | The gap cannot be wider than the cavity | |
| T0150 | attribute label | Slots for a label | |
| T0151 | attribute label | Corner magnets | |
| T0152 | attribute hint | Pockets in the foot, in the four outermost corners of the bin. | |
| T0153 | attribute label | Centre magnet | |
| T0154 | attribute hint | One pocket in the middle of each corner foot. | |
| T0155 | attribute label | Foot | |
| T0156 | attribute label | Stud holes | |
| T0157 | attribute hint | Four holes in every cell, where the baseplate has its corner studs. Not together with corner magnets. | |
| T0158 | attribute label | Centre holes | |
| T0159 | attribute hint | One hole in the middle of every cell, for the centre studs of the baseplate. Not together with the centre magnet. | |
| T0160 | attribute label | Own colour for the stacking lip | |
| T0161 | attribute label | Stacking lip | |
| T0162 | attribute name | Size | |
| T0163 | attribute name | Walls and floor | |
| T0164 | attribute name | Label slots | |
| T0165 | attribute name | Magnets and foot | |
| T0166 | attribute name | Snap studs | |
| T0167 | attribute name | Colours | |
| T0168 | text in an expression | The drawer (${…} mm) is the limit: base, bin and lid together, with 1 mm of room above | |
| T0169 | text in an expression | The build height of ${…} (${…} mm) is the limit | |
| T0170 | text in an expression | with_lip | |
| T0171 | text in an expression | flat_same_height | |
| T0172 | text in an expression | Flat | |
| T0173 | text in an expression | flat_lower | |
| T0174 | text in an expression | Flat, lower | |
| T0175 | text in an expression | off | |
| T0176 | text in an expression | front | |
| T0177 | text in an expression | Front | |
| T0178 | text in an expression | back | |
| T0179 | text in an expression | Back | |
| T0180 | text in an expression | left | |
| T0181 | text in an expression | Left | |
| T0182 | text in an expression | right | |
| T0183 | text in an expression | Right | |
| T0184 | text in an expression | along | |
| T0185 | text in an expression | across | |
| T0186 | text in an expression | Across | |
| T0187 | text in an expression | Along | |
| T0188 | text in an expression | divider | |
| T0189 | text in an expression | dividers | |
| T0190 | text in an expression | none | |
| T0191 | text in an expression | check | |
| T0192 | text in an expression | plus | |
| T0193 | text in an expression | Hide label | |
| T0194 | text in an expression | Show label | |
| T0195 | text in an expression | Solid | |
| T0196 | text in an expression | open | |
| T0197 | text in an expression | Hollow | |
| T0198 | text | The stacking lip is extra and does not count in the height. | |
| T0199 | text | Stacking lip: +4.4 mm on top, so bins stack. Flat: no lip, same total height. Flat, lower: no lip, 4.4 mm lower. | |
| T0200 | text | The floor is measured above the 4.75 mm foot. | |
| T0201 | text | Arc diameter 33.75 mm, meeting the floor 15.84 mm from the wall. A bin of one cell has it at the front. | |
| T0202 | text | The least gap between two dividers and between a divider and a wall is as large as the thickness. Dividers that would collide with a wall or with another divider are removed when you raise the thickness. | |
| T0203 | text | Divider {…} | |
| T0204 | text | {…} · {…} mm | |
| T0205 | text | Add divider | |
| T0206 | text | Remove dividers | |
| T0207 | text | No room for another divider at this thickness. | |
| T0208 | text | A divider runs across the whole width of the cavity and ends at the side walls; turned by 90 degrees it runs along the whole depth. It is measured from the cavity floor, up to the lower edge of the step under the stacking lip at most. | |
| T0209 | text | Custom: even spacing | |
| T0210 | text | not in the standard | |
| T0211 | text | No divider fits with this gap. | |
| T0212 | text | {…} {…}, every gap {…} mm. | |
| T0213 | text | As many dividers are placed as fit with at least this gap, spread evenly, so the gap can come out a little larger, never smaller. The dividers above are replaced. | |
| T0214 | text | Place evenly | |
| T0215 | text | Two small slots in the walls next to the chosen wall, under the stacking lip, for the lugs of a label plate. On a bin that is not square the label can sit on the long or the short side; its length follows that side. Make the label in the Label tab. The slots need the stacking lip. | |
| T0216 | text | With a scoop the label sits at the wall opposite it. | |
| T0217 | text | Shows the label in its place in the bin. Only for looking: it is not part of the bin's file. | |
| T0218 | text | Saves filament: one cut from below. A rim of the foot stays around each magnet pocket. | |
| T0219 | text | The floor is raised to {…} mm so that 0.8 mm of material stays above the tallest magnet. | |
| T0220 | text | Every hole is 3.2 mm deep. For a stud of 3 to 8 mm use 3.1 to 8.1 mm; make it larger for a looser fit. | |

## src/lib/BinsBar.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0221 | attribute aria-label | Bins on this plate | |
| T0222 | attribute aria-label | Add a bin | |
| T0223 | attribute label | This bin has a lid | |
| T0224 | attribute hint | On: the Lid tab opens for it. The lid has the size of the bin and stands on it in the assembly. | |
| T0225 | text in an expression | The plate is full | |
| T0226 | text in an expression | Add a bin on the first free cell | |
| T0227 | text | The plate is full: every cell is in use. | |
| T0228 | text | Remove “{…}” with its label and lid? | |
| T0229 | text | Remove | |
| T0230 | text | Keep | |
| T0231 | text | Remove this bin | |

## src/lib/ConnectorPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0232 | attribute label | Variant | |
| T0233 | attribute label | One for every edge cell of the baseplate | |
| T0234 | attribute hint | A connector is plugged onto two baseplates that lie side by side, one for every cell at the edge, on every side: 2 × (width + depth) of the baseplate. | |
| T0235 | attribute label | Connectors | |
| T0236 | attribute why | 200 is the most in one file | |
| T0237 | attribute label | Connector | |
| T0238 | attribute name | How many | |
| T0239 | attribute name | Colours | |
| T0240 | text | Joins two baseplates that have the slots of the same variant ("Connectable" in the baseplate). Size {…}. The slot is {…} mm long, the connector {…} mm. Print it with the flat side down; you need one for every pair of slots you want to join. | |
| T0241 | text | Baseplate {…} × {…}: {…} connectors. | |
| T0242 | text | They lie in rows on the bed, 3 mm apart, as many in a row as fit the bed. | |

## src/lib/ConsentDialog.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0243 | text | Save in this browser? | |
| T0244 | text | The editor can keep your models in this browser (local storage) so they are still there after you reload, and it can store the app's own files so it works offline. Nothing is sent to a server. You can switch this off at any time under "In this browser"; that also removes the saved models. Without it, use Save file to keep a model. | |
| T0245 | text | Privacy statement | |
| T0246 | text | Allow | |
| T0247 | text | No thanks | |

## src/lib/DrawerHeight.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0248 | attribute label | Limit the height to the drawer | |
| T0249 | attribute hint | This limits the maximum height of the bins: base, bin and lid together must fit the drawer, with {…} mm of room above so that nothing rubs. | |
| T0250 | attribute label | Drawer height | |
| T0251 | attribute unit | mm | |
| T0252 | attribute why | 1000 mm is the largest drawer | |
| T0253 | text | Base {…} + bin {…} + lid {…} = {…} mm of {…} mm (drawer minus {…} mm). | |

## src/lib/Field.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0254 | attribute aria-label | {…} colour picker | |
| T0255 | attribute aria-label | Use {…} | |

## src/lib/HeroAnimation.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0256 | attribute aria-label | A 3 by 2 base builds up cell by cell, then bins and two lids with labels drop onto it | |
| T0257 | text in an expression | evenodd | |

## src/lib/LabelPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0258 | attribute unit | mm | |
| T0259 | attribute why | Half the label is the limit. | |
| T0260 | attribute label | Wall | |
| T0261 | attribute label | Text | |
| T0262 | attribute label | Font | |
| T0263 | attribute label | Symbol | |
| T0264 | attribute label | Symbol source | |
| T0265 | attribute label | Icon | |
| T0266 | attribute label | Symbol sits | |
| T0267 | attribute label | Place text and symbol as one group | |
| T0268 | attribute label | Align in group | |
| T0269 | attribute label | Centre the group on the label | |
| T0270 | attribute label | Label | |
| T0271 | attribute hint | Black until you choose a colour. | |
| T0272 | attribute name | Label for this bin | |
| T0273 | attribute name | Position in the bin | |
| T0274 | attribute name | Depth | |
| T0275 | attribute name | Placement | |
| T0276 | attribute name | Colours | |
| T0277 | text in an expression | none | |
| T0278 | text in an expression | Choose a .ttf, .otf or .woff file | |
| T0279 | text in an expression | lucide | |
| T0280 | text in an expression | Built-in | |
| T0281 | text in an expression | upload | |
| T0282 | text in an expression | Your SVG | |
| T0283 | text in an expression | Drop an SVG file or choose one | |
| T0284 | text in an expression | icon_left | |
| T0285 | text in an expression | Left | |
| T0286 | text in an expression | icon_right | |
| T0287 | text in an expression | Right | |
| T0288 | text in an expression | icon_above | |
| T0289 | text in an expression | Above | |
| T0290 | text in an expression | icon_below | |
| T0291 | text in an expression | Below | |
| T0292 | text in an expression | flush | |
| T0293 | text in an expression | raised, engraved | |
| T0294 | text in an expression | as one group | |
| T0295 | text in an expression | free | |
| T0296 | text in an expression | center | |
| T0297 | text in an expression | Centre | |
| T0298 | text in an expression | start | |
| T0299 | text in an expression | Start | |
| T0300 | text in an expression | end | |
| T0301 | text in an expression | End | |
| T0302 | text | A flat plate, {…} × {…} mm and 1 mm thick, for the bin {…} × {…} × {…}. It follows the inner width of the first slope of the stacking lip and rests on it. Two lugs of 0.6 mm click into slots in the side walls. You print it apart from the bin, so a label can be changed without printing the bin again. | |
| T0303 | text | The bin gets two slots in the walls next to this wall, every dimension 0.05 mm larger than the lug so that it clicks in cleanly. With a scoop the label sits at the wall opposite it. Back is the wall at the far side in the preview of the bin. The plate is as long as the side it sits at. | |
| T0304 | text | The label rests on the stacking lip. Choose the stacking lip in the bin. | |
| T0305 | text | The font is saved inside the model file. Use only fonts you may embed and print. | |
| T0306 | text | Filled shapes only. The file is read at 96 dpi (1 px = 0.265 mm), then scaled. It is saved inside the model file. Use only graphics you may print. | |

## src/lib/Landing.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0307 | attribute aria-label | Ultimate Gridfinity Generator | |
| T0308 | attribute aria-label | Page | |
| T0309 | attribute aria-label | Your bed as a square grid, and the part on it | |
| T0310 | attribute aria-label | Smaller bed | |
| T0311 | attribute aria-label | Larger bed | |
| T0312 | attribute label | Format | |
| T0313 | attribute aria-label | Top view of one cell with its four magnet pockets | |
| T0314 | attribute aria-label | Links | |
| T0315 | text in an expression | check | |
| T0316 | text in an expression | triangle-alert | |
| T0317 | text in an expression | Fits your bed | |
| T0318 | text in an expression | Too big: split it | |
| T0319 | text in an expression | 3mf | |
| T0320 | text in an expression | 3MF | |
| T0321 | text in an expression | stl | |
| T0322 | text in an expression | STL | |
| T0323 | text in an expression | grid | |
| T0324 | text in an expression | binTolerance | |
| T0325 | text in an expression | binCornerRadius | |
| T0326 | text in an expression | footRadiusBottom | |
| T0327 | text in an expression | That is how every setting behaves: the spec value is the floor. | |
| T0328 | text in an expression | Try it: drag the slider and watch the pocket and the table below follow. | |
| T0329 | text | Skip to content | |
| T0330 | text | How it works | |
| T0331 | text | The spec | |
| T0332 | text | Open editor | |
| T0333 | text | Gridfinity parts, generated in your browser. | |
| T0334 | text | Set the size in cells, add magnets, a lid label and a symbol, and download a print-ready STL or 3MF. The geometry is computed on your device; no parts or files are uploaded. | |
| T0335 | text | Open the editor | |
| T0336 | text | No account · no parts or files uploaded · offline if you allow it | |
| T0337 | text | 3 × 2 base · four bins · two lids · every part its own colour in one 3MF | |
| T0338 | text | 3 × 2 base | |
| T0339 | text | · four bins | |
| T0340 | text | · two lids | |
| T0341 | text | · every part its own colour in one 3MF | |
| T0342 | text | What it makes | |
| T0343 | text | Base, bin and lid share the same controls: size in cells, foot, magnets, colours. The drawer ties them together. | |
| T0344 | text | Set | |
| T0345 | text | Size in grid cells, then foot, lip, magnets and lid label. Each change shows up in the preview while you type. | |
| T0346 | text | Size | |
| T0347 | text | {…} × {…} cells | |
| T0348 | text | Check | |
| T0349 | text | The outer size is shown in millimetres, and the part is checked against your bed before you export. Size the bed to match your printer. | |
| T0350 | text | {…} × {…} × 5.05 mm | |
| T0351 | text | Your bed | |
| T0352 | text | mm | |
| T0353 | text | Print | |
| T0354 | text | Download STL, or 3MF with plate, text and symbol as separate coloured objects. Save the model as a file to change it later. | |
| T0355 | text | Save | |
| T0356 | text | Made to the spec | |
| T0357 | text | Every default is the Gridfinity value, and it is also the smallest you can set. You can go larger, up to a limit where the part still fits together. | |
| T0358 | text | Pocket diameter | |
| T0359 | text | {…} mm | |
| T0360 | text | {…} min | |
| T0361 | text | {…} limit | |
| T0362 | text | No cloud needed. | |
| T0363 | text | Everything runs on your device. Nothing to sign up for, no parts or files to upload; the model, the geometry and the files stay with you. | |
| T0364 | text | Source available | |
| T0365 | text | The code is public under CC BY-NC-SA 4.0. Read it, check it, report a bug. | |
| T0366 | text | View on GitHub | |
| T0367 | text | Start with a 1 × 1 lid. It takes a minute. | |
| T0368 | text | Gridfinity was created by Zack Freedman (Voidstar Lab LLC). Ultimate Gridfinity Generator is licensed CC BY-NC-SA 4.0. | |
| T0369 | text | © 2026 Daniel Stauffer · The app has no account and uploads no parts. | |
| T0370 | text | Gridfinity specification | |
| T0371 | text | Licenses | |
| T0372 | text | Privacy | |
| T0373 | text | Imprint | |

## src/lib/LicencesDialog.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0374 | attribute aria-label | Close | |
| T0375 | text in an expression | https:// | |
| T0376 | text | OSS Licenses | |
| T0377 | text | Everything below ships with the app and works offline. The links go to the official sources. | |
| T0378 | text | Component | |
| T0379 | text | Licence | |
| T0380 | text | Source | |
| T0381 | text | Font licence texts | |

## src/lib/ModelPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0382 | attribute aria-label | Open a saved model file | |
| T0383 | attribute aria-label | Browser storage in use | |
| T0384 | text in an expression | baseplate | |
| T0385 | text in an expression | base | |
| T0386 | text in an expression | lid | |
| T0387 | text in an expression | download | |
| T0388 | text in an expression | Clear saved models… | |
| T0389 | text in an expression | Switch off saving… | |
| T0390 | text in an expression | Remove all saved models? | |
| T0391 | text in an expression | Switch off saving? | |
| T0392 | text in an expression | and remove the models | |
| T0393 | text | Model | |
| T0394 | text | Save file | |
| T0395 | text | Open file… | |
| T0396 | text | In this browser | |
| T0397 | text | {…} saved | |
| T0398 | text | Nothing saved in this browser yet. | |
| T0399 | text | Open | |
| T0400 | text | This browser did not allow saving here. Use Save file to keep your model. | |
| T0401 | text | The browser may clear this storage when space runs low. Save a file to keep a copy. | |
| T0402 | text | Saving in this browser is off: nothing is kept after you close the page. Use Save file to keep a model. | |
| T0403 | text | Allow saving… | |
| T0404 | text | A .json file with every setting, the text and your SVG. Open it here later to keep working. | |
| T0405 | text | {…} model{…} will be removed from this browser. You can take a ZIP file with all of them first, or remove them without a copy. | |
| T0406 | text | Switching off saving also stops the autosave and removes the offline copy of the app from this browser. You can allow it again at any time. | |
| T0407 | text | Download ZIP, then remove | |
| T0408 | text | Remove without ZIP | |
| T0409 | text | Switch off saving{…} | |
| T0410 | text | Cancel | |

## src/lib/NumberField.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0411 | attribute aria-label | Decrease {…} | |
| T0412 | attribute aria-label | Increase {…} | |
| T0413 | attribute aria-label | {…} slider | |
| T0414 | text in an expression | ${…} ${…} is the minimum${minWhy ? | |
| T0415 | text in an expression | ${…} ${…} is the limit${why ? | |
| T0416 | text in an expression | min | |
| T0417 | text | {…} limit | |
| T0418 | text | default {…} | |

## src/lib/OutputPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0419 | attribute label | Bed width | |
| T0420 | attribute unit | mm | |
| T0421 | attribute why | The largest bed this app checks | |
| T0422 | attribute label | Bed depth | |
| T0423 | attribute label | Build height | |
| T0424 | attribute why | The largest build height this app checks | |
| T0425 | attribute aria-label | File format | |
| T0426 | attribute aria-label | Pieces in the file | |
| T0427 | text in an expression | Fits the bed, turned 90° | |
| T0428 | text in an expression | Fits the bed | |
| T0429 | text in an expression | Too big for this bed, also turned 90° | |
| T0430 | text in an expression | Too tall for this bed | |
| T0431 | text in an expression | Too big and too tall for this bed | |
| T0432 | text in an expression | 3mf | |
| T0433 | text in an expression | baseplate | |
| T0434 | text in an expression | The baseplate is one part with its colour. Your slicer may ask which filament the colour gets. | |
| T0435 | text in an expression | assembly | |
| T0436 | text in an expression | The baseplate and every bin, label and lid are objects of their own, each with its colours. Your slicer may ask which filament each colour gets. | |
| T0437 | text in an expression | label | |
| T0438 | text in an expression | The label plate and its text stay separate parts of one object, each with its colour. Only the label is in this file; the bin is exported on its own. | |
| T0439 | text in an expression | bin | |
| T0440 | text in an expression | The bin and its stacking lip stay separate parts of one object when the lip has its own colour. Your slicer may ask which filament each colour gets. | |
| T0441 | text in an expression | Lid, text and symbol stay separate parts of one object, each with its colour. Your slicer may ask which filament each colour gets. | |
| T0442 | text in an expression | Geometry only: no colours. Plate and text are separate STL files in one ZIP, so the slicer can give each a filament. Import them together and say yes to one object with several parts; the 3MF already holds them as one object. | |
| T0443 | text in an expression | Geometry only: no colours, all parts in one file. | |
| T0444 | text in an expression | zip | |
| T0445 | text in an expression | Loose: every part (the baseplate, each bin, label and lid) is a file of its own in a ZIP; import them one by one. | |
| T0446 | text in an expression | one | |
| T0447 | text in an expression | Every piece is its own object. They are laid on the plate side by side, in the middle of it; what does not fit goes on the next plate. If your slicer shows them elsewhere, press Arrange there. | |
| T0448 | text in an expression | Every piece is its own object, one printer bed apart. In Bambu Studio press A (Arrange) to put them on plates. | |
| T0449 | text in an expression | One file per piece in a ZIP; import them one by one. | |
| T0450 | text in an expression | Fix the size to export | |
| T0451 | text in an expression | Fix the places to export | |
| T0452 | text in an expression | computing | |
| T0453 | text in an expression | loader-circle | |
| T0454 | text in an expression | download | |
| T0455 | text in an expression | You choose the folder in the next step. | |
| T0456 | text in an expression | This browser saves straight to your Downloads folder; it cannot ask where. Chrome and Edge can. | |
| T0457 | text | Size | |
| T0458 | text | &nbsp;×&nbsp; | |
| T0459 | text | {…} pieces; this is the largest one. Each piece fits the printer. | |
| T0460 | text | Width × depth × height in mm, lid label included | |
| T0461 | text | Print bed for the bed check | |
| T0462 | text | Default: 256 × 256 × 256 mm. | |
| T0463 | text | Check against the bed | |
| T0464 | text | Bed check is off | |
| T0465 | text | Export | |
| T0466 | text | File name | |

## src/lib/ParamsPanel.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0467 | attribute unit | mm | |
| T0468 | attribute why | Half the lid size is the limit. | |
| T0469 | attribute label | Lid type | |
| T0470 | attribute label | Variant | |
| T0471 | attribute label | Stacking lip | |
| T0472 | attribute label | Foot | |
| T0473 | attribute label | Plate thickness | |
| T0474 | attribute label | Print orientation | |
| T0475 | attribute label | Corner magnets | |
| T0476 | attribute hint | Pockets on the top side, in the four outermost corners of the lid. A 1 × 1 lid has all four corners. | |
| T0477 | attribute label | Text | |
| T0478 | attribute label | Font | |
| T0479 | attribute label | Symbol | |
| T0480 | attribute label | Symbol source | |
| T0481 | attribute label | Icon | |
| T0482 | attribute label | Symbol sits | |
| T0483 | attribute label | Place text and symbol as one group | |
| T0484 | attribute label | Align in group | |
| T0485 | attribute label | Centre the group on the lid | |
| T0486 | attribute hint | Black until you choose a colour. | |
| T0487 | attribute label | Own colour for the stacking lip | |
| T0488 | attribute name | Size | |
| T0489 | attribute name | Shape | |
| T0490 | attribute name | Magnets and foot | |
| T0491 | attribute name | Lid label | |
| T0492 | attribute name | Placement | |
| T0493 | attribute name | Colours | |
| T0494 | text in an expression | foot | |
| T0495 | text in an expression | Sits on a foot | |
| T0496 | text in an expression | sliding | |
| T0497 | text in an expression | Slides in | |
| T0498 | text in an expression | Later | |
| T0499 | text in an expression | dust_cover | |
| T0500 | text in an expression | Dust cover | |
| T0501 | text in an expression | stackable | |
| T0502 | text in an expression | Stackable | |
| T0503 | text in an expression | full | |
| T0504 | text in an expression | All around | |
| T0505 | text in an expression | corners_only | |
| T0506 | text in an expression | Corners only | |
| T0507 | text in an expression | merged | |
| T0508 | text in an expression | Merged | |
| T0509 | text in an expression | per_cell | |
| T0510 | text in an expression | Per cell | |
| T0511 | text in an expression | auto | |
| T0512 | text in an expression | Auto | |
| T0513 | text in an expression | manual | |
| T0514 | text in an expression | Manual | |
| T0515 | text in an expression | foot_down | |
| T0516 | text in an expression | Foot down | |
| T0517 | text in an expression | upside_down | |
| T0518 | text in an expression | Upside down | |
| T0519 | text in an expression | none | |
| T0520 | text in an expression | Solid | |
| T0521 | text in an expression | open | |
| T0522 | text in an expression | Hollow | |
| T0523 | text in an expression | Choose a .ttf, .otf or .woff file | |
| T0524 | text in an expression | lucide | |
| T0525 | text in an expression | Built-in | |
| T0526 | text in an expression | upload | |
| T0527 | text in an expression | Your SVG | |
| T0528 | text in an expression | Drop an SVG file or choose one | |
| T0529 | text in an expression | icon_left | |
| T0530 | text in an expression | Left | |
| T0531 | text in an expression | icon_right | |
| T0532 | text in an expression | Right | |
| T0533 | text in an expression | icon_above | |
| T0534 | text in an expression | Above | |
| T0535 | text in an expression | icon_below | |
| T0536 | text in an expression | Below | |
| T0537 | text in an expression | as one group | |
| T0538 | text in an expression | free | |
| T0539 | text in an expression | center | |
| T0540 | text in an expression | Centre | |
| T0541 | text in an expression | start | |
| T0542 | text in an expression | Start | |
| T0543 | text in an expression | end | |
| T0544 | text in an expression | End | |
| T0545 | text | This lid belongs to a bin of the plate and has its size: {…} × {…} cells. Change the size in the bin's tab. | |
| T0546 | text | Merged: one foot under the whole lid. Per cell: one foot per cell, to close several 1 × 1 bins. | |
| T0547 | text | Auto makes the total height a multiple of 7 mm. | |
| T0548 | text | The font is saved inside the model file. Use only fonts you may embed and print. | |
| T0549 | text | Filled shapes only. The file is read at 96 dpi (1 px = 0.265 mm), then scaled. | |

## src/lib/PartDemo.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0550 | text in an expression | base | |
| T0551 | text in an expression | A baseplate of ${…} by ${…} cells | |
| T0552 | text in an expression | A bin being printed layer by layer | |
| T0553 | text in an expression | A bin that is ${…} cells wide | |
| T0554 | text in an expression | evenodd | |

## src/lib/PlaceFields.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0555 | attribute label | Column | |
| T0556 | attribute why | Counted from the left, in cells; the bin has to stay on the plate | |
| T0557 | attribute label | Row | |
| T0558 | attribute why | Counted from the back, in cells; the bin has to stay on the plate | |
| T0559 | attribute label | Turn by 90° | |
| T0560 | attribute hint | Width and depth swap on the plate. The bin itself is printed the same way. | |
| T0561 | text | Place bin {…}: {…} | |
| T0562 | text | Column 1 is at the left, row 1 at the back. The plate has {…} × {…} cells; this bin covers {…} × {…}. | |

## src/lib/PlateMap.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0563 | attribute aria-label | The plate seen from above, {…} by {…} cells, with {…} bins | |
| T0564 | attribute aria-label | {…}, column {…}, row {…}, {…} by {…} cells{…} | |
| T0565 | text in an expression | , does not fit | |
| T0566 | text in an expression | Enter | |

## src/lib/PreviewStage.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0567 | attribute aria-label | 3D preview of the part | |
| T0568 | attribute aria-label | Preview | |
| T0569 | attribute aria-label | Part: {…}. Choose a part | |
| T0570 | attribute aria-label | Part type | |
| T0571 | attribute aria-label | Isometric view (1) | |
| T0572 | attribute aria-label | Part colours (C) | |
| T0573 | attribute aria-label | View cube: click a face, an edge or a corner, or drag to turn the view | |
| T0574 | attribute title | {…} view | |
| T0575 | text in an expression | Escape | |
| T0576 | text in an expression | .part-pick | |
| T0577 | text in an expression | true | |
| T0578 | text in an expression | iso | |
| T0579 | text in an expression | Show the print bed (E) | |
| T0580 | text in an expression | Endless canvas (E) | |
| T0581 | text in an expression | rectangle-horizontal | |
| T0582 | text in an expression | infinity | |
| T0583 | text | Drag to orbit · Shift-drag to pan · scroll to zoom | |

## src/lib/Segmented.svelte

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0584 | text in an expression | true | |

## src/lib/consent.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0585 | message | \|\| value === | |
| T0586 | message | ? value : | |

## src/lib/exporter.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0587 | message (name) | read-me.txt | |
| T0588 | message | {…} {…} of {…} | |
| T0589 | message | {…}-{…}.{…} | |
| T0590 | message | {…}-{…}-of-{…}.{…} | |
| T0591 | message | These STL files are the parts of ONE object (they keep their place to each other). | |
| T0592 | message | In Bambu Studio select all of them at once when you import, and answer YES to | |
| T0593 | message | 'Load as a single object with multiple parts', so that Arrange keeps them together. | |
| T0594 | message | The 3MF export holds the same parts as one object already, with their colours. | |

## src/lib/iso.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0595 | message | + points.map(([x, y]) => proj(x, y, z).join( | |
| T0596 | message | color-mix(in srgb, var(--hue), #000 {…}%) | |
| T0597 | message | color-mix(in srgb, var(--hue), #fff {…}%) | |
| T0598 | message | M{…}L{…} | |
| T0599 | message | , edge: OUTLINE, cls: cls ? `{…} line` : | |

## src/lib/parts.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0600 | message (label) | Label | |
| T0601 | message (short name) | Assembly | |
| T0602 | message (short name) | Lid | |
| T0603 | message (short name) | Bin | |
| T0604 | message (short name) | Base | |
| T0605 | message (short name) | Connector | |

## src/lib/printers.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0606 | message (name) | Print bed | |

## src/lib/storage.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0607 | message | {…} MB of about {…} MB | |

## src/lib/store.svelte.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0608 | message (name) | Set 1 × 1 · 1 bin | |
| T0609 | message (name) | Bin 1 × 1 × 3 | |
| T0610 | message (name) | Lid 1 × 1 | |
| T0611 | message (name) | Base 1 × 1 | |
| T0612 | message (name) | Label 1 × 1 | |
| T0613 | message (name) | Connector | |
| T0614 | message | your print bed | |
| T0615 | message | && this.bin.label_slot === | |
| T0616 | message | Switch on “This bin has a lid” in the left panel (Bin tab) to use a lid. | |
| T0617 | message | Choose a wall under “Label slots” in the left panel (Bin tab) to use a label. | |
| T0618 | message | && this.baseplate.connectable === | |
| T0619 | message | Switch on “Connectable” in the left panel (Base tab) to use connectors. | |
| T0620 | message | The plate is full: all {…} cells are in use. Make a bin smaller, remove one, or make the baseplate larger. | |
| T0621 | message | \|\| this.current === | |
| T0622 | message | {…}: {…} | |
| T0623 | message | {…} lid: {…} | |
| T0624 | message | \|\| part === | |
| T0625 | message | && this.showLabel && this.bin.label_slot !== | |
| T0626 | message | Nothing to export yet | |
| T0627 | message | Fix the size to export | |
| T0628 | message | Fix the places to export | |
| T0629 | message | Upload an SVG file for the symbol, or choose a built-in icon. | |
| T0630 | message | && b.label.symbol_source === | |
| T0631 | message | label symbol.svg | |
| T0632 | message | lid symbol.svg | |
| T0633 | message | Set {…} × {…} · {…} bin{…} | |
| T0634 | message | Connector {…} | |
| T0635 | message | && text ? ` · {…}` : | |
| T0636 | message | Label {…} × {…}{…} | |
| T0637 | message | Bin {…} × {…} × {…} | |
| T0638 | message | Base {…} × {…}{…}{…} | |
| T0639 | message | · {…} | |
| T0640 | message | Lid {…} × {…}{…} | |

## src/lib/theme.svelte.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0641 | message | (prefers-color-scheme: dark) | |
| T0642 | message | \|\| value === | |
| T0643 | message | ? value : | |
| T0644 | message | automatic ({…}) | |
| T0645 | message | Theme: {…}. Switch to {…} | |

## src/main.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0646 | message | Missing #app element in index.html | |

## src/model/baseplateParams.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0647 | message | 24 cells are 1008 mm, a drawer of 1 m | |
| T0648 | message | 0.4 mm is the owner's smallest base (the plate is then 5.05 mm tall); 8 mm is the script's limit | |
| T0649 | message | 8.1 keeps 0.75 mm of wall at the foot edge | |
| T0650 | message | 3.9 mm is the script's limit | |
| T0651 | message | 6.1 mm like the corner pocket (owner, 3 November 2026); 10 mm is the largest the cell holds | |
| T0652 | message | 2 mm is the project's default; 5 mm is the script's limit | |
| T0653 | message | 0.1 mm is the owner's smallest clearance on the baseplate; 0.6 mm is the script's limit | |
| T0654 | message | 3 to 8 mm: the studs the owner tested (3, 5 and 8 mm); the stud is exactly this size | |
| T0655 | message | 2 to 10 mm is the script's range | |
| T0656 | message | 0 switches it off; 1000 mm is a drawer of 1 m | |
| T0657 | message | -1 left, 0 both sides, 1 right | |
| T0658 | message | -1 front, 0 both sides, 1 back | |
| T0659 | message | Corner studs and corner magnets use the same places: switch one off. | |
| T0660 | message | Centre studs and the centre magnet use the same place: switch one off. | |
| T0661 | message | {…} must be between {…} and {…}, got {…}. | |
| T0662 | message | plate_color must be a #rrggbb colour. | |

## src/model/binParams.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0663 | message (label) | None | |
| T0664 | message | 0.8 to 1.6 mm in steps of 0.2 mm; the least gap between dividers and to the walls is the thickness | |
| T0665 | message | up to the lower edge of the step under the stacking lip, like the scoop | |
| T0666 | message | 12 cells is the script's limit | |
| T0667 | message | 85 units fill the largest build height of a custom printer (600 mm); the bed check limits it to your printer | |
| T0668 | message | 1.2 mm is the project's default; the stacking lip needs a wall below 2.6 mm | |
| T0669 | message | 0.8 mm is the project's default; 5 mm is the script's limit | |
| T0670 | message | 1.2 mm is the project's default; 3 mm is the script's limit | |
| T0671 | message | 8.1 keeps 0.75 mm of wall at the foot edge | |
| T0672 | message | 3.9 mm is the script's limit | |
| T0673 | message | 6.1 mm like the corner pocket (owner, 3 November 2026); 10 mm is the largest the foot holds | |
| T0674 | message | 2 mm is the project's default; 5 mm is the script's limit | |
| T0675 | message | 0.2 mm is the project's default; 0.6 mm is the script's limit | |
| T0676 | message | 3.1 to 8.1 mm: a stud of 3 to 8 mm plus 0.1 mm; the user can make the hole larger | |
| T0677 | message | > & Partial<Pick<BinParams, | |
| T0678 | message | \|\| p.label_slot === | |
| T0679 | message | With a scoop the label sits opposite it | |
| T0680 | message | At most {…} dividers are possible, got {…}. | |
| T0681 | message | Divider {…} | |
| T0682 | message | {…} must be at least {…} mm high. | |
| T0683 | message | {…} is higher than the bin allows ({…} mm, up to the step under the stacking lip). | |
| T0684 | message | {…} needs a position. | |
| T0685 | message | {…} collides with a wall or with another divider: keep at least {…} mm of room. | |
| T0686 | message | {…} must be between {…} and {…}, got {…}. | |
| T0687 | message | {…} must be a #rrggbb colour. | |
| T0688 | message | The scoop needs a floor lower than the top of the body: lower the floor or make the bin taller. | |
| T0689 | message | && p.lip_style !== | |
| T0690 | message | A label needs the stacking lip: its plate rests on the lip. Choose the stacking lip, or switch the label slot off. | |

## src/model/connectorParams.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0691 | message | Choose a connector variant. | |
| T0692 | message | copies must be between {…} and {…}. | |
| T0693 | message | plate_color must be a #rrggbb colour. | |

## src/model/labelParams.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0694 | message (short name) | Text | |
| T0695 | message | the plate is 1 mm thick: 0.4 mm of plate stay under a flush inlay | |
| T0696 | message | {…} must be between {…} and {…}, got {…}. | |
| T0697 | message | {…} is out of range. | |
| T0698 | message | {…} must be a #rrggbb colour. | |
| T0699 | message | Text depth {…} mm is too large for a {…} mm plate: leave at least {…} mm of plate under engraved or flush text. | |
| T0700 | message | The label rests on the stacking lip of the bin. Choose the stacking lip in the bin, then the label fits. | |

## src/model/lidParams.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0701 | message (short name) | Text | |
| T0702 | message (short name) | Inter | |
| T0703 | message | IBM Plex Mono | |
| T0704 | message | IBM Plex Sans SemiBold | |
| T0705 | message | 12 cells is the script's limit | |
| T0706 | message | 2.25 mm is the usable space of the first 7 mm layer (Gridfinity spec) | |
| T0707 | message | 6 units is the script's limit | |
| T0708 | message | 8.1 keeps 0.75 mm of wall at the foot edge | |
| T0709 | message | 3.9 mm is the script's limit | |
| T0710 | message | 30 mm is the script's limit | |
| T0711 | message | 3 mm is the script's limit | |
| T0712 | message | 5 mm is the smallest label text; 30 mm is the script's limit | |
| T0713 | message | 40 mm is the script's limit | |
| T0714 | message | 10 times is the script's limit | |
| T0715 | message | 20 mm is the script's limit | |
| T0716 | message | 0.6 mm is the project's default; 2 mm is the script's limit | |
| T0717 | message | 0.4 mm is two layers; 1.2 mm is the script's limit | |
| T0718 | message | a full turn either way | |
| T0719 | message | {…} must be between {…} and {…}, got {…}. | |
| T0720 | message | {…} is out of range. | |
| T0721 | message | {…} must be a #rrggbb colour. | |
| T0722 | message | Label depth {…} mm is too large for a {…} mm plate: leave at least {…} mm of plate under engraved or flush labels. | |
| T0723 | message | && p.lip_mode === | |
| T0724 | message | corner_len must be at most half of the shorter side. | |

## src/model/modelFile.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0725 | message | IBM Plex Mono | |
| T0726 | message | IBM Plex Sans SemiBold | |
| T0727 | message | {…} is not a saved model. Open a .json file that this app saved. | |
| T0728 | message | && type !== | |
| T0729 | message | {…} is not a lid, a baseplate, a bin or a set. Only those can be opened in this version. | |
| T0730 | message | {…} has no schema version. It cannot be opened safely. | |
| T0731 | message | {…} was saved by a newer version of the app (schema {…}). Update the app, then open it again. | |
| T0732 | message | ? migrated.svgName : | |
| T0733 | message | ? migrated.name : | |
| T0734 | message | {…} is a set without any bin. It cannot be opened. | |

## src/model/setParams.ts

| ID | Kind | Current text | Your text |
|---|---|---|---|
| T0735 | message | Bin {…} × {…} × {…} | |
| T0736 | message | Bin {…} ({…}) is {…} × {…} cells and does not fit at column {…}, row {…} of a {…} × {…} plate. | |
| T0737 | message | Bin {…} ({…}) lies on bin {…} ({…}). | |

