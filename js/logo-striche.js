/* Sprüh-Striche des Logos – von Hand nachgezeichnet, in der Reihenfolge, in der ein
   Mensch die Buchstaben sprühen würde (z. B. A: erst der Keil, dann der Querstrich).
   Koordinaten: Pixel im Logo-PNG images/logo-plakat-weiss.png (1760 × 600).
   Die Striche müssen nicht exakt in der Mitte liegen: js/logo-spray.js ordnet jedes
   Pixel des Logos dem nächstgelegenen Strich zu – so wird die ganze Schrift mitgemalt.
   Prüfen: werkzeuge/pfade.html?st zeigt die Striche nummeriert über dem Logo. */
window.LOGO_STRICHE = {
  breite: 1760, hoehe: 600,
  striche: [
    /* ---------- GLADBACH ---------- */
    { wort: 0, b: "G", p: [256,236, 200,222, 147,246, 100,282, 65,330, 52,375, 65,415, 105,436, 160,438, 215,432] }, // Bogen
    { wort: 0, b: "G", p: [124,362, 185,345, 250,330] },                                                         // Innenstrich
    { wort: 0, b: "L", p: [333,207, 318,250, 296,300, 275,345, 262,385] },                                       // Stamm
    { wort: 0, b: "L", p: [262,388, 300,402, 370,386, 425,362, 458,335] },                                       // Fuß
    { wort: 0, b: "A", p: [430,365, 480,300, 520,230, 552,175, 556,180, 555,250, 553,320, 552,392] },            // Keil
    { wort: 0, b: "A", p: [400,310, 500,298, 590,283] },                                                         // Querstrich
    { wort: 0, b: "D", p: [605,195, 600,260, 592,320, 588,372] },                                                // Stamm
    { wort: 0, b: "D", p: [600,190, 660,152, 730,150, 770,170, 765,215, 730,265, 680,315, 625,352, 595,372] },   // Bauch
    { wort: 0, b: "B", p: [838,150, 825,210, 810,270, 797,330] },                                                // Stamm
    { wort: 0, b: "B", p: [836,150, 890,130, 960,122, 998,140, 990,175, 950,198, 880,212, 835,228] },            // oberer Bauch
    { wort: 0, b: "B", p: [845,232, 930,225, 985,240, 960,270, 890,297, 800,330] },                              // unterer Bauch
    { wort: 0, b: "A", p: [1017,290, 1060,230, 1110,150, 1153,90, 1157,95, 1158,170, 1156,240, 1154,312] },      // Keil
    { wort: 0, b: "A", p: [995,205, 1080,212, 1175,195] },                                                       // Querstrich
    { wort: 0, b: "C", p: [1365,78, 1300,72, 1245,120, 1208,190, 1222,258, 1270,270, 1325,232, 1345,192] },      // Bogen
    { wort: 0, b: "H", p: [1438,55, 1415,120, 1390,190, 1360,268] },                                             // linker Stamm
    { wort: 0, b: "H", p: [1565,48, 1545,110, 1520,180, 1490,255] },                                             // rechter Stamm
    { wort: 0, b: "H", p: [1400,165, 1460,150, 1530,138] },                                                      // Querstrich
    /* ---------- ROCKT ---------- */
    { wort: 1, b: "R", p: [845,400, 842,450, 836,510, 830,560] },                                                // Stamm
    { wort: 1, b: "R", p: [835,398, 900,378, 970,368, 1015,380, 1000,415, 950,440, 880,445] },                   // Bauch
    { wort: 1, b: "R", p: [890,445, 935,490, 970,535, 1000,565] },                                               // Bein
    { wort: 1, b: "O", p: [1110,378, 1050,395, 1008,450, 1018,530, 1068,556, 1130,522, 1170,455, 1168,398, 1115,376] },
    { wort: 1, b: "C", p: [1345,330, 1290,328, 1232,368, 1196,422, 1200,486, 1250,507, 1302,470, 1325,430] },
    { wort: 1, b: "K", p: [1378,318, 1360,380, 1338,440, 1315,500] },                                            // Stamm
    { wort: 1, b: "K", p: [1500,310, 1440,365, 1398,405, 1430,455, 1462,512] },                                  // Arm + Bein
    { wort: 1, b: "T", p: [1505,315, 1600,293, 1725,287] },                                                      // Balken
    { wort: 1, b: "T", p: [1602,330, 1585,390, 1565,450, 1548,500] },                                            // Stamm
  ],
};
