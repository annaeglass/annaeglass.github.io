import React, { FormEvent, useEffect, useState } from "react";
import { art as artImages, dataHumanism as dataHumanismFolders } from "virtual:public-images";

type Page = "home" | "resume" | "portfolio" | "artwork";

/** Every routable page; Resume is reached from the link on Home, not the nav. */
const pages: Page[] = ["home", "resume", "portfolio", "artwork"];

const navigation: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "portfolio", label: "Portfolio" },
  { id: "artwork", label: "Artwork" },
];

/** One image in a gallery grid. `href` makes the image and caption a link. */
type GalleryItem = {
  src: string;
  caption: string;
  href?: string;
};

type Project = {
  id: string;
  /** Short label for the sticky jump bar at the top of the Portfolio page. */
  navLabel: string;
  title: string;
  intro: string;
  color: string;
  /** Feature projects: one large image beside the text. */
  image?: string;
  /** Optional three-photo collage in place of `image`: the first fills the
   * left half, the other two stack on the right. */
  collage?: [string, string, string];
  /** Optional pair of overlapping images in place of `image`: the first sits
   * top-left, the second overlaps it at the bottom-right. */
  layered?: [string, string];
  caption?: string;
  href?: string;
  linkLabel?: string;
  /** Gallery projects: a grid of captioned images under the text. */
  gallery?: GalleryItem[];
  /** Optional sample projects, shown as a grid under the text and image. */
  highlights?: { title: string; tags: string; description: string }[];
};

