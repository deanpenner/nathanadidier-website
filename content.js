/* Nathan's background and publications, shared by all three designs.
   Publications here are a fallback: data/publications.json is loaded over them and updated weekly. */
window.CONTENT = (() => {
const timeline = [
  ['2026', 'I4SUD cohort', 'Innovations for Substance Use Disorders', 'Developing MAPTAC with fellow Brown PhD student Michael Onu.'],
  ['2024 – present', 'Brown University', 'PhD, Behavioral and Social Health Sciences', 'Advised by Rachel Gunn and Jennifer Merrill; member of the PACE Lab, Center for Alcohol and Addiction Studies.'],
  ['2019 – 2024', 'University of Chicago', 'Data Scientist (2021–24) · Research Technician (2019–21), Clinical Addictions Research Laboratory', 'Five years in Andrea King’s lab studying alcohol and nicotine use. Started by running alcohol challenge sessions, then built the lab’s tools for data management, visualization and analysis, including the Skyn Data Manager.'],
  ['2020 – 2021', 'University of Chicago', 'MS, Biomedical Informatics', 'Completed through the Graham School while working in the lab. Returned as a part-time graduate teaching assistant, 2022–24.'],
  ['2015 – 2019', 'Wheaton College', 'BA, Chemistry', 'Research assistant in psychophysics and neuroscience labs, and a teaching assistant, 2018–19.']
];

const pubs = [
  { y: '2026', t: 'Day-level negative outcomes of failed control over drinking', a: 'JE Merrill, BL Berey, ER Aston, HK Boyle, OA Belitsos, N Didier', v: 'Journal of Psychopathology and Clinical Science 135(6), 832' },
  { y: '2026', t: 'Detecting alcohol sensor non-wear from laboratory to field: lab-based machine learning and field-based adherence in non-treatment and treatment samples', a: 'N Didier, D Fridberg, J Merrill, A King, N Barnett, E Polley, R Gunn', v: 'Alcohol: Clinical & Experimental Research 50, 81', abs: 1 },
  { y: '2026', t: 'Comprehensive examination of the impact of simultaneous alcohol and cannabis use on transdermal alcohol concentration and alcohol consequences: results from the field', a: 'R Gunn, A Sokolovsky, N Didier, L Howe, J Metrik', v: 'Alcohol: Clinical & Experimental Research 50, 55', abs: 1 },
  { y: '2025', t: 'Development of an alcohol biosensor non-wear algorithm: laboratory-based machine learning and field-based deployment', a: 'NA Didier, RL Gunn, AC King, EC Polley, JE Merrill, NP Barnett, DJ Fridberg', v: 'Scientific Reports 15, 31154', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12375727/', tag: 'First author', note: 'A random forest model detects non-wear with 0.96 sensitivity and 0.99 specificity, then holds up in a four-week field study.' },
  { y: '2025', t: 'Quality control and feature assessment of real-world transdermal alcohol concentration curves', a: 'N Didier, R Gunn, B Berey, T Souza, N Barnett, J Merrill', v: 'Alcohol: Clinical & Experimental Research 49', abs: 1 },
  { y: '2025', t: 'Across the spectrum: acute alcohol responses in young adults with mild, moderate, and severe alcohol use disorder', a: 'R Thomas, NA Didier, RK Nordgren, LE Robinson, A Vena, AC King', v: 'Drug and Alcohol Dependence 271, 112629' },
  { y: '2025', t: 'Real-time assessment of alcohol reward, stimulation, and negative affect in individuals with and without alcohol use disorder and depressive disorders', a: 'AC King, AM Fischer, JF Cursio, NA Didier, Z Lee, DJ Fridberg', v: 'American Journal of Psychiatry 182(2), 187–197', u: 'https://psychiatryonline.org/doi/10.1176/appi.ajp.20240069' },
  { y: '2025', t: 'The eyes have it: alcohol-induced eye movement impairment and perceived impairment in older adults with and without alcohol use disorder', a: 'N Didier, D Cao, AC King', v: 'Alcohol: Clinical & Experimental Research 49(2), 437–447', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11828972/' },
  { y: '2024', t: 'Combination treatment with varenicline and nicotine patch on smoking cessation outcomes in heavy drinkers at 26-week follow-up', a: 'LE Robinson, N Didier, R Thomas, A Vena, A King', v: 'Journal of Clinical Psychopharmacology 44(4), 362' },
  { y: '2024', t: 'Signal processing and machine learning with transdermal alcohol concentration to predict natural environment alcohol consumption', s: 'Signal processing and machine learning with transdermal alcohol concentration', a: 'NA Didier, AC King, EC Polley, DJ Fridberg', v: 'Experimental & Clinical Psychopharmacology 32(2), 245', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10984798', tag: 'First author', note: 'Artifact correction lifts accuracy by about 10%, and models classify 97% of real-world drinking episodes. The groundwork for MAPTAC.' },
  { y: '2023', t: 'The eyes have it: alcohol-induced impairment in saccadic and smooth pursuit eye movements and perception of impairment in older adults with and without alcohol use disorder', a: 'A King, N Didier, D Cao', v: 'Neuropsychopharmacology 48, 453–454', abs: 1 },
  { y: '2023', t: 'Tolerance to the psychomotor effects of alcohol varies with age and drinking phenotype', a: 'LE Robinson, N Didier, R Thomas, AC King', v: 'Alcoholism: Clinical & Experimental Research 47, 541', abs: 1 },
  { y: '2023', t: 'The pressure is on: cardiovascular responses to alcohol across drinking phenotypes and age groups', a: 'R Thomas, N Didier, LE Robinson, AC King', v: 'Alcoholism: Clinical & Experimental Research 47, 219', abs: 1 },
  { y: '2023', t: 'Holding your liquor: comparison of alcohol-induced psychomotor impairment in drinkers with and without alcohol use disorder', a: 'N Didier, A Vena, AR Feather, JE Grant, AC King', v: 'Alcohol: Clinical & Experimental Research 47(6), 1156–1166', u: 'https://onlinelibrary.wiley.com/doi/10.1111/acer.15080', tag: 'First author · Covered by CNN', note: 'At the doses they usually drink, people with AUD are clearly impaired, despite claims of high tolerance.' },
  { y: '2022', t: 'Subjective alcohol responses in drinkers with depressive affective disorder using high-resolution ecological momentary assessment', a: 'AC King, A Vena, Z Lee, A Fischer, N Didier, D Cao, D Fridberg', v: 'Alcoholism: Clinical & Experimental Research 46, 57A', abs: 1 },
  { y: '2021', t: 'Effects of visual exposure to IQOS use on smoking urge and behavior', a: 'EI Brett, K Miloslavich, A Vena, N Didier, AC King', v: 'Tobacco Regulatory Science 7(1), 31', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8318301/' }
];

return { timeline, pubs };
})();
