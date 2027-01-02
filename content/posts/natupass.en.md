---
title: 'NatuPass'
description: 'A digital passport for exploring nature in Rio Grande do Norte, Brazil'
date: 2026-12-30
tags: [projects]
---

NatuPass is an app that presents 20 natural places in Rio Grande do Norte, a state in the northeast of Brazil. Many of them get few visitors. The app keeps a stamp for each visit.

![Illustrated stamps of Pico do Cabugi, Cachoeira do Pinga, Lajedo de Soledade and other places around the phrase "Natural places of Rio Grande do Norte", in Portuguese](/images/projects/natupass-capa.png)

## Discover

Each place has a page with its history, its nature and how to get there. The "Your first visit" section shows the duration, the difficulty, the best season and whether you need a guide.

![Two NatuPass screens: Pico do Cabugi in Explore and the details for a first visit, with a duration of 4 hours, a required guide and a hard difficulty level](/images/projects/natupass-descobrir-en.jpg)

## Visit

At the place, you take a photo with the app's camera and the app checks your location. If you are inside the stamp area, the visit is stamped with the date.

![Two NatuPass screens: the map confirms that the person is at Cachoeira do Pinga, and then the stamp of the visit appears with the date](/images/projects/natupass-carimbar-en.jpg)

## Keep

The passport gathers your visits on a map of the state and in a stamp collection. Each place has its own drawing.

![Two passport screens in NatuPass: the map of the state with 7 of 20 places visited and the collection with all 20 stamps](/images/projects/natupass-passaporte-en.jpg)

## Inside the project

- It works offline, because many of these places have no signal. Only the extra photos of each place are downloaded.
- It needs no account or sign-up. Your photos and your location stay on your device.
- The visit is also checked on the device: the app compares the GPS position with the area of each place, without a server.
- It is available in Portuguese, English and Spanish.
- The screens follow the WCAG 2.2 accessibility rules, and automated tests check contrast, button size and use with large text.
- It is built with Flutter, with a single codebase for Android and iOS. Android comes first.

Status: first version in testing, coming soon to Google Play.

## Image credits

The screens show sample data, with a fictional person.

- Photo of Pico do Cabugi: [GLandovsky](https://commons.wikimedia.org/wiki/File:Cabugi2.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped. The image with this photo is under the same license.
- Photo of Cachoeira do Pinga, in the passport portrait: [George Vale](<https://commons.wikimedia.org/wiki/File:Portalegre_RN_-_Cachoeira_do_Pinga_(4575922249).jpg>), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped.
- Map of Cachoeira do Pinga: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Outline of the state: [MapSVG](https://mapsvg.com/maps/brazil), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