const projects: Project[] = [
  {
    id: "wpdx",
    navLabel: "Global Water Challenge",
    title: "Global Water Challenge — WPdx",
    intro:
      "The Water Point Data Exchange (WPdx) is the world's largest open-source database of water point data. I supported the WPdx dataset and Decision Tools App, an open-source web app that turns machine learning-based datasets into maps of water service gaps, data quality, and whether water points are working. The project taught me how clear data visualization can guide decisions, like helping a local planner decide where the next well should go.\n\nI also mapped watershed restoration efforts for several programs across the Global Water Challenge. ",
    layered: ["portfolio/wpdx-1.jpg", "portfolio/wpdx-2.jpg"],
    caption: "",
    href: "https://www.waterpointdata.org/access-data/",
    linkLabel: "Water Point Data Exchange",
    color: "bg-[#C1C7B6]",
  },
  {
    id: "ace",
    navLabel: "Apex Clean Energy",
    title: "Apex Clean Energy",
    intro:
      "I'm currently building internal geospatial apps to support renewable energy project development. Most of that work is proprietary, so below is a description of a few of the projects I've led:",
    image: "portfolio/ace_overview.jpg",
    caption: "",
    highlights: [
      {
        title: "Survey Data Repository",
        tags: "TypeScript · MapLibre · GeoParquet",
        description:
          "Designed and built a custom web app from scratch that pairs a fast map viewer with a searchable data catalog. I managed the project end-to-end, from defining requirements through company-wide launch.",
      },
      {
        title: "Code-to-Flowchart Skill",
        tags: "Claude Skills · AI tooling",
        description:
          "Built a Claude Skill that turns code into flowcharts, so software developers can quickly understand the logic and keep pace with AI-enabled software development.",
      },
      {
        title: "Site Suitability Analysis",
        tags: "Python / ArcPy · Geoprocessing",
        description:
          "Re-architected a critical site suitability analysis to run 5x faster with live data validation across 50-100+ environmental and infrastructure datasets, which reduces the time to iterate on site design.",
      },
      {
        title: "Renewable Energy Development Platform",
        tags: "ArcGIS · UX",
        description:
          "Maintain and extend a web app that 200+ users rely on daily for renewable energy development. Keep its layers, widgets, and symbology beautiful and useful as project needs change.",
      },
    ],
    color: "bg-[#E8D2AA]",
  },
  {
    id: "pips",
    navLabel: "PIPS",
    title: "The Project on International Peace and Security (PIPS)",
    intro:
      "I authored a white paper forecasting the security risks of increased reliance on desalination, the process of converting saltwater to freshwater, often in response to freshwater scarcity. \n\n I completed extensive research, including interviews with more than 20 experts from academia and national security. Then, I presented the findings to more than 175 members of the foreign policy community, including the Atlantic Council, the Brookings Institution, CSIS, the Joint Forces Staff College, and USAID.",
    collage: ["portfolio/pips-0.jpg", "portfolio/pips-1.JPG", "portfolio/pips-2.JPG"],
    caption: "",
    href: "https://www.wm.edu/offices/global-research/research/pips/white_papers/2022-2023/",
    linkLabel: "Read the white papers",
    color: "bg-[#F7F3EC]",
  },
  {
    id: "geolab",
    navLabel: "GeoLab",
    title: "GeoLab — Geospatial Intelligence",
    intro:
      "Using ArcGIS, Google Earth Engine, and satellite imagery, my team traced the effects of international mining, development, and water management policy over time. We published geospatial intelligence articles with the National Geospatial-Intelligence Agency and the Global Environment Facility.",
    color: "bg-[#E5DDD0]",
    gallery: [
      { src: "portfolio/img-1.png", 
        caption: "Time-series analysis of after a water management policy change.",
        href: "https://www.tearline.mil/public_page/afghanistan-water"
       },
      { src: "portfolio/img-2.png", 
        caption: "Sentinel-1 Analysis of development in a high-tech industrial park.",
        href: "https://www.tearline.mil/public_page/tech-park-shanghai"
      },
    ],
  },
  {
    id: "gis",
    navLabel: "GIS",
    title: "GIS",
    intro: "A sample of maps created during my GIS coursework.",
    color: "bg-[#F7F3EC]",
    gallery: [
      { src: "portfolio/gis-1.jpg", caption: "Modeling puma habitat suitability." },
      { src: "portfolio/gis-2.png", caption: "Oregon transportation routes potentially impacted by volcanoes." },
      { src: "portfolio/gis-3.jpg", caption: "Threat levels in African elephant ranges." },
      {
        src: "portfolio/gis-4.png",
        caption: "Mock Habitat Suitability Analysis.",
        href: "https://storymaps.arcgis.com/stories/1b1a123016c24621a3a1db287be0b248",
      },
    ],
  },
  {
    id: "vis",
    navLabel: "Data Visualization",
    title: "Data Visualization",
    intro:
      "A sample of visualizations created during my data science coursework.",
    color: "bg-[#D9BCAC]",
    gallery: [
      { src: "portfolio/vis-2.png", caption: "Pairwise linear correlations between the relative abundances of different phyla in microbiome samples." },
      { src: "portfolio/vis-3.png", caption: "Parallel coordinates plot of the phylum abundances by individuals sampled." },
      { src: "portfolio/vis-4.png", caption: "Stacked bar chart of the proportion of movies by film type in each year." },
      { src: "portfolio/vis-5.png", caption: "Heatmap of relative abundance of bacterial phyla across many samples." },
    ],
  },
];

/**
 * Hand-drawn data vis projects on the Artwork page. Every folder in
 * public/data-humanism/ named project1, project2, ... shows up automatically,
 * in number order. Inside each folder, images are read alphabetically:
 *   - the FIRST file is the large image on the left
 *   - every other file becomes a square thumbnail under the description
 * Title and description come from the entry below whose key matches the
 * folder name; a folder without an entry still shows, with placeholder text.
 * Captions are optional and keyed by the image's exact file name; they show
 * under the thumbnail (or the main image) and in the expanded view.
 */
const dataHumanismText: Record<
  string,
  { title: string; description: string; captions?: Record<string, string> }
