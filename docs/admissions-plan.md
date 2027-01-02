# MCA Quest admissions plan

## Publish the three admission routes

1. **NIMCET** — Match every entry in the central counselling seat matrix to the same institute, campus and track in the official rank reports. Show the published opening and closing ranks for each year, round and category. Add the University of Hyderabad as a separate application route because it uses NIMCET and conducts its own counselling. [NIMCET seat matrix](https://nimcet.admissions.nic.in/seat-matrix/) · [NIMCET rank reports](https://nimcet.admissions.nic.in/or-cr/) · [University of Hyderabad MCA notice](https://acad.uohyd.ac.in/MCA26.html)
2. **CUET PG** — Start with MCA programmes explicitly mapped to SCQP09. Treat university campuses and paid seats as distinct options when they publish separate allocations. Record the university's cutoff or the lowest score in an official selected-seat category. Keep JNU's published merit score on its own scale. [NTA programme mappings](https://exams.nta.nic.in/cuet-pg/participating-universities/) · [DU allocation scores](https://admission.uod.ac.in/userfiles/downloads/2026/16062026_PG_Minimum_Allocation_Scores_Round1.pdf#page=55) · [BHU cutoff portal](https://admission.bhu.ac.in/en/cutoff/PG/2026) · [JNU cutoff archive](https://jnuee.jnu.ac.in/JNUCutoff2026.html)
3. **Jamia Millia Islamia** — Use programme M54 in the prospectus and the category-wise tables for each selection list. The three verified 2025–26 lists put the General cutoff at 88, 85 and 84.25 marks. The 2026–27 prospectus lists a two-year MCA and an annual fee of ₹11,475. [Jamia prospectus](https://admission.jmi.ac.in/application/assets/pdfFile/prospectus/UniversityProspectus/University_Prospectus_2026_2027.pdf#page=35) · [List 1](https://admission.jmi.ac.in/application/assets/uploadedResults/PG1/CDUP_M54_SL1.pdf#page=3) · [List 2](https://admission.jmi.ac.in/application/assets/uploadedResults/PG1/CDUP_M54_SL2.pdf#page=3) · [List 3](https://admission.jmi.ac.in/application/assets/uploadedResults/PG1/CDUP_M54_SL3.pdf#page=3)

## Show the basis for every number

- Keep cutoff cycles and fee schedules independent. A fee carries its billing period, academic session when the source gives one, and any relevant inclusions or category concessions.
- Show the underlying document beside each figure. A missing cutoff means the selected round and category lack a verified figure in the guide. A missing fee means an applicable schedule still needs verification.
- Use previous rounds as benchmarks for planning applications. Check the current prospectus for eligibility, the paper code and separate university registration.
- Provide a searchable comparison through Admissions in each exam section. Link the three guides to each other and include their direct routes in the static build and sitemap.
- Show campus photos beside the institution name. Store resized, reusable photos in `public/campuses/` and keep the original file, photographer and license links in `src/data/admissions/campusPhotos.ts`. Use a neutral icon when a campus photo is unavailable.

## Refresh each cycle

- Add a new cycle when official results appear. Keep past rows available for comparison. Match institute, programme variant, category and round before importing figures. The NIMCET 2025 report repeats identical Special Round rows, which are stored once.
- Review CUET coverage against the current NTA mappings and the universities' own admission notices. Fill verified scores and fees first, including current Jamia selection lists when available. Use selection lists with marks and keep waiting lists and unallocated merit lists out of the cutoff records.
- Update fees from each institution's prospectus or reporting notice. Use the same published billing period and preserve any category or hostel conditions. Store new values and their document links in `src/data/admissions/`.
- Verify direct URLs, search, category and round changes, missing-data states and the mobile layout. Run `npm run build` to regenerate and verify the prerendered pages.
