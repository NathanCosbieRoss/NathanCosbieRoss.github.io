// Shared by lens-drawing.html and lens-calculator.html. Load it before the page's own script.
// Knight Optical stock lenses and their tolerances, from the specifications on knightoptical.com/stock (23 December 2026).
// Each part is [diameter, focal length, centre thickness] in mm, then the radii S1 and S2 where published, then any coating.
// Radii that aren’t published are worked out from the focal length at the given wavelength.
// A null centre thickness is not published.
// For the 31 biconvex lenses, equal radii found this way reproduce the published edge thickness and back focal length to 0.1 mm.
const STOCK = [
  { form: 'biconvex', material: 'N-BK7 (Schott)', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', tTol: 0.2, equivalent: true, parts: {
      'LBV7525': [25, 75, 4.5], 'LBV7512': [12.5, 75, 2.8], 'LBV5025': [25, 50, 6], 'LBV5012': [12.5, 50, 2.4],
      'LBV4040-AV2': [40, 40, 12.4, 'AR R<0.5% 450-900nm'], 'LBV4040': [40, 40, 12.4], 'LBV3022': [22.5, 30, 6.4], 'LBV2525': [25, 25, 8.5],
      'LBV2512': [12.5, 25, 3], 'LBV1512': [12.5, 15, 5.1], 'LBV1212': [12, 12, 5.4], 'LBV1010': [10, 10, 4.5], 'LBV10025': [25, 100, 4],
      'LBV10012': [12.5, 100, 2.6], 'LBV0806': [6, 8, 2.8], 'LBV0111': [111, 125, 30.7], 'LBC10038': [38, 100, 5.1],
  } },
  { form: 'biconvex', material: 'Fused silica', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', tTol: 0.2, parts: {
      'LXS0166': [12.7, 12.7, 5.3, 'AR < 2% @ 340-700nm'], 'LXS0165': [6, 9, 2.4, 'AR < 2% @ 340-700nm'], 'LXS7526': [25, 75, 4.6],
      'LXS7512': [12.5, 75, 3.1], 'LXS5026': [25, 50, 5.6], 'LXS5012': [12.5, 50, 3.1], 'LXS3050': [22.5, 38, 6.5], 'LXS2525': [25, 25, 9.1],
      'LXS2512': [12.5, 25, 4.1], 'LXS1513': [12.5, 15, 4.6], 'LXS1010': [10, 10, 4], 'LXS10026': [25, 100, 4.1], 'LXS10012': [12.5, 100, 2.6],
      'LXS0806': [6, 8, 3.3],
  } },
  { form: 'planoconvex', material: 'N-BK7 (Schott)', wavelength: 587.6, dPlus: 0.25, dMinus: 0.25, quality: '60-40', equivalent: true, parts: {
      'LSQ8575': [75, 85, 25.2, 'AR 400-700nm'], 'LSQ200100': [100, 200, 17, 'AR 400-700nm'], 'LSQ250114': [114, 250, 18.2],
      'LSQ250150': [150, 250, 30], 'LSQ350150': [150, 350, 24], 'LSQ500150': [150, 500, 17.5], 'LSQ500250': [250, 500, 38],
  } },
  { form: 'planoconvex', material: 'N-BK7 (Schott)', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', equivalent: true, parts: {
      'LPV5010': [10, 50, null], 'LPV1512': [12.5, 15, null], 'LPV2512': [12.5, 25, null], 'LPV4012': [12.5, 40, null], 'LPV5025': [25, 50, null],
      'LPV5010-AV2': [10, 50, null, 'AR R<0.5% 450-900nm'], 'LPV5007-AV2': [7.1, 50, null, 'AR R<0.5% 450-900nm'], 'LPV50025': [25, 500, null],
      'LPV4025': [25, 40, null], 'LPV25025': [25, 250, null], 'LPV2016': [16, 20, 5.3], 'LPV20025': [25, 200, null], 'LPV15025': [25, 150, null],
      'LPV12525': [25, 125, null], 'LPV1006': [6, 10, null], 'LPV10025': [25, 100, null], 'LPV0806-AV2': [6, 8, null, 'AR R<0.5% 450-900nm'],
      'LPV0806': [6, 8, null], 'LPV0504': [4, 5, null], 'LPV0260': [60, 150, null], 'LPV0138': [38, 60, null],
  } },
  { form: 'planoconvex', material: 'Fused silica', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', parts: {
      'LXS7525': [25, 75, null], 'LXS5025-AU1': [25, 50, null, 'AR 248-400nm'], 'LXS5025': [25, 50, null], 'LXS50025': [25, 500, null],
      'LXS4025-AU1': [25, 40, null, 'AR 248-400nm'], 'LXS4025': [25, 40, null], 'LXS4012': [12.5, 40, null], 'LXS3025': [25, 30, null],
      'LXS3012': [12.5, 30, null], 'LXS25025': [25, 250, null], 'LXS2012': [12.5, 20, null], 'LXS20025': [25, 200, null], 'LXS1512': [12.5, 15, null],
      'LXS15025': [25, 150, null], 'LXS1006': [6, 10, null], 'LXS10025-AU1': [25, 100, null, 'AR 248-400nm'], 'LXS10025': [25, 100, null],
      'LXS0504': [4, 5, null],
  } },
  { form: 'planoconvex', material: 'N-SF11 (Schott)', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', equivalent: true, parts: {
      'LPV2525-AV2': [25, 25, null, 'AR R<0.5% 450-900nm'], 'LPV2525': [25, 25, null],
  } },
  { form: 'planoconvex', material: 'N-BAK4 (Schott)', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', equivalent: true, parts: {
      'LPV0304': [4, 5.4, null],
  } },
  { form: 'planoconvex', material: 'N-K5 (Schott)', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', parts: {
      'LPV8040': [40, 80, null],
  } },
  { form: 'planoconcave', material: 'N-BK7 (Schott)', wavelength: 587.6, dMinus: 0.1, centring: 5, quality: '40-20', tTol: 0.15, equivalent: true, parts: {
      'LNQ1006': [6, -10, null], 'LNQ1512': [12.5, -15, null], 'LNQ2010': [10, -20, null], 'LNQ5012': [12.5, -50, null], 'LNQ10025': [25, -100, null],
      'LNQ12525': [25, -125, null], 'LNQ20025': [25, -200, null], 'LNQ50025': [25, -500, null], 'LNQ100025': [25, -1000, null],
  } },
  { material: 'Calcium fluoride', wavelength: 632.8, dPlus: 0.2, dMinus: 0.2, tTol: 0.2, rTol: 2, quality: '60-40', parts: {
      'LFL2502': [25, -138.4, 2.1, -59.85, 0], 'LFL2501': [25, -93.2, 2, -40.32, 0], 'LFL2500': [25, -47.2, 3, -20.4, 0],
      'LFL1210': [12.7, 12.9, 6, 10.16, -10.16], 'LFL1213': [12.7, 15, 6, 12, -12], 'LFL2525': [25, 25.4, 10, 20.8, -20.8],
      'LFL2524': [25, 26.8, 10, 21.53, -21.53], 'LFL2050': [20, 46.1, 4, 19.95, 0], 'LFL2552': [25, 48, 6.1, 20.9, 0],
      'LFL2750': [27, 50.1, 6.4, 43.1, -43.1], 'LFL2553': [25, 53.1, 5.7, 22.96, 0], 'LFL3160': [31.5, 63.8, 6.8, 27.5, 0],
      'LFL3070': [30, 67, 6, 57, -57], 'LFL2575': [25, 72.5, 4.6, 31.35, 0], 'LFL3875': [38.1, 78.2, 9, 33.84, 0], 'LFL3876': [38.1, 78.2, 9, 33.84, 0],
      'LFL5080': [50, 79.5, 19.9, 65.6, -65.6], 'LFL1690': [16, 86, 3, 73.9, -73.9], 'LFL2511': [25, 92, 4, 78.94, -78.94],
      'LFL1211': [12.7, 93.2, 2, 40.32, 0], 'LFL5010': [50, 99.4, 10, 43, 0], 'LFL2514': [25, -93, 2, -40.32, 0], 'LFL2510': [25, -93, 2, -40.32, 0],
      'LFL2513': [25, 128, 3, 55.35, 0], 'LFL5013': [50, 131.8, 7.8, 57, 0], 'LFL2515': [25, 141, 3.3, 61, 0], 'LFL4015': [40, 148, 4.1, 64, 0],
      'LFL3816': [38.1, 157.6, 4.5, 68.16, 0], 'LFL2516': [25, 161.3, 3.1, 69.75, 0], 'LFL2521': [25.4, 186.6, 2.64, 80.7, 0],
      'LFL4020': [40, 196.5, 3.3, 85, 0], 'LFL2520': [25, 209, 2.9, 90.39, 0], 'LFL5025': [50, 231, 6.2, 198.9, -198.9],
      'LFL3825': [38.1, 231.2, 3.8, 100, 0], 'LFL2530': [25, 277.5, 2.6, 120, 0], 'LFL4044': [40, 432.4, 2, 187, 0],
      'LFL3847': [38.1, 440.1, 4, 190.35, 0], 'LFL2551': [25, 467.1, 2.4, 202, 0],
  } },
  { material: 'Sapphire (ordinary ray)', wavelength: 587.6, dPlus: 0.1, dMinus: 0.1, tTol: 0.25, centring: 5, aperture: 95, quality: '60-40', parts: {
      'LSA2525': [25.4, 25.4, 6.2, 19.51, 0], 'LSA5025': [25, 50, 4.1, 38.54, 0], 'LSA10025': [25, 100, 3, 77.08, 0],
  } },
  { material: 'Zinc selenide', wavelength: 10600, dPlus: 0.2, dMinus: 0.2, tTol: 0.2, quality: '60-40', parts: {
      'LZN2542': [25.4, 25.5, 4.3, 35.8, 0], 'LZN2530': [25.4, 30.7, 3.3, 43.07, 0], 'LZN2531': [25.4, 30.7, 3.3, 43.07, 0, 'AR/AR 2-15 micron'], 'LZN2565': [25.4, 64.4, 2.9, 90.4, 0],
      'LZN2566': [25.4, 64.4, 2.9, 90.4, 0, 'AR/AR 2-15 micron'], 'LZN2516': [25.4, 153.1, 2.4, 214.7, 0, 'AR/AR 7-14 micron'],
      'LZN2520': [25.4, 194.4, 2.3, 272.7, 0], 'LZN2521': [25.4, 194.4, 2.3, 272.7, 0, 'AR/AR 7-14 micron'], 'LZN2525': [25.4, 249.5, 2.2, 350, 0],
      'LZN2526': [25.4, 249.5, 2.2, 350, 0, 'AR/AR 7-14 micron'], 'LZN1328': [13, 285.1, 4, 400, 0], 'LZN5400': [5, 401.1, 1, 562.6, 0],
      'LZN2550': [25.4, 501.2, 2.2, 703.1, 0], 'LZN2551': [25.4, 501.2, 2.2, 703.1, 0, 'AR/AR 7-14 micron'],
  } },
];
// Lenses that can't be modelled, and why.
const NOT_DRAWABLE = [
  { why: 'Knight Optical doesn’t publish the radii of its doublets, so this one can’t be modelled.', parts: ['LDB0504', 'LDB0806', 'LDB1006', 'LDB1306', 'LDB1606', 'LDB2005', 'LDB2505', 'LDB2506', 'LDB4006', 'LDB4010', 'LDB5025', 'LDB7525', 'LDB10025', 'LDB10040', 'LDB25050', 'LDB500110'] },
];
// Parts whose radii and centre thickness are assumed because the published figures don’t agree.
const ASSUMED_SIZES = ['LZN2531'];