> = {
  project1: {
    title: "Chance Encounters",
    description:
      'I collected data on all of the “chance encounters” I had over the course of a week. A chance encounter in this case means a verbal interaction with a person whom I was not expecting to see.\n\n Each line represents a different day, and each circle represents a chance encounter. A combination of size, color, line, and shadow describe the interaction. This visualization reflects my love for coincidence and connection. \n\n You can see the full project [here](/chance-encounters/index.html).',
    captions: {
      "1_planning.jpg": "Planning sketch",
      "2_planning.jpeg": "Legend planning",
    },
  },
  project2: {
    title: "People I Met",
    description: "I recorded each time I met someone new over four weeks. I had moved recently, joined an outdoor club, and was taking a course at work, so I was meeting new people constantly and wanted to appreciate how cool that was. \n\n I included the legend and my planning sketch in the gallery because I think the process behind these visualizations is neat! You can see how I decided to draw stars (meeting new people makes me think of possibilities, like shooting stars!), how I chose my color palette, and, unrelated, some notes I took while planning a hike with a friend (pb&j, 8/9 am).",
    captions: {
      "1_legend.jpg": "Legend",
      "2_planning.jpg": "Planning sketch",
    },
  },
  project3: {
    title: "Road Trip Activities",
    description: "Here's a mini one! During my study abroad in Iceland (studying renewable energy infrastructure), we had an 8-hour bus ride from Akureyri to Ísafjörður. Every 2-ish hours, and not very stealthily, I observed how my classmates were passing the time. \n\n Each square is a seat on the bus and empty seats are recorded as well.",
    captions: {
      "1_planning.jpg": "Data collection sketch",
    },
  },
};

const dataHumanismProjects = Object.keys(dataHumanismFolders)
  .filter((folder) => /^project\d+$/i.test(folder))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((folder) => ({
    folder,
    title: dataHumanismText[folder]?.title ?? "Untitled project",
    description: dataHumanismText[folder]?.description ?? "",
    captions: dataHumanismText[folder]?.captions ?? {},
  }));

/** "data-humanism/project1/1_legend.jpg" → "1_legend.jpg" */
const fileName = (path: string) => path.slice(path.lastIndexOf("/") + 1);

const assetUrl = (file: string) => `${import.meta.env.BASE_URL}${file}`;

