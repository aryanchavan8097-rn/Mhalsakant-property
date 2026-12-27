# Project photography and brochure artwork

- `building/`: user-supplied building image used in the homepage hero.
- `exterior/`: brochure building elevations, identified as artistic impressions.
- `interior/`: illustrative stock interiors. These are not photographs of Vindhya Heights residences.
- `amenities/`: brochure amenity renderings plus clearly labelled illustrative stock references; stock images do not depict actual project facilities.
- `location/`: location map reproduced from the brochure.
- `commercial/`: reserved for verified project photography; no commercial stock photos are used.
- `floor-plans/`: brochure site, residential, shop and office plans.
- `logo/`: project and developer logos cropped from the brochure.

Stock references are stored with the `reference-` filename prefix and receive an on-image “Stock · not project” label. They are local copies from Unsplash and are used under the [Unsplash License](https://unsplash.com/license):

- `interior/reference-1-bhk-living-room.jpg` — Prydumano Design, [Unsplash](https://unsplash.com/photos/a-modern-living-room-with-a-large-window-vIbxvHj9m9g)
- `interior/reference-2-bhk-bedroom.jpg` — Spacejoy, [Unsplash](https://unsplash.com/photos/modern-bedroom-with-white-upholstered-bed-RUvW1KGD9a4)
- `amenities/reference-temple-exterior.jpg` — Usha Kiran, [Unsplash](https://unsplash.com/photos/a-statue-is-shown-against-a-temple-4MG-N4Bs2FY)
- `amenities/reference-senior-seating-garden.jpg` — Robyn Louise, [Unsplash](https://unsplash.com/photos/a-wooden-bench-sitting-in-the-middle-of-a-garden-CcsE7vnn4RY)
- `amenities/reference-open-parking.jpg` — John Matychuk, [Unsplash](https://unsplash.com/photos/aerial-view-of-cars-parked-on-parking-lot-yvfp5YHWGsc)
- `amenities/reference-rainwater-detail.jpg` — Jessica Fox, [Unsplash](https://unsplash.com/photos/a-pipe-on-top-of-a-building-next-to-a-fence-LOcApIJ521k)
- `amenities/reference-solar-water-heater.jpg` — muhammed ismaila, [Unsplash](https://unsplash.com/photos/a-solar-water-heater-sitting-on-top-of-a-field-yFHVzQpzm2g)
- `amenities/reference-gazebo.jpg` — Randy Fath, [Unsplash](https://unsplash.com/photos/photo-of-gazebo-with-curtain-and-string-lights-csK5XPO87lI)
- `amenities/reference-generator.jpg` — Sergio Martins, [Unsplash](https://unsplash.com/photos/a-large-white-generator-next-to-wall-mounted-power-inverters-8L87M97U8T8)
- `amenities/reference-elevator-lobby.jpg` — Aalo Lens, [Unsplash](https://unsplash.com/photos/modern-lobby-with-elevators-and-reception-desk-b08Pe9MV_eU)
- `amenities/reference-mailboxes.jpg` — Ivett M, [Unsplash](https://unsplash.com/photos/metal-mailboxes-on-beige-wall-MFt549miJBM)
- `amenities/reference-security-cameras.jpg` — Michał Jakubowski, [Unsplash](https://unsplash.com/photos/security-cameras-on-pole-against-sky-oQD9uq4Rd4I)
- `amenities/reference-cctv-camera.jpg` — Pawel Czerwinski, [Unsplash](https://unsplash.com/photos/white-security-camera-on-post-zBTYRFCeaS0)

Supported formats: JPG, PNG, WebP and AVIF. Images are discovered from their category folders at build time. Brochure visuals and plans are indicative and should be checked against current project documents.

Project details, contact links, specifications and the brochure disclaimer are editable in `src/data/project.js`.