// Product page of each part. Every address ends in the part number.
const PRODUCT_PAGES = Object.fromEntries(`
biconvex-lens-uv-fused-silica-source-lens-ref-200-166-arat340nm-see-spec-uv-fused-silica-lxs0166
biconvex-lens-uv-fused-silica-photodetector-lens-ref-200-165-arat340nm-see-spec-lxs0165
biconvex-lens-uvfs-25mmdia-x-75mm-f-l-uncoated-lxs7526
biconvex-lens-uvfs-12-5mmdia-x-75mm-f-l-uncoated-lxs7512
biconvex-lens-uvfs-25mmdia-x-50mm-f-l-uncoated-lxs5026
biconvex-lens-uvfs-12-5mmdia-x-50mm-f-l-uncoated-lxs5012
biconvex-lens-uvfs-22-5mmdia-x-38mm-f-l-uncoated-lxs3050
biconvex-lens-uvfs-25mmdia-x-25mm-f-l-uncoated-lxs2525
biconvex-lens-uvfs-12-5mmdia-x-25mm-f-l-uncoated-lxs2512
biconvex-lens-uvfs-12-5mmdia-x-15mm-f-l-uncoated-lxs1513
biconvex-lens-uvfs-10mmdia-x-10mm-f-l-uncoated-lxs1010
biconvex-lens-uvfs-25mmdia-x-100mm-f-l-uncoated-lxs10026
biconvex-lens-uvfs-12-5mmdia-x-100mm-f-l-uncoated-lxs10012
biconvex-lens-uvfs-6mmdia-x-8mm-f-l-uncoated-lxs0806
biconvex-lens-bk7-25mmdia-x-75mm-f-l-uncoated-lbv7525
biconvex-lens-bk7-12-5mmdia-x-75mm-f-l-uncoated-lbv7512
biconvex-lens-bk7-25mmdia-x-50mm-f-l-uncoated-lbv5025
biconvex-lens-bk7-12-5mmdia-x-50mm-f-l-uncoated-lbv5012
biconvex-lens-bk7-40mmdia-x-40mm-f-l-ar-coated-r-0-5-450-900nm-lbv4040-av2
biconvex-lens-bk7-40mmdia-x-40mm-f-l-uncoated-lbv4040
biconvex-lens-bk7-22-5mmdia-x-30mm-f-l-uncoated-lbv3022
biconvex-lens-bk7-25mmdia-x-25mm-f-l-uncoated-lbv2525
biconvex-lens-bk7-12-5mmdia-x-25mm-f-l-uncoated-lbv2512
biconvex-lens-bk7-12-5mmdia-x-15mm-f-l-uncoated-lbv1512
biconvex-lens-bk7-12mmdia-x-12mm-f-l-uncoated-lbv1212
biconvex-lens-bk7-10mmdia-x-10mm-f-l-uncoated-lbv1010
biconvex-lens-bk7-25mmdia-x-100mm-f-l-uncoated-lbv10025
biconvex-lens-bk7-12-5mmdia-x-100mm-f-l-uncoated-lbv10012
biconvex-lens-bk7-6mmdia-x-8mm-f-l-uncoated-lbv0806
biconvex-lens-bk7-111mmdia-x-125mm-f-l-uncoated-lbv0111
biconvex-lens-bk7-38mmdia-x-100mm-f-l-uncoated-lbc10038
condenser-lens-75mmdia-x-85mm-f-l-ar-coated-400-700nm-lsq8575
condenser-lens-100mmdia-x-200mm-f-l-ar-coated-400-700nm-lsq200100
condenser-lens-114mmdia-x-250mm-f-l-uncoated-lsq250114
condenser-lens-150mmdia-x-250mm-f-l-uncoated-lsq250150
condenser-lens-150mmdia-x-350mm-f-l-uncoated-lsq350150
condenser-lens-150mmdia-x-500mm-f-l-uncoated-lsq500150
condenser-lens-250mmdia-x-500mm-f-l-uncoated-lsq500250
doublet-lens-4mmdia-x-5mm-f-l-ldb0504
doublet-lens-6-25mmdia-x-8mm-f-l-ldb0806
doublet-lens-6-25mmdia-x-10mm-f-l-ldb1006
doublet-lens-6-25mmdia-x-12-5mm-f-l-ldb1306
doublet-lens-6-25mmdia-x-16mm-f-l-ldb1606
doublet-lens-4-7mmdia-x-20mm-f-l-ldb2005
doublet-lens-4-7mmdia-x-25mm-f-l-ldb2505
doublet-lens-6-25mmdia-x-25mm-f-l-ldb2506
doublet-lens-6-25mmdia-x-40mm-f-l-ldb4006
doublet-lens-10mmdia-x-40mm-f-l-ldb4010
doublet-lens-25mmdia-x-50mm-f-l-ldb5025
doublet-lens-25mmdia-x-75mm-f-l-ldb7525
doublet-lens-25mmdia-x-100mm-f-l-ldb10025
doublet-lens-40mmdia-x-100mm-f-l-ldb10040
doublet-lens-50mmdia-x-250mm-f-l-ldb25050
doublet-lens-110mmdia-x-500mm-f-l-ldb500110
planoconcave-lens-bk7-6mmdia-x-10mm-f-l-uncoated-lnq1006
planoconcave-lens-bk7-12-5mmdia-x-15mm-f-l-uncoated-lnq1512
planoconcave-lens-bk7-10mmdia-x-20mm-f-l-uncoated-lnq2010
planoconcave-lens-bk7-12-5mmdia-x-50mm-f-l-uncoated-lnq5012
planoconcave-lens-n-bk7-25mmdia-x-100mm-f-l-uncoated-lnq10025
planoconcave-lens-n-bk7-25mmdia-x-125mm-f-l-uncoated-lnq12525
planoconcave-lens-n-bk7-25mmdia-x-200mm-f-l-uncoated-lnq20025
planoconcave-lens-n-bk7-25mmdia-x-500mm-f-l-uncoated-lnq50025
planoconcave-lens-n-bk7-25mmdia-x-1000mm-f-l-uncoated-lnq100025
planoconvex-lens-n-bk7-10mmdia-x-50mm-f-l-uncoated-lpv5010
planoconvex-lens-n-bk7-12-5mmdia-x-15mm-f-l-uncoated-lpv1512
planoconvex-lens-n-bk7-12-5mmdia-x-25mm-f-l-uncoated-lpv2512
planoconvex-lens-n-bk7-12-5mmdia-x-40mm-f-l-uncoated-lpv4012
planoconvex-lens-uvfs-25mmdia-x-75mm-f-l-uncoated-lxs7525
planoconvex-lens-uvfs-25mmdia-x-50mm-f-l-ar-coated-248-400nm-lxs5025-au1
planoconvex-lens-uvfs-25mmdia-x-50mm-f-l-uncoated-lxs5025
planoconvex-lens-uvfs-25mmdia-x-500mm-f-l-uncoated-lxs50025
planoconvex-lens-uvfs-25mmdia-x-40mm-f-l-ar-coated-248-400nm-lxs4025-au1
planoconvex-lens-uvfs-25mmdia-x-40mm-f-l-uncoated-lxs4025
planoconvex-lens-uvfs-12-5mmdia-x-40mm-f-l-uncoated-lxs4012
planoconvex-lens-uvfs-25mmdia-x-30mm-f-l-uncoated-lxs3025
planoconvex-lens-uvfs-12-5mmdia-x-30mm-f-l-uncoated-lxs3012
planoconvex-lens-uvfs-25mmdia-x-250mm-f-l-uncoated-lxs25025
planoconvex-lens-uvfs-12-5mmdia-x-20mm-f-l-uncoated-lxs2012
planoconvex-lens-uvfs-25mmdia-x-200mm-f-l-uncoated-lxs20025
planoconvex-lens-uvfs-12-5mmdia-x-15mm-f-l-uncoated-lxs1512
planoconvex-lens-uvfs-25mmdia-x-150mm-f-l-uncoated-lxs15025
planoconvex-lens-uvfs-6mmdia-x-10mm-f-l-uncoated-lxs1006
planoconvex-lens-uvfs-25mmdia-x-100mm-f-l-ar-coated-248-400nm-lxs10025-au1
planoconvex-lens-uvfs-25mmdia-x-100mm-f-l-uncoated-lxs10025
planoconvex-lens-uvfs-4mmdia-x-5mm-f-l-uncoated-lxs0504
planoconvex-lens-uvfs-40mmdia-x-80mm-f-l-uncoated-lpv8040
planoconvex-lens-n-bk7-25mmdia-x-50mm-f-l-uncoated-lpv5025
planoconvex-lens-n-bk7-10mmdia-x-50mm-f-l-ar-coated-ext-vis-450-900nm-lpv5010-av2
planoconvex-lens-n-bk7-7-1mmdia-x-50mm-f-l-ar-coated-ext-vis-450-900nm-lpv5007-av2
planoconvex-lens-n-bk7-25mmdia-x-500mm-f-l-uncoated-lpv50025
planoconvex-lens-n-bk7-25mmdia-x-40mm-f-l-uncoated-lpv4025
planoconvex-lens-n-sf11-25mmdia-x-25mm-f-l-ar-coated-ext-vis-450-900nm-lpv2525-av2
planoconvex-lens-n-sf11-25mmdia-x-25mm-f-l-uncoated-lpv2525
planoconvex-lens-n-bk7-25mmdia-x-250mm-f-l-uncoated-lpv25025
planoconvex-lens-n-bk7-16mmdia-x-20mm-f-l-uncoated-lpv2016
planoconvex-lens-n-bk7-25mmdia-x-200mm-f-l-uncoated-lpv20025
planoconvex-lens-n-bk7-25mmdia-x-150mm-f-l-uncoated-lpv15025
planoconvex-lens-n-bk7-25mmdia-x-125mm-f-l-uncoated-lpv12525
planoconvex-lens-n-bk7-6mmdia-x-10mm-f-l-uncoated-lpv1006
planoconvex-lens-n-bk7-25mmdia-x-100mm-f-l-uncoated-lpv10025
planoconvex-lens-n-bk7-6mmdia-x-8mm-f-l-ar-coated-ext-vis-450-900nm-lpv0806-av2
planoconvex-lens-n-bk7-6mmdia-x-8mm-f-l-uncoated-lpv0806
planoconvex-lens-n-bk7-4mmdia-x-5mm-f-l-uncoated-lpv0504
planoconvex-lens-bak4-4mmdia-x-5-4mm-f-l-uncoated-lpv0304
planoconvex-lens-n-bk7-60mmdia-x-150mm-f-l-uncoated-lpv0260
planoconvex-lens-n-bk7-38mmdia-x-60mm-f-l-uncoated-lpv0138
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-249-5mm-fl-lzn2525
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-194-4mm-fl-ar-coated-lzn2521
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-194-4mm-fl-lzn2520
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-153-1mm-fl-ar-coated-lzn2516
zinc-selenide-znse-planoconvex-lens-13mmdia-x-285-1mm-fl-lzn1328
sapphire-planoconvex-lens-25mmdia-x-50mm-fl-lsa5025
sapphire-planoconvex-lens-25-4mmdia-x-25-4mm-fl-lsa2525
sapphire-planoconvex-lens-25mmdia-x-100mm-fl-lsa10025
calcium-fluoride-caf2-biconvex-lens-16mm-dia-x-86mm-f-l-lfl1690
calcium-fluoride-caf2-biconvex-lens-12-7mm-dia-x-15mm-f-l-lfl1213
calcium-fluoride-caf2-planoconvex-lens-12-7mm-dia-x-93-2mm-f-l-lfl1211
calcium-fluoride-caf2-uv-grade-biconvex-lens-12-7mm-dia-x-12-9mm-f-l-lfl1210
zinc-selenide-znse-planoconvex-lens-5mmdia-x-401-1mm-fl-lzn5400
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-64-4mm-fl-ar-coated-lzn2566
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-64-4mm-fl-lzn2565
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-501-2mm-fl-ar-coated-lzn2551
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-501-2mm-fl-lzn2550
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-25-5mm-fl-lzn2542
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-30-7mm-fl-ar-coated-lzn2531
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-30-7mm-fl-lzn2530
zinc-selenide-znse-planoconvex-lens-25-4mmdia-x-249-5mm-fl-ar-coated-lzn2526
calcium-fluoride-caf2-biconvex-lens-50mm-dia-x-79-5mm-f-l-lfl5080
calcium-fluoride-caf2-biconvex-lens-50mm-dia-x-231mm-f-l-lfl5025
calcium-fluoride-caf2-planoconvex-lens-50mm-dia-x-131-8mm-f-l-lfl5013
calcium-fluoride-caf2-planoconvex-lens-50mm-dia-x-99-4mm-f-l-lfl5010
calcium-fluoride-caf2-planoconvex-lens-40mm-dia-x-432-4mm-f-l-lfl4044
calcium-fluoride-caf2-planoconvex-lens-40mm-dia-x-196-5mm-f-l-lfl4020
calcium-fluoride-caf2-planoconvex-lens-40mm-dia-x-148mm-f-l-lfl4015
calcium-fluoride-caf2-uv-grade-planoconvex-lens-38-1mm-dia-x-78-2mm-f-l-lfl3876
calcium-fluoride-caf2-planoconvex-lens-38-1mm-dia-x-78-2mm-f-l-lfl3875
calcium-fluoride-caf2-planoconvex-lens-38-1mm-dia-x-440-1mm-f-l-lfl3847
calcium-fluoride-caf2-uv-grade-planoconvex-lens-38-1mm-dia-x-231-2mm-f-l-lfl3825
calcium-fluoride-caf2-planoconvex-lens-38-1mm-dia-x-157-6mm-f-l-lfl3816
calcium-fluoride-caf2-planoconvex-lens-31-5mm-dia-x-63-8mm-f-l-lfl3160
calcium-fluoride-caf2-biconvex-lens-30mm-dia-x-67mm-f-l-lfl3070
calcium-fluoride-caf2-biconvex-lens-27mm-dia-x-50-1mm-f-l-lfl2750
calcium-fluoride-caf2-planoconvex-lens-25mm-dia-x-72-5mm-f-l-lfl2575
calcium-fluoride-caf2-uv-grade-planoconvex-lens-25mm-dia-x-53-1mm-fl-lfl2553
calcium-fluoride-caf2-planoconvex-lens-25mm-dia-x-48mm-f-l-lfl2552
calcium-fluoride-caf2-planoconvex-lens-25mm-dia-x-467-1mm-f-l-lfl2551
calcium-fluoride-caf2-planoconvex-lens-25mm-dia-x-277-5mm-f-l-lfl2530
calcium-fluoride-caf2-biconvex-lens-25mm-dia-x-25-4mm-f-l-lfl2525
calcium-fluoride-caf2-uv-grade-biconvex-lens-25mm-dia-x-26-8mm-f-l-lfl2524
calcium-fluoride-caf2-planoconvex-lens-25-4mm-dia-x-186-6mm-f-l-lfl2521
calcium-fluoride-caf2-uv-grade-planoconvex-lens-25mm-dia-x-209mm-fl-lfl2520
calcium-fluoride-caf2-uv-grade-planoconvex-lens-25mm-dia-x-161-3mm-fl-lfl2516
calcium-fluoride-caf2-planoconvex-lens-25mm-dia-x-141mm-f-l-lfl2515
calcium-fluoride-caf2-uv-grade-planoconcave-lens-25mm-dia-x-93mm-fl-lfl2514
calcium-fluoride-caf2-planoconvex-lens-25mm-dia-x-128mm-f-l-lfl2513
calcium-fluoride-caf2-biconvex-lens-25mm-dia-x-92mm-f-l-lfl2511
calcium-fluoride-caf2-planoconcave-lens-25mm-dia-x-93mm-f-l-lfl2510
calcium-fluoride-caf2-planoconcave-lens-25mm-dia-x-138-4mm-f-l-lfl2502
calcium-fluoride-caf2-planoconcave-lens-25mm-dia-x-93-2mm-f-l-lfl2501
calcium-fluoride-caf2-planoconcave-lens-25mm-dia-x-47-2mm-f-l-lfl2500
calcium-fluoride-caf2-planoconvex-lens-20mm-dia-x-46-1mm-f-l-lfl2050
`.trim().split('\n').map(page => [page.match(/[a-z]+\d+(-a[uv]\d)?$/)[0].toUpperCase(), 'https://www.knightoptical.com/stock/' + page]));