function Header({ page, onNavigate }: { page: Page; onNavigate: (page: Page) => void }) {
  return (
    <header className="site-header">
      <button className="wordmark" onClick={() => onNavigate("home")} aria-label="Go home">
        ANNA GLASS
      </button>
      <nav className="primary-nav" aria-label="Primary navigation">
        {navigation.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={page === item.id ? "active" : ""}
            aria-current={page === item.id ? "page" : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

function ImagePlaceholder({ filename, className = "" }: { filename: string; className?: string }) {
  return (
    <div
      className={`image-placeholder ${className}`}
      role="img"
      aria-label={`Placeholder for ${filename}`}
    >
      <span>Image</span>
      <small>{filename}</small>
    </div>
  );
}

/** Shows /public/{src}; falls back to a labeled placeholder if the file is missing. */
function Photo({
  src,
  alt,
  className = "",
  onLoad,
}: {
  src: string;
  alt: string;
  className?: string;
  onLoad?: React.ReactEventHandler<HTMLImageElement>;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <ImagePlaceholder filename={src} className={className} />;
  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      className={`photo ${className}`}
      loading="lazy"
      onLoad={onLoad}
      onError={() => setFailed(true)}
    />
  );
}

function Gallery({ items, title }: { items: GalleryItem[]; title: string }) {
  return (
    <div
      className={`gallery-grid ${items.length === 3 || items.length > 4 ? "three-up" : "two-up"}`}
    >
      {items.map((item) => {
        const href = item.href ?? assetUrl(item.src);
        return (
          <figure className="gallery-item" key={item.src}>
            <a href={href} target="_blank" rel="noreferrer" className="gallery-frame">
              <Photo src={item.src} alt={`${title}: ${item.caption}`} />
            </a>
            <figcaption>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.caption} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                item.caption
              )}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/** Full-screen image viewer. Esc closes; arrow keys step through `images`. */
function Lightbox({
  images,
  index,
  title,
  captions,
  onChange,
  onClose,
}: {
  images: string[];
  index: number;
  title: string;
  /** Optional caption per image, same order as `images`. */
  captions?: (string | undefined)[];
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const count = images.length;
  const step = (delta: number) => onChange((index + delta + count) % count);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (count > 1 && event.key === "ArrowRight") onChange((index + 1) % count);
      if (count > 1 && event.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [index, count, onChange, onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, image ${index + 1} of ${count}`}
      onClick={onClose}
    >
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img
          src={assetUrl(images[index])}
          alt={captions?.[index] ?? `${title}, image ${index + 1} of ${count}`}
        />
        {captions?.[index] && <figcaption>{captions[index]}</figcaption>}
      </figure>
      <button className="lightbox-close" onClick={onClose} aria-label="Close" autoFocus>
        ×
      </button>
      {count > 1 && (
        <>
          <button
            className="lightbox-arrow prev"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
          >
            ←
          </button>
          <button
            className="lightbox-arrow next"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
          >
            →
          </button>
          <p className="lightbox-count">
            {index + 1} / {count}
          </p>
        </>
      )}
    </div>
  );
}

/**
 * Tech Stack on the home page. Each item is [name] or [name, detail];
 * the detail shows in smaller, lighter text after the name.
 */
const techStack: { group: string; items: [string, string?][] }[] = [
  {
    group: "Data & analysis",
    items: [
      ["Python", "pandas, scikit-learn, matplotlib, Jupyter"],
      ["R"],
      ["SQL", "PostgreSQL, SQL Server"],
      ["Tableau"],
      ["Excel"],
      ["Git & GitHub"],
    ],
  },
  {
    group: "Geospatial",
    items: [
      ["ArcGIS"],
      ["PostGIS"],
      ["GeoPandas & GDAL"],
      ["Web maps", "ArcGIS Enterprise Portal, ArcGIS Online, Leaflet, Mapbox"],
      ["Raster & vector analysis"],
      ["Satellite imagery", "Landsat, Sentinel, Google Earth Engine"],
    ],
  },
  {
    group: "Machine learning",
    items: [
      ["PyTorch & TensorFlow"],
      ["Text classification & NLP"],
      ["Image classification"],
      ["LLM workflows", "Claude Code"],
    ],
  },
  {
    group: "Web & design",
    items: [
      ["HTML & CSS"],
      ["JavaScript & TypeScript"],
      ["React"],
      ["Figma"],
      ["Wireframing & prototyping"],
    ],
  },
];

/** Turns [link text](https://url) inside a plain string into real links. */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    return match ? (
      <a key={i} href={match[2]} target="_blank" rel="noopener noreferrer" className="underline">
        {match[1]}
      </a>
    ) : (
      part
    );
  });
}

/** One Data Humanism project: large image, description, clickable thumbnails. */
function DataHumanismProject({
  folder,
  title,
  description,
  captions,
}: {
  folder: string;
  title: string;
  description: string;
  captions: Record<string, string>;
}) {
  const images = dataHumanismFolders[folder] ?? [];
  const imageCaptions = images.map((src) => captions[fileName(src)]);
  const [open, setOpen] = useState<number | null>(null);
  const [cover, ...thumbs] = images;

  return (
    <article className="art-feature">
      <figure className="art-media">
        {cover ? (
          <button className="art-cover" onClick={() => setOpen(0)} aria-label={`Expand ${title}`}>
            <Photo src={cover} alt={imageCaptions[0] ?? title} />
          </button>
        ) : (
          <ImagePlaceholder filename={`data-humanism/${folder}/`} />
        )}
        {imageCaptions[0] && <figcaption>{imageCaptions[0]}</figcaption>}
      </figure>
      <div className="art-copy">
        <h3>{title}</h3>
        <p style={{ whiteSpace: "pre-line" }}>{withLinks(description)}</p>
        {thumbs.length > 0 && (
          <ul className="thumb-grid" aria-label={`More images from ${title}`}>
            {thumbs.map((src, i) => {
              const caption = imageCaptions[i + 1];
              return (
                <li key={src}>
                  <button
                    onClick={() => setOpen(i + 1)}
                    aria-label={`Expand ${caption ?? `image ${i + 2} of ${images.length}`}`}
                  >
                    <Photo src={src} alt="" />
                  </button>
                  {caption && <p className="thumb-caption">{caption}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {open !== null && (
        <Lightbox
          images={images}
          index={open}
          title={title}
          captions={imageCaptions}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </article>
  );
}

/**
 * In-page link for the sticky jump bars. The site routes on the URL hash
 * (#/portfolio), so a plain href="#id" would change the route and land on
 * Home; this scrolls to the section instead.
 */
function JumpLink({ target, children }: { target: string; children: React.ReactNode }) {
  return (
    <a
      href={`#${target}`}
      onClick={(event) => {
        event.preventDefault();
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}

/**
 * Sketchbook image that keeps its real proportions. Its width share in the
 * row is set from the image's aspect ratio once it loads (see .justified-grid).
 */
function ArtTile({ src, onOpen }: { src: string; onOpen: () => void }) {
  const [ratio, setRatio] = useState(4 / 3);
  return (
    <button
      className="art-tile"
      style={{ "--ratio": ratio } as React.CSSProperties}
      onClick={onOpen}
      aria-label="Expand artwork"
    >
      <Photo
        src={src}
        alt="Artwork"
        onLoad={(event) => {
          const img = event.currentTarget;
          if (img.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
        }}
      />
    </button>
  );
}

function Home({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main>
      <section className="home-hero page-shell">
        <div className="portrait-wrap">
          <Photo src="portrait.jpg" alt="Anna at a geothermal power plant in Iceland" className="portrait" />
        </div>
        <div className="hero-copy">
          <h1>Hi, I'm Anna</h1>
          <p className="hero-intro">
            A software developer & data designer solving problems in sustainability and the water-energy nexus. 
            I build geospatial apps to accelerate renewable energy development across the United States.
            I also spent several years doing data analysis for watershed restoration and
            global rural water access.
          </p>
          <p className="hero-intro">
            I strive to be a thoughtful designer and a systems thinker. I love understanding how everyday design decisions 
            affect the world around us—AKA, how do things work, why, and can we do better?
            That interest manifests in my work,
            where my primary contribution is improving workflows with code, and my personal life, where I am constantly 
            observing and creating through my artwork.
          </p>
          <div className="hero-actions">
            <button className="button-link dark" onClick={() => onNavigate("resume")}>
              Read my resume <span aria-hidden="true">→</span>
            </button>
            <button className="button-link" onClick={() => onNavigate("portfolio")}>
              Explore my portfolio <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section className="areas-section page-shell" aria-labelledby="areas-title">
        <div className="section-heading">
          <h2 id="areas-title">My domains</h2>
        </div>
        <div className="area-groups">
          <div className="area-group">
            <p className="area-label">Skills</p>
            <div className="area-grid">
              {[
                [
                  "Data design & visualization",
                ],
                [
                  "Code-based systems improvement",
                ],
                [
                  "Analytical research & writing",
                ],
              ].map(([title, description]) => (
                <article className="area-card" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="area-group">
            <p className="area-label">Subject Areas</p>
            <div className="area-grid">
              {[
                [
                  "Sustainable development",
                ],
                ["Renewable energy"],
                [
                  "WASH & water resources",
                ],
              ].map(([title, description]) => (
                <article className="area-card" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="tech-stack">
          <p className="area-label">Tech Stack</p>
          <dl>
            {techStack.map(({ group, items }) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>
                  {items.map(([name, detail], index) => (
                    <React.Fragment key={name}>
                      {index > 0 && <span className="tech-sep"> · </span>}
                      {name}
                      {detail && <span className="tech-detail"> ({detail})</span>}
                    </React.Fragment>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}

function Resume() {
  return (
    <main className="page-shell interior-page">
      <div className="page-title-row">
        <div>
          <h1>Resume</h1>
        </div>
        <a className="button-link dark" href="/resume.pdf" download>
          Download PDF <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="resume-frame">
        <object
          data="/resume.pdf#toolbar=0&navpanes=0&view=FitH"
          type="application/pdf"
          aria-label="Resume PDF"
        >
          <div className="resume-fallback">
            <a href="/resume.pdf">Open resume</a>
          </div>
        </object>
      </div>
    </main>
  );
}

function Portfolio() {
  return (
    <main className="portfolio-page">
      <nav className="project-jump" aria-label="Jump to project">
        <div className="page-shell">
          {projects.map((project) => (
            <JumpLink target={project.id} key={project.id}>
              {project.navLabel}
            </JumpLink>
          ))}
        </div>
      </nav>
      <div>
        {projects.map((project, index) => (
          <article
            id={project.id}
            className={`project-section text-[#4A3525] ${project.color} ${project.highlights ? "has-highlights" : ""}`}
            key={project.id}
          >
            {project.gallery ? (
              <div className="page-shell gallery-section">
                <div className="gallery-intro">
                  <div>
                    <h2>{project.title}</h2>
                  </div>
                  <p className="whitespace-pre-line">{project.intro}</p>
                </div>
                <Gallery items={project.gallery} title={project.title} />
              </div>
            ) : (
              <div className={`page-shell project-layout ${index % 2 ? "reverse" : ""}`}>
                <div className="project-copy">
                  <h2>{project.title}</h2>
                  <p className="whitespace-pre-line">{project.intro}</p>
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      {project.linkLabel ?? "View project"} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.highlights && (
                    <div className="project-highlights">
                      <ul>
                        {project.highlights.map(({ title, tags, description }) => (
                          <li key={title}>
                            <h3>{title}</h3>
                            <p className="highlight-tags">{tags}</p>
                            <p>{description}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {(project.image || project.collage || project.layered) && (
                  <figure className="project-figure">
                    {(() => {
                      const alt = project.caption ?? project.title;
                      const media = project.collage ? (
                        <div className="collage">
                          {project.collage.map((src, i) => (
                            <Photo key={src} src={src} alt={`${alt}, photo ${i + 1}`} />
                          ))}
                        </div>
                      ) : project.layered ? (
                        <div className="layered">
                          {project.layered.map((src, i) => (
                            <Photo key={src} src={src} alt={`${alt}, image ${i + 1}`} />
                          ))}
                        </div>
                      ) : (
                        <Photo src={project.image!} alt={alt} />
                      );
                      return project.href ? (
                        <a href={project.href} target="_blank" rel="noreferrer">
                          {media}
                        </a>
                      ) : (
                        media
                      );
                    })()}
                    {project.caption && <figcaption>{project.caption}</figcaption>}
                  </figure>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

function Artwork() {
  const [openArt, setOpenArt] = useState<number | null>(null);
  return (
    <main>
      <nav className="project-jump" aria-label="Jump to artwork section">
        <div className="page-shell">
          <JumpLink target="data-humanism">Hand-Drawn Data Visualizations</JumpLink>
          <JumpLink target="sketchbook-gallery">Sketchbook</JumpLink>
          <JumpLink target="early-work">Early Work</JumpLink>
        </div>
      </nav>

      <section id="data-humanism" className="data-humanism page-shell">
        <div className="section-heading">
          <h2>Hand-Drawn Data Visualizations</h2>
          <p> <br></br>I love creating hand-drawn data visualizations using observations from life. We often assume that the purpose of data visualization is to convey large amounts of information in little time. <a href="https://giorgialupi.com/data-humanism-my-manifesto-for-a-new-data-world"> Data humanism</a> is an alternative design philosophy which encourages thoughtful, complex visualizations that tell a personal story.</p>
        </div>
        {dataHumanismProjects.map((piece) => (
          <DataHumanismProject key={piece.folder} {...piece} />
        ))}
      </section>

      <section id="sketchbook-gallery" className="sketch-gallery">
        <div className="page-shell">
          <div className="section-heading">
            <h2>Sketchbook</h2>
            <p> <br></br>Art is a reflection of my design process and how I show up in the world!</p>
          </div>
          <div className="justified-grid">
            {artImages.map((file, index) => (
              <ArtTile src={file} key={file} onOpen={() => setOpenArt(index)} />
            ))}
          </div>
          {openArt !== null && (
            <Lightbox
              images={artImages}
              index={openArt}
              title="Sketchbook"
              onChange={setOpenArt}
              onClose={() => setOpenArt(null)}
            />
          )}
        </div>
      </section>

      <section id="early-work" className="early-work page-shell">
        <div className="early-work-card">
          <div>
            <h2>Early work</h2>
            <p>
              {" "}
              I didn't always know I wanted to work in data science, but there were signs! 
              As a kid, I made a bar chart of my stuffed animals by species.
              <br></br><br></br>
              The color scheme was rainbow. I loved the chart so much that I wrote a mini book about it &#62;&#62;
            </p>
          </div>
          <Photo src="kid.jpg" alt="Early artwork" />
        </div>
      </section>
    </main>
  );
}

const contactEmail = "glass.annae@gmail.com";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  /** No form service: opens the visitor's email app with the message prefilled. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const body = `${field("message")}\n\n${field("first")} ${field("last")}\n${field("email")}`;
    window.location.href =
      `mailto:${contactEmail}?subject=${encodeURIComponent(field("subject"))}` +
      `&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <section className="contact-band" id="contact" aria-labelledby="contact-title">
      <div className="contact-band-inner page-shell">
        <div className="contact-details">
          <h2 id="contact-title">Contact</h2>
          <a href={`mailto:${contactEmail}`} aria-label={`Email ${contactEmail}`}>
            glass.annae[at]gmail.com <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/in/annaeglass/" target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        {submitted ? (
          <div className="form-success" role="status">
            <p>
              Your email app should have opened with your message ready to send. If it didn't,
              email me directly at <a href={`mailto:${contactEmail}`} className="underline">glass.annae[at]gmail.com</a>.
            </p>
            <button className="text-link" onClick={() => setSubmitted(false)}>
              Back to the form
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              First
              <input name="first" autoComplete="given-name" required />
            </label>
            <label>
              Last
              <input name="last" autoComplete="family-name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Subject
              <input name="subject" required />
            </label>
            <label className="contact-message">
              Message
              <textarea name="message" rows={2} required />
            </label>
            <button type="submit" className="submit-button">
              Send <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const getPage = (): Page => {
    const hash = window.location.hash.replace("#/", "") as Page;
    return pages.includes(hash) ? hash : "home";
  };
  const [page, setPage] = useState<Page>(getPage);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPage());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (nextPage: Page) => {
    if (nextPage === page) window.scrollTo({ top: 0, behavior: "smooth" });
    else window.location.hash = `/${nextPage}`;
  };

  return (
    <div className="app">
      <Header page={page} onNavigate={navigate} />
      {page === "home" && <Home onNavigate={navigate} />}
      {page === "resume" && <Resume />}
      {page === "portfolio" && <Portfolio />}
      {page === "artwork" && <Artwork />}
      <Contact />
    </div>
  );
}
