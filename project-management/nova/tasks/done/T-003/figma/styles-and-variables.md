# AlignUI Figma: remaining variables and styles (T-003)
Read: 2026-12-03T12:37:10Z · figwright (get_styles, get_variable_defs), file "Align UI ✦ Design System [2.0] (Copy) UISDK", 0 official calls
Raw answers: spikes/read.json (styles), spikes/vars.json (variables). Page data and CSS are generated from them by spikes/gen.mjs.

- 04-Radius (FLOAT, one mode): radius-0 2 4 6 8 10 12 16 20 24 28, radius-full 999 · scope CORNER_RADIUS
- 05-Spacing (FLOAT, one mode): spacing-0 2 4 6 8 10 12 14 16 24 32 40 48
- Effect styles (27): regular-shadow/x-small, medium · card-shadow/large · custom-shadows/large, medium, x-small, small · colored-shadows/gray, blue, purple, orange, green, primary · components/tooltip, buttons/{primary,important,error}-focus, fancy-buttons/{neutral,primary,error,stroke}, toggle/switch, custom-button/Button, Button (Hover), custom-input/Input (Default), (Hover), (Active). Layers bottom first; colours bound to 01-Tokens variables where noted in the data.
- Paint styles: fancy/{neutral,primary,error}/{default,hover,focus} (solid token + white linear 180deg at 16/24%, focus reversed), linear/12…96 (white N% → 0, 180deg); Template/* × 20 are IMAGE fills, left out (Hamna Amir, 2026-12-03).
- Grid styles (4, at 1440): Sidebar Collapsed (12 × 86, gutter 24, offset 112; 1 × 80), Sidebar Expanded (12 × 70, offset 304; 1 × 272), Sidebar & Submenu (12 × 64, offset 376; 1 × 344), Topbar (12 × 80 centred; 2 stretch, offset 44); each also has a hidden 4 px GRID.
- No border-width variables or styles exist in the file.
- Flags: colored-shadows/blue layers Y10/Y20 bound to shadow/primary-shadow-4/-6; colored-shadows/gray inner shadow hidden (shadow-6). Input (Active) ring spread 1.399999976 → 1.4.
