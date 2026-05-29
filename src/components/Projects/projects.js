import shoeStoreImage from "../../assets/projects/shoe-store.jpg";
import spaceTourismImage from "../../assets/projects/space-tourism.jpg";
import billingAppImage from "../../assets/projects/billing-app.jpg";
import adviceSlipImage from "../../assets/projects/advice-slip.jpg";
import landingPageImage from "../../assets/projects/landing-page.jpg";
import html5Logo from "../../assets/about-me/html5-logo.svg";
import css3Logo from "../../assets/about-me/css3-logo.svg";
import javaScriptLogo from "../../assets/about-me/javascript-logo.svg";
import reactLogo from "../../assets/about-me/react-logo.svg";
import bootstrapLogo from "../../assets/about-me/bootstrap-logo.svg";
import materialUILogo from "../../assets/about-me/material-ui-logo.svg";
import figmaLogo from "../../assets/about-me/figma-logo.svg";

export const projects = [
  {
    id: 1,
    title: "Shoe Store",
    image: shoeStoreImage,
    description: [
      "Developed an eCommerce shoe store with dynamic data via API",
      "Built interactive product search, sorting, and cart management features",
      "Responsive design optimized for all screen sizes",
      "Added product labels for New and Sale items",
    ],
    technologies: [
      { logo: html5Logo, name: "HTML5" },
      { logo: css3Logo, name: "CSS" },
      { logo: reactLogo, name: "React" },
      { logo: javaScriptLogo, name: "JavaScript" },
      { logo: bootstrapLogo, name: "Bootstrap" },
    ],
    githubLink: "https://github.com/MarinaDiana01/shoe-store",
    liveDemo: "https://shoe-store-ecommerce.netlify.app/",
  },
  {
    id: 2,
    title: "Space Tourism",
    image: spaceTourismImage,
    description: [
      "The project involved building a complex website dedicated to exploring outer space, based on a Figma design",
      "Fixed navigation issues between pages by reconfiguring routes",
      "Responsive across all devices",
      "Upcoming features include star maps and an events calendar",
    ],
    technologies: [
      { logo: html5Logo, name: "HTML5" },
      { logo: css3Logo, name: "CSS" },
      { logo: reactLogo, name: "React" },
      { logo: javaScriptLogo, name: "JavaScript" },
      { logo: figmaLogo, name: "Figma" },
    ],
    githubLink: "https://github.com/MarinaDiana01/space-tourism",
    liveDemo: "https://project-space-tourism.netlify.app/",
  },
  {
    id: 3,
    title: "Billing App",
    image: billingAppImage,
    description: [
      "Interactive tip calculator",
      "Calculates tip and total amount per person using the bill, people count, and tip percentage.",
      "Built a fully responsive interface with mobile-first optimization",
      "Extended the application with statistics and history sections for intuitive display",
    ],
    technologies: [
      { logo: html5Logo, name: "HTML5" },
      { logo: css3Logo, name: "CSS" },
      { logo: reactLogo, name: "React" },
      { logo: javaScriptLogo, name: "JavaScript" },
      { logo: figmaLogo, name: "Figma" },
    ],
    githubLink: "https://github.com/MarinaDiana01/billing-app",
    liveDemo: "https://project-billing-app.netlify.app/",
  },
  {
    id: 4,
    title: "Advice Slip",
    image: adviceSlipImage,
    description: [
      "Generates random advice using the Advice Slip API",
      "Interface design was created to provide accessible and intuitive navigation for all users",
      "Fully responsive",
      "Implemented a favorites feature for saving and managing advice efficiently",
    ],
    technologies: [
      { logo: html5Logo, name: "HTML5" },
      { logo: css3Logo, name: "CSS" },
      { logo: reactLogo, name: "React" },
      { logo: javaScriptLogo, name: "JavaScript" },
      { logo: materialUILogo, name: "Material UI" },
    ],
    githubLink: "https://github.com/MarinaDiana01/advice-slip",
    liveDemo: "https://project-advice-slip.netlify.app/",
  },
  {
    id: 5,
    title: "Landing Page",
    image: landingPageImage,
    description: [
      "Developed according to Figma designs, the landing page unites resources and design experts",
      "User-focused, intuitive design",
      "Optimized the landing page for various screen sizes to maintain a consistent design",
      "JavaScript will be integrated in future updates to create a more interactive user experience that enhances usability",
    ],
    technologies: [
      { logo: html5Logo, name: "HTML5" },
      { logo: css3Logo, name: "CSS" },
      { logo: figmaLogo, name: "Figma" },
    ],
    githubLink: "https://github.com/MarinaDiana01/landing-page",
    liveDemo: "https://project-landing-pagee.netlify.app/",
  },
];
