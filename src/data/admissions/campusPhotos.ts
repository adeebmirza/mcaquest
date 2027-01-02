interface CampusPhoto {
  title: string
  author: string
  source: string
  license: string
  licenseUrl: string
}

// Source and license for each resized image in public/campuses.
export const campusPhotos: Partial<Record<string, CampusPhoto>> = {
  "agartala": { title: "National Institute of Technology, Agartala (aerial view)", author: "Vikashkumar Shekar", source: "https://commons.wikimedia.org/wiki/File:National_Institute_of_Technology,_Agartala_(aerial_view).jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "allahabad": { title: "MNNIT Academic building new", author: "Adityamohan93", source: "https://commons.wikimedia.org/wiki/File:MNNIT_Academic_building_new.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "assam": { title: "ASSAM UNIVERSITY, SILCHAR", author: "HANGMASAR BASUMATARY", source: "https://commons.wikimedia.org/wiki/File:ASSAM_UNIVERSITY,_SILCHAR.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "bbau": { title: "Main gate of BBAU", author: "Vineetway18", source: "https://commons.wikimedia.org/wiki/File:Main_gate_of_BBAU.JPG", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "bhu": { title: "BHU Main Gate, Banaras Hindu University enhanced", author: "Kuber Patel, Rosehub, & Self-remix", source: "https://commons.wikimedia.org/wiki/File:BHU_Main_Gate,_Banaras_Hindu_University_enhanced.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "bhu-south": { title: "RGSC BHU", author: "Rosehub", source: "https://commons.wikimedia.org/wiki/File:RGSC_BHU.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "cuh": { title: "The building of university", author: "Kargil singh", source: "https://commons.wikimedia.org/wiki/File:The_building_of_university.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "cuhp": { title: "Central University of Himachal Ppardesh", author: "Manjit Singh", source: "https://commons.wikimedia.org/wiki/File:Central_University_of_Himachal_Ppardesh.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "cuk": { title: "Central university of karnataka", author: "Nskjnv", source: "https://commons.wikimedia.org/wiki/File:Central_university_of_karnataka.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "delhi": { title: "Admin Block NIT Delhi", author: "Sanjeev791", source: "https://commons.wikimedia.org/wiki/File:Admin_Block_NIT_Delhi.jpg", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en" },
  "dhsgsu": { title: "Entry gate of sagar university", author: "Roshmyc", source: "https://commons.wikimedia.org/wiki/File:Entry_gate_of_sagar_university.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "du": { title: "Delhiuni", author: "Seek1 at en.wikipedia", source: "https://commons.wikimedia.org/wiki/File:Delhiuni.jpg", license: "Public domain", licenseUrl: "https://commons.wikimedia.org/wiki/File:Delhiuni.jpg" },
  "ggv": { title: "Central Library,GGU", author: "LalamRokr", source: "https://commons.wikimedia.org/wiki/File:Central_Library,GGU.JPG", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "hyderabad": { title: "Indira Gandhi Memorial Library", author: "Rr001", source: "https://commons.wikimedia.org/wiki/File:Indira_Gandhi_Memorial_Library.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "igntu-manipur": { title: "IGNTU regional Campus", author: "Flyleaf123", source: "https://commons.wikimedia.org/wiki/File:IGNTU_regional_Campus.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "jamshedpur": { title: "NIT Jamshedpur Gate", author: "Whiz93", source: "https://commons.wikimedia.org/wiki/File:NIT_Jamshedpur_Gate.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "jmi-mca": { title: "CENTRAL JAMIA LIBRARY", author: "Fuzail Ahmad", source: "https://commons.wikimedia.org/wiki/File:CENTRAL_JAMIA_LIBRARY.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "jnu": { title: "JNU Admin", author: "गंगा सहाय मीणा", source: "https://commons.wikimedia.org/wiki/File:JNU_Admin.JPG", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "kurukshetra": { title: "Back gate of NIT Kurukshetra", author: "Muskan1903", source: "https://commons.wikimedia.org/wiki/File:Back_gate_of_NIT_Kurukshetra.png", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en" },
  "manipur": { title: "Department of Manipuri (ꯃꯅꯤꯄꯨꯔꯤ ꯃꯁꯪ) (‘manipuri masang’, ma-nī-pū-rī ma-sang)", author: "Haoreima", source: "https://commons.wikimedia.org/wiki/File:Department_of_Manipuri_(%EA%AF%83%EA%AF%85%EA%AF%A4%EA%AF%84%EA%AF%A8%EA%AF%94%EA%AF%A4_%EA%AF%83%EA%AF%81%EA%AF%AA)_(%E2%80%98manipuri_masang%E2%80%99,_ma-n%C4%AB-p%C5%AB-r%C4%AB_ma-sang).jpg", license: "Public domain", licenseUrl: "https://commons.wikimedia.org/wiki/File:Department_of_Manipuri_(%EA%AF%83%EA%AF%85%EA%AF%A4%EA%AF%84%EA%AF%A8%EA%AF%94%EA%AF%A4_%EA%AF%83%EA%AF%81%EA%AF%AA)_(%E2%80%98manipuri_masang%E2%80%99,_ma-n%C4%AB-p%C5%AB-r%C4%AB_ma-sang).jpg" },
  "manit": { title: "MANIT Main Building", author: "Akshat.saxena21", source: "https://commons.wikimedia.org/wiki/File:MANIT_Main_Building.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "meghalaya": { title: "NIT Meghalaya administrative building 08", author: "AjayDas", source: "https://commons.wikimedia.org/wiki/File:NIT_Meghalaya_administrative_building_08.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "mgahv": { title: "Sculpture at Mahatma Gandhi Antarrashtriya Hindi Vishwavidyalaya Wardha", author: "Suresh Khole", source: "https://commons.wikimedia.org/wiki/File:Sculpture_at_Mahatma_Gandhi_Antarrashtriya_Hindi_Vishwavidyalaya_Wardha.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "patna": { title: "NIT Patna campus", author: "Itnerw", source: "https://commons.wikimedia.org/wiki/File:NIT_Patna_campus.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "pondi": { title: "Pondicherry University 2", author: "Dr. Chinchu C.", source: "https://commons.wikimedia.org/wiki/File:Pondicherry_University_2.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "raipur": { title: "NIT, Raipur Aerial view", author: "VishuN", source: "https://commons.wikimedia.org/wiki/File:NIT,_Raipur_Aerial_view.png", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  "sau": { title: "South asian university campus photo", author: "SOUTH ASIAN UNIVERSITY (youtube)", source: "https://commons.wikimedia.org/wiki/File:South_asian_university_campus_photo.png", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en" },
  "tezpur": { title: "MainView", author: "Mailvaasu", source: "https://commons.wikimedia.org/wiki/File:MainView.png", license: "Public domain", licenseUrl: "https://commons.wikimedia.org/wiki/File:MainView.png" },
  "trichy": { title: "National Institute of Technology, Trichy", author: "Aruna at Malayalam Wikipedia", source: "https://commons.wikimedia.org/wiki/File:National_Institute_of_Technology,_Trichy.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  "tripura": { title: "Administrative Building (Tripura University)", author: "SPhoolkumar", source: "https://commons.wikimedia.org/wiki/File:Administrative_Building_(Tripura_University).jpg", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en" },
  "warangal": { title: "Nitw main gate", author: "Contranw", source: "https://commons.wikimedia.org/wiki/File:Nitw_main_gate.JPG", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0" },
}
