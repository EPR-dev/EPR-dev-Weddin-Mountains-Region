# Weddin Mountains Region visitor content

This folder records what the first shell imported. The running app reads `project.config.json` and the JSON files in `data/`.

## Source used for this test import

- Title: 2023 Weddin Mountains Region Visitor Guide
- Publisher: Weddin Shire Council
- Designed by: readymarketing.com.au
- PDF: https://visitweddin.com.au/wp-content/uploads/2023/02/Weddin-Mountains-Region_Visitor-Guide_Links_Spread.pdf
- PDF created: 27 February 2023
- File pages: 13
- Spreads: file pages 2–12 are A3 spreads (printed pages 2–23). File pages 1 and 13 are A4 covers.

The user pointed at file page 12, the A3 spread of printed pages 22–23, **Grenfell Town Walk**.

Photographs in the guide are copyright Weddin Shire Council and/or Geagle Productions, Denise Yates and Jenn Graham. They are not republished in this project.

The printed maps are for general information and do not necessarily reflect actual routes, locations and service providers. No coordinates were taken from those maps.

## Later sources, not scraped in this test

- https://www.weddin.nsw.gov.au/Home
- https://visitweddin.com.au/

Those sites were used only to name the public project URLs already printed in the guide.

## What the PDF contributed

- Acknowledgement of Country for the Wiradjuri people
- Region overview, villages, history, Henry Lawson notes
- Practical information: visitor centre, council contacts, RV parking, dump point, potable water, temperatures, elevation, population
- Things to see and do directory
- Business listings for Grenfell, Bimbi, Caragabal, Greenethorpe and Quandialla
- Day-trip visitor information centres
- Grenfell Town Walk stop sequence from file page 12

## What could not be imported as framework records

- Event dates: the guide names festivals and months, but not calendar dates or start/end times, so `data/events.json` is empty
- Passport campaign: the guide does not describe a stamp programme
- Place markers: the visitor guide has no coordinates. Pins were added only where a Google Maps lookup returned a confident match. Unmatched listings stay unlocated.
- Bird-trail stop list: Bimbi is named as Number 13; the other numbered stops are not printed
- Driving routes: day-trip times are listed, but no route geometry
- Guide photographs and schematic maps
- Two directory emails printed as `info@jatecpetroleum@gmail.com` (invalid; phone kept)
- Brand colours, official logo files, and licensed fonts: no brand guide was supplied
