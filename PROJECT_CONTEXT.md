# Project Context: BMLA Google Drive Intake

## Saved links

- ChatGPT project link: <https://chatgpt.com/g/g-p-6a0b48eb916c8191908ad6dffc5b9bfc-bmla/project>
- Google Drive folder link: <https://drive.google.com/drive/folders/1-HoMUfT_LC4mGTszanVECL9BLfjRI8xV?usp=sharing>

## Access audit

Date checked: 2026-05-18.

- ChatGPT project: not accessible from this environment because the link redirects to the ChatGPT login page.
- Google Drive root folder: accessible as a public/shared folder. The root folder is named `BMLA` and contains one visible subfolder named `Driveway`.
- Google Drive `Driveway` subfolder: accessible and listable. I can see 42 items totaling about 165.0 MiB.
- File download spot-check: direct download worked for `Applications.pdf`; the downloaded bytes started with `%PDF-`, so at least that PDF is retrievable and valid at the file-header level.
- Local repository state before this intake: this repo only contained `README.md`, so no runnable ecommerce application, package metadata, tests, or project-specific implementation context was available to validate.

## Accessible Drive inventory

| # | File | Type | Size |
|---:|---|---|---:|
| 1 | `3rd_David C. Lay - Linear Algebra and Its Applications-Pearson Education _2005_.pdf` | PDF | 18,516,763 bytes |
| 2 | `Applications.pdf` | PDF | 253,740 bytes |
| 3 | `Assg 1 Qs.pdf` | PDF | 186,032 bytes |
| 4 | `Assignment 3 26396 BMLA .pdf` | PDF | 5,100,967 bytes |
| 5 | `Assignment_3.pdf` | PDF | 118,262 bytes |
| 6 | `Assignment_4.pdf` | PDF | 89,437 bytes |
| 7 | `Assisgnment_1.pdf` | PDF | 186,032 bytes |
| 8 | `Assisgnment_2.pdf` | PDF | 450,300 bytes |
| 9 | `BMLA ASSIGN 1 HASSAN SARDAR 26396.pdf` | PDF | 1,803,608 bytes |
| 10 | `BMLA_MID_TERM_11March2026_Sol_0001.pdf` | PDF | 5,953,237 bytes |
| 11 | `Business Maths by Budnick_ocr_reduced_compressed (1).pdf` | PDF | 111,620,330 bytes |
| 12 | `Ch5_Diagonalization.pdf` | PDF | 333,566 bytes |
| 13 | `chap2_practice_problem.pdf` | PDF | 850,275 bytes |
| 14 | `chap3_practice_problem.pdf` | PDF | 267,102 bytes |
| 15 | `Chap5_Lectures_notes.pdf` | PDF | 8,363,834 bytes |
| 16 | `course_outline_BMLA.pdf` | PDF | 133,661 bytes |
| 17 | `Determinants.pdf` | PDF | 284,409 bytes |
| 18 | `Invertible Matrices_Characterization.pdf` | PDF | 326,465 bytes |
| 19 | `LA_Summary_chap1_chap2_chap3.pdf` | PDF | 275,725 bytes |
| 20 | `Lec1Modified.pdf` | PDF | 381,556 bytes |
| 21 | `Lecture_Notes.rar` | RAR archive | 3,435,239 bytes |
| 22 | `Linear combination, Span.pdf` | PDF | 525,203 bytes |
| 23 | `Linear Transformations.pdf` | PDF | 468,586 bytes |
| 24 | `Linear_and_Nonlinear_Programming_Luenberger.pdf` | PDF | 2,852,545 bytes |
| 25 | `Linear_Programming_Graphical_Method.pdf` | PDF | 144,389 bytes |
| 26 | `LP_graphical method.pdf` | PDF | 338,432 bytes |
| 27 | `practice_problems_1.4 (1).pdf` | PDF | 203,205 bytes |
| 28 | `practice_problems_1.4.pdf` | PDF | 203,205 bytes |
| 29 | `practice_problems_1.5.pdf` | PDF | 93,545 bytes |
| 30 | `practice_problems_1.7.pdf` | PDF | 143,084 bytes |
| 31 | `practice_problems_1.8.pdf` | PDF | 136,940 bytes |
| 32 | `practice_problems_1.9.pdf` | PDF | 323,940 bytes |
| 33 | `practice_worksheet.pdf` | PDF | 112,524 bytes |
| 34 | `quiz 3.pdf` | PDF | 75,084 bytes |
| 35 | `ref_rref_elimination_method.pdf` | PDF | 324,139 bytes |
| 36 | `simplex solution.pdf` | PDF | 845,380 bytes |
| 37 | `Simplex_Class_NOtes.pdf` | PDF | 4,011,492 bytes |
| 38 | `Simplex_Method_1.pdf` | PDF | 158,693 bytes |
| 39 | `Simplex_Method_2.pdf` | PDF | 118,794 bytes |
| 40 | `Solution_set_and_Linear_Dependence.pdf` | PDF | 301,884 bytes |
| 41 | `Transportation Problem.pdf` | PDF | 208,117 bytes |
| 42 | `Transportation_Problem_Class_Notes.pdf` | PDF | 2,530,686 bytes |

## What is missing or not working

- The ChatGPT project content cannot be inspected without authentication or copied project context from the user.
- The Drive folder appears to contain course/reference material for BMLA rather than ecommerce application source code.
- This repository currently has no application code, dependency manifest, framework configuration, requirements, issue description, test suite, or acceptance criteria for an ecommerce product.
- I did not import the Drive files into git because the folder includes large binary/reference files, including textbook-like PDFs, and the current task only requires saving the link and assessing accessibility.

## Plan if this is meant to become a working project

1. Get the missing project brief: goals, target users, core ecommerce flows, preferred tech stack, deployment target, and any existing source-code location.
2. Decide which Drive materials are actually required as project context, then add only permitted summaries or small derived notes rather than committing large copyrighted PDFs.
3. If the ecommerce app needs to be built from scratch, scaffold the chosen stack, add product/catalog/cart/checkout/auth requirements, and create a minimal test suite.
4. If there is another existing app repository, import or link that source first, then run installation, build, lint, and tests to determine what is currently broken.
5. Convert the confirmed requirements into tracked issues or a milestone plan with clear acceptance criteria before implementation.
