# Create Recovery Center

A complete React, Vite, and Tailwind CSS v4 redesign of the original Create Recovery Center homepage with an origami-inspired visual language.

## Run

```sh
npm install
npm run dev
```

## Verify

```sh
npm run build
npx tsc --noEmit
npx playwright test
```

The browser suite checks desktop, tablet, and mobile layouts, all 13 homepage sections, navigation, the hero video's motion preference handling, the live indicator animation, treatment accordions, reviews, the facility gallery, FAQs, and insurance form validation.

## Implementation

- `src/App.tsx`: Complete homepage and interactive sections.
- `src/index.css`: Responsive origami layouts, diagonal hero divider, angled section folds, and the live indicator animation.
- `src/buttons.css`: Original button styles, preserved from the reference.
- `src/data.ts`: Original programs, testimonials, staff, FAQs, and insurance information.
- `src/components/InsuranceForm.tsx`: Validated insurance inquiry form.
- `public/`: Locally hosted original imagery, original therapy video, and original Inter and Plus Jakarta Sans font files.

Brand assets and homepage content originate from https://binec.github.io/crc/ and its public source repository. The original video is from Pexels.

## Insurance Requests

As on the source implementation, this static website does not transmit or store form data. A validated submission prepares a request in the visitor's email app, where the visitor must review and send it. The form explicitly explains this behavior and also links to the center's existing secure insurance form. There is no simulated submission success or unconfigured backend endpoint.
