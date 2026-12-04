# AlignUI component list

Requirement 2 of R-003 (AlignUI components built on UI SDK). Every component in the AlignUI Figma file, with its variants, sizes and states, matched to the UI SDK component it builds on, in the order we build them.

- **Figma file:** [Align UI ✦ Design System 2.0 (Copy) UISDK](https://www.figma.com/design/HyNXdNXNr25ozQi9fV4oGu/Align-UI-%E2%9C%A6-Design-System--2.0---Copy--UISDK), the "Base Components" pages. Read 2026-12-04.
- **Builds on** names the UI SDK component (its docs are in `node_modules/@ui-sdk/react/docs/components/`). "Built from UI SDK core" means UI SDK has no matching component, so it is built from UI SDK's core behaviours (`node_modules/@ui-sdk/react/docs/core.md`), and its **Core behaviours** line says which ones, in plain words. "None: shown only" means it takes no focus, keys or presses.
- **Needs** names the other components on this list that sit inside it in Figma. Each is built before the component that holds it.
- **Moved here** marks a small shared piece (Badge, Avatar, Tag, Key Icon, Stepper Dot and the like) placed just before the first group that needs it, instead of in "The rest" where it would otherwise be (team decision, 2026-12-04).
- **Node ids** are the Figma component set (or component) ids. Open one with `?node-id=` and the id with `:` written as `-` (for example `129:1422` is `node-id=129-1422`).
- Sizes are written as Figma names them: a number in brackets is the height in pixels.
- Colours stay exactly as in Figma (team decision, 2026-12-04). Pairs below WCAG AA contrast are kept and flagged on each component's page.
- This list needs a teammate's approval before any component after the buttons is built.

At a glance: **8 groups, 74 components** (from the 127 component sets and components on the 40 Base Components pages), built on 40 UI SDK components; 13 are built from UI SDK core, and 2 more in part (the alert on a page, the notification feed items). Six small shared pieces are moved ahead of the groups that need them (nos. 7, 8, 19, 20, 36, 37).

---

## Group 1 · Buttons

Figma pages: Button (`129:605`), Button Group (`225:2363`).

### 1. Button
- Figma: `129:1422` (Buttons, 384 variants)
- Builds on: **Button**
- Kinds: Primary, Neutral, Error
- Styles: Filled, Stroke, Lighter, Ghost
- Sizes: Medium (40), Small (36), X-Small (32), 2X-Small (28)
- States: default, hover, focus, disabled
- Options: icon only

### 2. Compact Button
A small icon button.
- Figma: `189:3646` (64 variants)
- Builds on: **Button**
- Styles: Stroke, Ghost, White, Modifiable
- Sizes: Large (24), Medium (20)
- States: default, hover, active, disabled
- Options: full radius

### 3. Link Button
- Figma: `168:4889` (80 variants)
- Builds on: **Button** (shown as a link when it goes to a page)
- Styles: Gray, Black, Primary, Error, Modifiable
- Sizes: Medium (20), Small (16)
- States: default, hover, focus, disabled
- Options: underline

### 4. Fancy Button
- Figma: `181:5291` (36 variants)
- Builds on: **Button**
- Kinds: Neutral, Primary, Destructive, Basic
- Sizes: Medium (40), Small (36), X-Small (32)
- States: default, hover, disabled

### 5. Social Button
- Figma: `180:4264` (84 variants)
- Builds on: **Button**
- Brands: Apple, X (Twitter), Google, Facebook, LinkedIn, GitHub, Dropbox
- Styles: Filled, Stroke
- States: default, hover, focus
- Options: icon only

### 6. Button Group
Buttons joined in one row; an item can show as pressed (Active).
- Figma: group `493:8644`, items `226:4669`
- Builds on: **Button** (the joined row is one named group of buttons); an item that stays pressed, like Bold or Italic, on **Toggle** (several can be on at once); an item that opens a list, like a font name with ▾, on **Menu**
- Group: 2 to 6 items; sizes Small (36), X-Small (32), 2X-Small (24)
- Items: states default, hover, active, disabled; options icon only, left icon, right icon
- In Figma: a text-format row (a font menu, then Bold, Italic and Underline, which can all be on), a date filter (a menu, then a button), and the Pagination and Content Divider buttons (plain buttons).

---

## Before group 2 · Shared pieces

### 7. Avatar
Moved here: Tag (no. 8), which Tag Input holds, shows an Avatar. Later the cards, selects and menus hold it too.
- Figma: page `210:4129`, avatar `245:18786`, bottom status `245:18721`, top status `245:18697`
- Builds on: **Avatar**
- Sizes: 80, 72, 64, 56, 48, 40, 32, 24, 20
- Fills: image, solid background, memoji, illustration, initials, icon
- Bottom status: Online, Offline, Busy, Away, Company
- Top status: Verified, Pin, Favorite, Add, Remove, Notification

### 8. Tag
Moved here: Tag Input (no. 15) is made of Tags.
- Figma: page `417:12348`, set `431:16147` (96 variants)
- Builds on: built from UI SDK core (its dismiss icon is a **Button**)
- Core behaviours: the tag itself is shown only. Its dismiss icon is a button named "Remove" and the tag's text, which reports the tag's removal as a change. When the removed tag's button had focus, focus moves to the next tag, or to the field when none is left (focus recovery). Inside Tag Input, Token Input handles typing, Backspace and the arrow keys.
- Needs: Avatar (no. 7)
- Types: Basic, Left Icon, Avatar, Country, Brand, Company
- Styles: Stroke, Gray
- States: default, hover, active, disabled
- Options: dismiss icon

---

## Group 2 · Text inputs

Figma pages: Text Input (`266:5230`), Text Area (`434:6100`), and the field pieces on Key Components (`263:1844`).

### 9. Label
- Figma: `266:2814`
- Builds on: **Label** (inside **Field**)
- Needs: Link Button (no. 3)
- States: normal, disabled

### 10. Hint Text
The line under a field: help, or the error.
- Figma: `266:5284`
- Builds on: **Field** (its description and error)
- States: default, error, disabled

### 11. Password Strength
Moved up in this group: the Password type of Text Input (no. 12) holds it.
- Figma: `327:8202`
- Builds on: **Meter**
- Strengths: empty, weak, moderate, strong

### 12. Text Input
- Figma: `266:5251` (216 variants)
- Builds on: **Input** (inside **Field**); the Password type on **Password Input**; the Date type opens **Date Picker**
- Needs: Label (no. 9), Hint Text (no. 10), Password Strength (no. 11), Button (no. 1), Link Button (no. 3); later, Compact Select for Input (no. 34) and Inline Select (no. 35)
- Types: Basic, Email, Phone, Card, Website, Amount, Date, Search, Password, Button, Dropdown, Emoji
- Sizes: Medium (40), Small (36), X-Small (32)
- States: placeholder, hover, focus, filled, disabled, error
- Note: two types hold a Compact Select for Input (no. 34) and one an Inline Select (no. 35). Those are whole selects, not small pieces: their lists use the Dropdown Items (no. 31), which hold checkboxes, switches and badges. So they stay in the select group, and those three types are finished once it is built.

### 13. Character Counter
Moved up in this group: Text Area (no. 14) holds it.
- Figma: `435:5712`
- Builds on: **Field** (its character count)
- States: default, error, disabled

### 14. Text Area
- Figma: `435:5725`
- Builds on: **Textarea** (inside **Field**)
- Needs: Label (no. 9), Hint Text (no. 10), Character Counter (no. 13), Link Button (no. 3)
- States: default, hover, focus, filled, disabled, error

### 15. Tag Input
A field that turns what you type into tags.
- Figma: `428:4860`
- Builds on: **Token Input**
- Needs: Tag (no. 8), Label (no. 9), Hint Text (no. 10), Link Button (no. 3)
- Sizes: Medium (40), Small (36), X-Small (32)
- States: default, hover, focus, filled, disabled, error

### 16. Counter Input
A number field with minus and plus buttons.
- Figma: `428:5656`
- Builds on: **Number Input**
- Needs: Compact Button (no. 2), Label (no. 9), Hint Text (no. 10), Link Button (no. 3)
- Sizes: Medium (40), Small (36), X-Small (32)
- States: default, hover, focus, filled, disabled, error

### 17. Digit Input
One box per digit, for a one-time code.
- Figma: `429:5172`
- Builds on: **OTP Input**
- States: default, hover, focus, filled, disabled, error

### 18. Inline Input
A field with no box, edited in place.
- Figma: `429:5195`
- Builds on: **Input**
- Needs: Compact Button (no. 2)
- States: default, hover, focus, filled, disabled, error

---

## Before group 3 · Shared pieces

### 19. Badge
Moved here: Checkbox Label and Checkbox Card (nos. 22, 23) hold it, and so do the radio, switch and select groups after them.
- Figma: page `119:2863`, set `118:2324` (440 variants)
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. Its text (or number) is read as part of what it sits on. The dot and the icons are hidden from screen readers. Disabled is only a look.
- Types: Basic, With Dot, Left Icon, Right Icon
- Styles: Filled, Light, Lighter, Stroke
- Colours: Gray, Blue, Orange, Red, Green, Yellow, Purple, Sky, Pink, Teal
- Sizes: Medium (20), Small (16)
- Options: number, disabled

### 20. Key Icon and Payment Icon
An icon in a coloured tile.
Moved here: Checkbox Card (no. 23) holds a Key Icon, and so do the radio and switch cards, Popover, Table and the content pieces.
- Figma: key icons `263:1850`, payment icons `2942:9995`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. Hidden from screen readers when the text beside it already names the thing; otherwise one image with a name (for example "Electricity").
- Key icons: styles Stroke, Lighter; colours Blue, Gray, Orange, Red, Green, Yellow, Purple, Pink, Teal; sizes 2X-Large (64), X-Large (56), Large (48), Medium (40), Small (32)
- Payment icons: Water, Gas, Electricity, Donate, Internet, Phone, Rent, Tax

---

## Group 3 · Checkbox

Figma page: Checkbox (`227:1986`).

### 21. Checkbox
- Figma: `227:2002`
- Builds on: **Checkbox**
- Sizes: Medium, Small
- States: default, hover, focused, disabled; each unchecked, checked and indeterminate

### 22. Checkbox Label
A checkbox with its label and an optional description.
- Figma: `231:4897`
- Builds on: **Checkbox**
- Needs: Checkbox (no. 21), Badge (no. 19), Link Button (no. 3)
- Options: checked, description on or off, flipped (box on the right)

### 23. Checkbox Card
- Figma: `261:3896`
- Builds on: **Checkbox**
- Needs: Checkbox (no. 21), Badge (no. 19), Key Icon (no. 20), Avatar (no. 7)
- Types: Basic, Left Icon, Avatar, Card Provider, Brand, Company
- States: default, hover, active, disabled

---

## Group 4 · Radio

Figma page: Radio (`515:3884`).

### 24. Radio
- Figma: `515:4242`
- Builds on: **Radio**
- States: default, hover, focused, disabled; each off and on

### 25. Radio Label
- Figma: `515:4282`
- Builds on: **Radio**
- Needs: Radio (no. 24), Badge (no. 19), Link Button (no. 3)
- Options: selected, description on or off, flipped

### 26. Radio Card
- Figma: `515:4347`
- Builds on: **Radio**
- Needs: Radio (no. 24), Badge (no. 19), Key Icon (no. 20), Avatar (no. 7)
- Types: Basic, Left Icon, Avatar, Card Provider, Brand, Company
- States: default, hover, active, disabled

---

## Group 5 · Switch

Figma page: Switch (`379:6649`).

### 27. Switch
- Figma: `385:4086`
- Builds on: **Switch**
- States: default, hover, pressed, disabled; each off and on

### 28. Switch Label
- Figma: `385:4580`
- Builds on: **Switch**
- Needs: Switch (no. 27), Badge (no. 19), Link Button (no. 3)
- Options: on, description on or off, flipped

### 29. Switch Card
- Figma: `385:4733`
- Builds on: **Switch**
- Needs: Switch (no. 27), Badge (no. 19), Key Icon (no. 20), Avatar (no. 7)
- Types: Basic, Left Icon, Avatar, Card Provider, Brand, Company
- States: default, hover, active, disabled

### 30. Integration Switch
A card for connecting an app, with a switch.
- Figma: `3678:14609`
- Builds on: **Switch**
- Needs: Switch (no. 27), Badge (no. 19), Button (no. 1)
- Layouts: horizontal, vertical; styles Card, List

---

## Group 6 · Select

Figma pages: Select (`270:1084`), and the list items on Dropdown (`166999:140904`), which every select popup and the Dropdown menu (no. 42) use.

### 31. Dropdown Items
The rows of a select or menu popup.
- Figma: items `379:6629`, extra rows `414:8031`
- Builds on: **Select** items (and **Menu** items for the Dropdown menu)
- Needs: Checkbox (no. 21), Switch (no. 27), Badge (no. 19), Avatar (no. 7), Button (no. 1), Link Button (no. 3)
- Items: types Basic, Country, Avatar, Provider, Brand, Company; sizes Small (36), Large (56); states default, hover, selected, selected hover, disabled
- Extra rows: Search, Button, Caption; states default, hover, active, active hover

### 32. Select
- Figma: `270:1085` (108 variants)
- Builds on: **Select**
- Needs: Label (no. 9), Hint Text (no. 10), Badge (no. 19), Avatar (no. 7), Link Button (no. 3); its list, Dropdown Items (no. 31)
- Types: Basic, Country, Avatar, Provider, Brand, Company
- Sizes: Medium (40), Small (36), X-Small (32)
- States: default, filled, hover, focus, disabled, error

### 33. Compact Select
- Figma: `377:5083`
- Builds on: **Select**
- Needs: Badge (no. 19); its list, Dropdown Items (no. 31)
- Types: Icon, Country, Basic
- Sizes: Medium (40), Small (36), X-Small (32)
- States: placeholder, filled, hover, focused, disabled, error

### 34. Compact Select for Input
The select that sits inside a Text Input (country code, currency).
- Figma: `307:16883`
- Builds on: **Select**
- Needs: its list, Dropdown Items (no. 31)
- Sizes: Medium (40), Small (36), X-Small (32)
- States: default, hover, active, disabled

### 35. Inline Select
- Figma: `332:4537`
- Builds on: **Select**
- Needs: its list, Dropdown Items (no. 31)
- Types: Icon, Country
- States: default, hover, active, disabled

---

## Before group 7 · Shared pieces

### 36. Stepper Dot
Moved here: the Modal, Drawer and Popover footers (nos. 38, 40, 41) hold it.
- Figma: `479:14398`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. One image named with the step, for example "Step 2 of 3"; the dots themselves are hidden from screen readers.
- States: 1st, 2nd or 3rd active
- Sizes: Small, X-Small

### 37. Content Divider
Moved here: the Drawer header (no. 40) holds it, and so does the vertical Tab Menu.
- Figma: page `414:4397`, set `414:4401`
- Builds on: **Separator** (the button types hold a **Button**)
- Needs: Button (no. 1), Button Group (no. 6)
- Types: Line, Line Spacing, Text & Line, Text, Solid Text, Icon Button, Icon Button Group, Text Button, Text Button Group

---

## Group 7 · Overlays

Figma pages: Modal (`466:4630`), Drawer (`486:7366`), Popover (`553:22099`), Dropdown (`166999:140904`), Tooltip (`553:14954`), Alert, Notification & Toast (`169:2358`).

### 38. Modal
- Figma: header `466:4778`, footer `472:566`, overlay `480:2474`
- Builds on: **Dialog**
- Needs: header, Compact Button (no. 2); footer, Button (no. 1), Link Button (no. 3), Checkbox and Checkbox Label (nos. 21, 22), Switch and Switch Label (nos. 27, 28), Badge (no. 19), Stepper Dot (no. 36)
- Header: types Basic, Left Icon, Error, Warning, Success, Information; sizes Medium (80), Small (56)
- Footer: types Basic, Checkbox, Information, Toggle, Stepper, Link Button, Stretch

### 39. Status Modal
A modal that asks to confirm or reports a result.
- Figma: `480:1372`
- Builds on: **Alert Dialog**
- Needs: the Modal footer (no. 38), Checkbox and Checkbox Label (nos. 21, 22), Badge (no. 19), Button (no. 1)
- Statuses: Error, Warning, Information, Success
- Layouts: horizontal, vertical

### 40. Drawer
- Figma: header `3187:2897`, footer `4096:21416`
- Builds on: **Drawer**
- Needs: header, Badge (no. 19), Compact Button (no. 2), Link Button (no. 3), Content Divider (no. 37); footer, Button (no. 1), Link Button (no. 3), Checkbox and Checkbox Label (nos. 21, 22), Switch and Switch Label (nos. 27, 28), Badge (no. 19), Stepper Dot (no. 36)
- Header: types Basic, Left Icon; sizes Small, Large
- Footer: types Stretch, Basic, Checkbox, Toggle, Stepper, Link Button

### 41. Popover
- Figma: popover `4431:81573`, footer `4456:83048`
- Builds on: **Popover**
- Needs: Key Icon (no. 20), Compact Button (no. 2), Button (no. 1); footer, Stepper Dot (no. 36)
- Placements: top left, top center, top right, bottom left, bottom center, bottom right, right top, right, right bottom, left top, left, left bottom
- Footer: types Stepper, Stretch, Text Stepper

### 42. Dropdown (menu)
A menu of actions opened from a button; its rows are the Dropdown Items (no. 31).
- Figma: page `166999:140904`, items `379:6629`, `414:8031`
- Builds on: **Menu**
- Needs: Dropdown Items (no. 31)

### 43. Tooltip
- Figma: `2604:269` (48 variants)
- Builds on: **Tooltip**
- Needs: Compact Button (no. 2)
- Placements: top left, top center, top right, bottom left, bottom center, bottom right, right, left
- Sizes: 2X-Small (24), X-Small (34), Large
- Options: dark

### 44. Alert, Notification and Toast
- Figma: `169:2399` (60 variants)
- Builds on: **Toast** (as a toast or notification); on a page, as an alert, built from UI SDK core
- Core behaviours (the alert on a page): a status message. Error is read out at once (an alert); the others wait for a pause (a status). When it appears after something the person did, it is announced (announcements); one that is there when the page opens is not. Its link is a Link Button, which keeps its own Tab stop.
- Needs: Link Button (no. 3)
- Statuses: Error, Warning, Success, Information, Feature
- Styles: Filled, Light, Lighter, Stroke
- Sizes: X-Small (32), Small (36), Large

---

## Group 8 · The rest, most used first

### 45. Status Badge
- Figma: `171:5100`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. The status is in its text, and the dot is hidden from screen readers, so colour is never the only sign.
- Statuses: Completed, Pending, Failed, Information, Disabled
- Styles: Stroke, Light
- Options: with dot

### 46. Avatar Group
- Figma: group `581:6198`, compact group `2906:14962`
- Builds on: **Avatar** (several, overlapped)
- Needs: Avatar (no. 7)
- Group sizes: 80, 72, 64, 56, 48, 40, 32, 24, 20
- Compact group: styles Default, Stroke; sizes 40, 32, 24

### 47. Tab Menu
- Figma: page `553:734`; horizontal `3511:9958` with items `3511:9832`; vertical `3516:10411` with items `3515:10326`
- Builds on: **Tabs**
- Needs: Badge (no. 19), Compact Button (no. 2), Content Divider (no. 37)
- Horizontal: 2 to 6 tabs
- Vertical: styles Card, List; 2 to 8 tabs
- Items: states default, hover; each active or not

### 48. Segmented Control
- Figma: page `553:14953`, control `2604:114`, items `2603:2062`
- Builds on: **Segmented Control**
- Needs: Label (no. 9), Link Button (no. 3)
- Control: options left icon, icon only
- Items: types Default, Left Icon, Only Icon; states default, hover, active, disabled

### 49. Accordion
- Figma: page `210:4006`, set `210:4022`
- Builds on: **Accordion**
- States: default, hover, active
- Options: icon flipped

### 50. Pagination
- Figma: page `486:8465`, cells `513:3681`, group `513:3892`
- Builds on: **Pagination**
- Needs: Button (no. 1), Button Group items (no. 6), Compact Select (no. 33), Badge (no. 19)
- Group: types Basic, Group, Full Radius
- Cells: states default, hover, selected, disabled; option full radius

### 51. Breadcrumbs
- Figma: page `447:8760`, group `447:8832`, items `447:8767`
- Builds on: built from UI SDK core
- Core behaviours: a navigation area named "Breadcrumb" holding a list. Each item is a link and Tab moves link to link; the last item is the current page (marked as current) and is not a link. The dividers are hidden from screen readers. No arrow keys.
- Group: dividers arrow, slash, dot; 3 to 5 items
- Items: states default, hover, active; options text, icon

### 52. Progress Bar
- Figma: page `450:17758`, bar `450:17821`, label `515:3758`, line `450:17810`
- Builds on: **Progress**
- Needs: Link Button (no. 3, in the label)
- Values: 0% to 100% in steps of 10
- Line colours: Blue, Red, Orange, Green, empty
- Label: on top or on the right; option bottom text

### 53. Circular Progress Bar
- Figma: `466:4652`
- Builds on: **Progress**
- Values: 0%, 25%, 50%, 75%, 100%
- Sizes: 80, 72, 64, 56, 48

### 54. Slider
- Figma: page `2604:3416`, slider `2617:1169`, range slider `2617:1588`
- Builds on: **Slider**
- Needs: Tooltip (no. 43)
- One thumb or a range (two thumbs)

### 55. Date Picker
The calendar panel, for one date or a range.
- Figma: page `435:8548`; picker `446:7414`, day cells `437:175`, day labels `3118:24556`, period range `443:336`, date selector `442:192`
- Builds on: **Calendar**; opened from a field, **Date Picker**
- Needs: Button (no. 1), Compact Button (no. 2)
- Types: Date Picker, Range Picker
- Day cells: basic or range; active, hover, disabled, marked
- Period range (preset list): default, hover, active
- Date selector (month bar): left and right arrows on or off

### 56. Time Picker
A panel of time slots to pick from.
- Figma: page `164611:83414`; items `165483:5687`, duration `165483:6046`, status `165596:41348`; the whole panel in Examples `165641:19378`
- Builds on: **Popover** (the panel: a header with the chosen time and a close button, and a Cancel and Apply footer); the slot list on **Listbox**, in a **Scroll Area**; Duration and Status are each their own single-choice row, a horizontal **Listbox**
- Items: states default, hover, active, disabled; text right or centred
- Duration (15 min, 30 min, 1 hours, 12 hours): states default, hover, active, disabled
- Status: Available, Busy, In meeting, Offline; states default, hover, selected, disabled

### 57. File Format Icon
Moved up two places: File Upload (no. 58) holds it.
- Figma: `450:17234`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. Hidden from screen readers when the file name beside it already says the type; otherwise one image named by its format (for example "PDF file").
- Colours: Red, Orange, Yellow, Green, Teal, Blue, Purple, Pink, Gray
- Sizes: Medium (40), X-Small (32)

### 58. File Upload
- Figma: page `450:9364`; area `450:9413`, file cards `451:409`
- Builds on: **File Input** (the cards show their progress with **Progress**)
- Needs: File Format Icon (no. 57), Progress Bar (no. 52), Button (no. 1), Compact Button (no. 2), Link Button (no. 3)
- Area: default, hover
- File cards: in progress, success, error

### 59. Image Upload
- Figma: `452:653`
- Builds on: **File Input**
- Needs: Avatar (no. 7), Button (no. 1)
- Types: Avatar, Company
- States: empty, uploaded
- Layouts: vertical, horizontal

### 60. Rating
Stars or hearts, shown or chosen.
Moved up from after Filter: Table's rating cells (no. 61) hold it.
- Figma: page `532:4130`; rating & review `532:4340`, items `532:4137`, cell `532:4160`
- Builds on: **Rating**
- Needs: Link Button (no. 3, in rating & review)
- Types: Star, Heart
- Rating & review: only ratings, vertical, horizontal
- Items (shown): empty line, empty filled, half, full
- Cells (chosen): default, hover, selected

### 61. Table
- Figma: page `553:14955`; row cell `553:22175`, header cell `587:5793`, sorting icons `581:2327`
- Builds on: built from UI SDK core
- Core behaviours: a table with column headers. A column that sorts has a header button that reports the sort (column and direction) as a change, marks the header as sorted up or down, and announces the new order once it is sorted. Rows are picked with the Checkbox in each row (or a Radio, where only one row can be picked) and the one in the header, which picks every row and shows indeterminate when only some are picked (selection: choose many, select all); a picked row shows Active. The controls inside cells keep their own Tab stops, and Tab moves through them in reading order; there is no arrow-key move between cells, since this is a table to read, not a spreadsheet. Hover is only a look.
- Needs: Checkbox (no. 21), Radio (no. 24), Switch (no. 27), Button (no. 1), Compact Button (no. 2), Avatar (no. 7), Avatar Group (no. 46), Key Icon (no. 20), File Format Icon (no. 57), Badge (no. 19), Status Badge (no. 45), Progress Bar (no. 52), Rating (no. 60)
- Row cells: states default, hover, active; priorities Leading, Regular, Passive, None; contents none, button, button group, toggle, rating, progress bar, status badge, badge group, avatar group; sizes X-Large (64), Large (48)
- Header cells: default, disabled, empty
- Sorting: none, up, down

### 62. Step Indicator
- Figma: page `479:14388`; horizontal `3507:28` with items `3505:3498`; vertical `3507:227` with items `3507:190`; sidebar `3507:560`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. The steps are a numbered list; the current step is marked as the current step and completed ones are named as done (for example "Step 1, completed"). The sidebar's button is a Button with its own Tab stop.
- Needs: Button (no. 1, in the sidebar)
- Horizontal and vertical: 3 to 5 steps
- Items: default, active, completed

### 63. Banner
A full-width message at the top of a page.
- Figma: page `224:2224`, set `224:2249`
- Builds on: built from UI SDK core
- Core behaviours: a status message. Error is read out at once (an alert); the others wait for a pause (a status). When it appears after the page has opened it is announced (announcements); one that is there when the page opens is not. Its link is a Link Button, which keeps its own Tab stop.
- Needs: Link Button (no. 3)
- Statuses: Error, Warning, Success, Information, Feature
- Styles: Filled, Light, Lighter, Stroke

### 64. Command Menu
- Figma: page `4152:24764`; search input `4187:559`, items `4171:15653`, footer `4172:16590`
- Builds on: **Command** (in a **Dialog**)
- Needs: Badge (no. 19), Avatar (no. 7), Compact Button (no. 2), Link Button (no. 3)
- Search input: default, hover, active
- Items: types Basic, Avatar, Left Icon, Brand, Company, Country; states default, hover; sizes Small (48), Medium (64)

### 65. Filter
- Figma: page `3880:66172`; horizontal `4370:6018`; vertical items `4379:1183`, header `4379:2209`, footer `4415:863`; the vertical panel `4415:27034`
- Builds on: horizontal, **Toolbar**; vertical, **Tabs** (vertical, one filter group open at a time) in a **Popover**
- Needs: Button (no. 1), Button Group (no. 6), Link Button (no. 3), Text Input (no. 12) with its Label and Hint Text (nos. 9, 10), Segmented Control (no. 48), Select (no. 32), Badge (no. 19)
- Horizontal: types Calendar, Table
- Vertical items: default, hover, active
- Note: the vertical panel (filter groups Date, Customers, Amount, Categories, Accounts beside one open group, with a Clear header and a button footer) is drawn hidden on the Filter page, so Figma does not show what opens it. The Popover, opened from the horizontal filter's Filter button, is our reading, for the team to confirm at approval.

### 66. Rating Bar
A row of scores (emoji, numbers, stars or hearts) to pick one from.
- Figma: bar `535:4658`, bar area `535:4994`, bar items `535:4535`
- Builds on: **Rating** (one score, one Tab stop, the arrow keys move it). Stars and hearts fill up to the score; emoji and numbers mark only the one picked. Each item shows its own emoji or number.
- Needs: Rating items (no. 60)
- Types: Emoji, Number, Star, Heart
- Bar: selected or not; items default, hover, selected

### 67. Color Picker
- Figma: page `553:22078`; picker `4456:115795`, spectrum `4456:115425`, sliders `4415:53671`, colour dots `3365:22464`
- Builds on: **Color Picker**
- Sliders: hue, opacity
- Colour dots: Gray, Blue, Orange, Red, Green, Yellow, Purple, Sky, Pink, Teal; states default, hover, selected, disabled

### 68. Rich Editor
The formatting bar of a text editor.
- Figma: page `164611:20259`; editor `166926:17605`, items `166251:2701`, colours `166331:4100`
- Builds on: **Toolbar** (its buttons on **Toggle**, its dropdowns on **Menu**)
- Editor: layouts 01 to 04
- Items: types Text, Dropdown, Icon, Colour; states default, hover, active
- Colours: Gray, Blue, Orange, Red, Green, Yellow, Purple, Sky, Pink, Teal

### 69. Scroll
- Figma: page `165475:768`, set `166941:61889`
- Builds on: **Scroll Area**
- Styles: Default, Lighter
- Sizes: Medium, Small, X-Small

### 70. Activity Feed
- Figma: page `164611:26451`; feed `166035:46833`, selected filter `165967:3881`, file items `165967:4028`, comment items `166017:612`, task status items `166035:47290`
- Builds on: **Timeline** (its feed)
- Needs: Avatar (no. 7), Avatar Group (no. 46, compact), Key Icon (no. 20), Compact Button (no. 2), Link Button (no. 3)
- Feed types: Default, File, Comment, Avatar Group, Tasks
- Selected filter: default, hover, active
- File and comment items: default, hover
- Task status: success, warning, pending, error

### 71. Notification Feed
A panel of notifications with tabs.
- Figma: page `4096:21398`; items `4308:731`, tab menu `4349:46656`, header `4308:1004`, footer `4308:5526`
- Builds on: **Popover** (the panel) with **Tabs** (2 to 4 tabs); the items built from UI SDK core
- Core behaviours (the items): a list of notifications, each shown only. The buttons and links inside an item keep their own Tab stops; nothing else takes focus. Hover is only a look.
- Needs: Avatar (no. 7), Badge (no. 19), Button (no. 1), Compact Button (no. 2), Link Button (no. 3), Tab Menu items (no. 47)
- Items: types Basic, File, Button, Message; states default, hover

### 72. Content Label
An avatar or icon with a title and a line under it.
- Figma: `2945:5539` (Key Components page)
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. When it holds a Switch, the Switch takes the focus and is named by the label's title.
- Needs: Avatar (no. 7), Key Icon (no. 20), Badge (no. 19), Switch (no. 27)
- Types: Basic, Left Icon, Avatar, Brand, Company
- Sizes: Medium (40), Large (48)

### 73. Content Card
- Figma: `2942:9503`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only.
- Needs: Avatar (no. 7), Key Icon (no. 20), Badge (no. 19)
- Types: Basic, Left Icon, Avatar, Card Provider, Brand, Company

### 74. Chart Legend
- Figma: legends `2942:9934`, legend dots `2942:9880`
- Builds on: built from UI SDK core
- Core behaviours: none: shown only. A list of series, each named by its text; the dot is hidden from screen readers. Disabled is the look of a series that is off; nothing in Figma presses a legend.
- Colours: Gray, Light Gray, Blue, Orange, Red, Green, Yellow, Purple, Sky, Teal, Pink, and disabled (legends)
- Dot sizes: Medium (20), Small (16)

---

## Not on this list

- **Product Components** (Figma section "Product Components": Navigation `3789:4743`, Page Headers `3829:27858`, Widgets `2950:5881`, Empty States `3860:4301`; 36 component sets). These are the sidebar, top bar, page and section headers, dashboard widgets and their empty states for the HR and finance products, made from the components above. The team will decide whether to build them once the base components are done (team decision, 2026-12-04); until then they stay off this list.
- **Sector Products and Landing Page** sections: example screens and page sections. Screens and templates are out of scope.
- **Core Elements and Assets** sections (colours, type, icons, grid, shadows, motion, radius; brand logos, placeholders, flags, emoji, app store badges, thumbnails): the foundations are R-001; icons and illustrations are out of scope.

## UI SDK components AlignUI has none of

Left as they are, with no design work, page or checks (team decision, 2026-12-04): Autocomplete, Carousel, Collapsible, Combobox, Date Input, Hover Card, Image Cropper, Menubar, Navigation Menu, Resizable, Time Input, Tree, Trigger Menu, Waterfall. (Preferences is a helper for applying user settings, not a component.)
