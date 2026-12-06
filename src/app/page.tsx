const metrics = [
  { value: "15+", label: "legacy jobs migrated to Snowflake" },
  { value: "50 → 5", label: "minutes to configure a new feed" },
  { value: "15,700+", label: "matches ingested by Shotcast" },
];

const systems = [
  "Snowflake",
  "Airflow",
  "Python",
  "PySpark",
  "Trino",
  "Kubernetes",
  "Great Expectations",
  "SQL",
  "dbt",
  "DuckDB",
];

const aboutCards = [
  { label: "Email", value: "amirkazemi@ucsd.edu", href: "mailto:amirkazemi@ucsd.edu" },
  {
    label: "LinkedIn",
    value: "amir-mirkazemi",
    href: "https://www.linkedin.com/in/amir-mirkazemi/",
  },
  { label: "GitHub", value: "amir-mirkazemi", href: "https://github.com/amir-mirkazemi" },
];

const experience = [
  {
    role: "Data Engineer",
    company: "Credit One Bank",
    location: "Las Vegas, NV",
    period: "July 2025 - Present",
    stack: "Python, SQL, Airflow, PySpark, Snowflake, Trino, Kubernetes",
    summary:
      "Building production Airflow and Snowflake pipelines for Risk and Marketing teams.",
    highlights: [
      "Metadata-generator DAG converts CSV and Excel inputs into IDs, regex, and validation checks. Used by the team to build 10+ jobs.",
      "Risk feeds released through MinIO, AWS S3, validation, and Snowflake with business sign-off.",
      "SAS and SSIS jobs rebuilt in Airflow and Snowflake, including SQL views, target mappings, and an onboarding guide.",
      "File-structure and datatype checks catch malformed inputs. Fixed a recurring date-parsing defect at the source, ending manual reruns.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Advertising Checking Bureau",
    location: "Tempe, AZ",
    period: "Sep 2023 - May 2025",
    stack: "SQL, Excel",
    summary:
      "Validated about 120 claims daily with SQL and automated recurring Excel reporting workflows, reducing report preparation from about an hour to under 15 minutes.",
    highlights: [],
  },
];

const projects = [
  {
    title: "Shotcast",
    meta: "Python, DuckDB, dbt, Pydantic, AWS S3, GitHub Actions",
    detail:
      "An end-to-end soccer data platform ingesting about 15,700 matches across 11 competitions and 16,400+ players. A Pydantic contract quarantines invalid records; a DuckDB warehouse, 25 dbt tests, 180+ pytest tests, and browser tests support nightly publishing. Shot maps, player stats, and forecasts include public data-health reporting and documented model limitations.",
    href: "https://github.com/Amir-Mirkazemi/shotcast",
    linkLabel: "View repository",
    liveHref: "https://shotcast.amirdata.com",
    image: "/portfolio-images/project-shotcast.jpg",
    imageAlt: "Actual Shotcast website showing soccer statistics and shot-data analysis",
  },
  {
    title: "Weather ETL Pipeline",
    meta: "Python, GitHub Actions, SQLite, API ingestion",
    detail:
      "An automated ETL pipeline that extracts live weather data from a public API, transforms it into typed records, and loads SQLite hourly with GitHub Actions.",
    href: "https://github.com/Amir-Mirkazemi/weather-ETL-pipeline",
    linkLabel: "View repository",
    image: "/portfolio-images/project-weather.jpg",
    imageAlt: "Cloud system visual for the weather ETL pipeline",
  },
  {
    title: "Metadata Generator Airflow DAG",
    meta: "Airflow, Python, SQL metadata, Snowflake",
    detail:
      "Production work at Credit One Bank: turns CSV or Excel inputs into feed metadata, PostgreSQL IDs, regex, and validation checks. Reduced setup from about 50 to 5 minutes and supported 10+ team-built jobs.",
    href: "#work",
    linkLabel: "View experience",
    image: "/portfolio-images/ref-airflow-dag.svg",
    imageAlt: "Airflow DAG workflow graph for metadata generation",
  },
  {
    title: "Snowflake Schema Migration",
    meta: "Snowflake, Trino SQL, schema mappings",
    detail:
      "Production work at Credit One Bank: migrated 15+ legacy SAS and SSIS jobs into Airflow DAGs loading Snowflake for Risk and Marketing. Rebuilt SQL views and source-to-target mappings for business-facing schemas.",
    href: "#work",
    linkLabel: "View experience",
    image: "/portfolio-images/ref-snowflake.jpg",
    imageAlt: "Global data network visual for Snowflake schema migration",
  },
];

const notes = [
  {
    title: "Airflow DAG reliability",
    detail:
      "Patterns I use for production workflows: metadata-driven setup, idempotent tasks, clear failure points, and visible reruns.",
    href: "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
    image: "/portfolio-images/ref-airflow-dag.svg",
    imageAlt: "Airflow DAG workflow graph with orchestration dependencies",
  },
  {
    title: "Snowflake ingestion design",
    detail:
      "The core pieces I care about: schemas, target mappings, validation zones, audit tables, and reporting-ready handoffs.",
    href: "https://docs.snowflake.com/en/user-guide/data-pipelines-intro",
    image: "/portfolio-images/ref-snowflake.jpg",
    imageAlt: "Global network lights for Snowflake data pipeline concepts",
  },
  {
    title: "Great Expectations checks",
    detail:
      "Data quality work should catch malformed files, schema drift, delimiter issues, and datatype mismatches before downstream users see them.",
    href: "https://docs.greatexpectations.io/docs/core/introduction/",
    image: "/portfolio-images/ref-analytics.jpg",
    imageAlt: "Analytics dashboard screen for data quality checks",
  },
];

const skillGroups = [
  { label: "Build & orchestrate", tools: "Python, SQL, Apache Airflow, PySpark, dbt, SSIS, Pandas, NumPy" },
  { label: "Store & query", tools: "Snowflake, DuckDB, PostgreSQL, Trino, Oracle, SQL Server, MySQL" },
  { label: "Validate & deploy", tools: "Great Expectations, Pydantic, GitHub Actions, GitLab, Kubernetes" },
  { label: "Cloud & reporting", tools: "AWS S3, MinIO, AWS Cloud Foundations, Tableau, Excel, Jira" },
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader" id="top">
        <nav className="navLinks" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#notes">References</a>
          <a href="#stack">Stack</a>
        </nav>
      </header>

      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow">Data engineer / UC San Diego M.S. candidate</p>
          <h1><span className="givenName">Amir</span><span className="familyName">Mirkazemi<span className="namePeriod">.</span></span></h1>
          <div className="heroBottom">
          <p className="heroSummary">Reliable pipelines.<br />Data people can build on.</p>
          <div className="heroDetails">
          <p className="heroDescription">Data Engineer at Credit One Bank, building reliable data pipelines for Risk and Marketing. M.S. in Data Science candidate at UC San Diego.</p>
          <div className="heroActions" aria-label="Primary actions">
            <a className="primaryAction" href="mailto:amirkazemi@ucsd.edu">
              Email me
            </a>
            <a className="secondaryAction" href="#work">
              View work
            </a>
            <a className="secondaryAction" href="/amir-mirkazemi-data-engineer-resume.pdf" target="_blank">
              Resume
            </a>
          </div>
          </div>
          </div>
        </div>

      </section>

      <section className="metricBand" aria-label="Portfolio highlights">
        {metrics.map((item) => (
          <div className="metric" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="systemStrip" aria-label="Core systems">
        {systems.map((system) => (
          <span key={system}>{system}</span>
        ))}
      </section>

      <section className="section aboutSection" id="about">
        <div className="sectionHeader compactHeader">
          <h2>About Amir</h2>
        </div>
        <div className="aboutBody">
          <p>
            I build data systems that are easier to configure, test, and maintain. At Credit One
            Bank, my work spans metadata-driven automation, legacy pipeline migrations, and
            validation checks that catch issues before they reach reporting teams.
          </p>
          <p>
            Outside work, I built Shotcast to bring my interest in soccer together with data
            engineering: nightly ingestion, a tested DuckDB warehouse, and player-level analytics
            and forecasts. I&apos;m also pursuing an M.S. in Data Science at UC San Diego.
          </p>
          <div className="aboutCards" aria-label="Amir contact details">
            {aboutCards.map((item) => (
              <a className="aboutCard" href={item.href} key={item.label} rel="noreferrer" target="_blank">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience" id="work">
        <div className="sectionHeader">
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article className="timelineItem" key={`${job.company}-${job.role}`}>
              <div>
                <p className="period">{job.period}</p>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <p className="location">{job.location}</p>
              </div>
              <div>
                <p className="stack">{job.stack}</p>
                {job.role === "Data Analyst" ? (
                  <ul className="experienceHighlights analystHighlights">
                    <li><strong>SQL validation</strong>Validated about 120 claims daily with SQL</li>
                    <li><strong>Excel reporting</strong>and automated recurring Excel reporting workflows, reducing report preparation from about an hour to under 15 minutes.</li>
                  </ul>
                ) : <p>{job.summary}</p>}
                {job.highlights.length > 0 && (
                  <ul className="experienceHighlights">
                    {job.highlights.map((highlight, index) => (
                      <li key={highlight}><strong>{["50 to 5 minutes", "12 production feeds", "15+ jobs migrated", "Quality at every zone"][index]}</strong>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="sectionHeader">
          <h2>Selected projects</h2>
        </div>
        <div className="workShowcase">
        <article className="featuredProject">
          <a className="featuredProjectImage" href="https://shotcast.amirdata.com" target="_blank" rel="noreferrer" aria-label="Explore Shotcast live site">
            <img src="/portfolio-images/shotcast-product.jpg" alt="Shotcast's live interface with player shot maps, match coverage, and soccer analytics" />
          </a>
          <div className="featuredProjectCopy">
            <p className="eyebrow">Featured project / Soccer analytics</p>
            <h3>Shotcast</h3>
            <p className="projectLead">The pipeline behind every shot.</p>
            <p>Nightly ingestion into S3. Pydantic data contracts. A dbt-tested DuckDB warehouse, powering player shot maps and forecasts with public data-health reporting.</p>
            <dl className="projectFacts">
              <div><dt>15,700+</dt><dd>matches ingested</dd></div>
              <div><dt>11</dt><dd>competitions</dd></div>
              <div><dt>180+</dt><dd>pytest tests</dd></div>
            </dl>
            <p className="projectTools">Python / dbt / DuckDB / Pydantic / AWS S3 / GitHub Actions</p>
            <div className="projectActions">
              <a className="liveProjectLink" href="https://shotcast.amirdata.com" target="_blank" rel="noreferrer">Explore live site</a>
              <a href="https://github.com/Amir-Mirkazemi/shotcast" target="_blank" rel="noreferrer">GitHub repository</a>
            </div>
          </div>
        </article>
        <div className="projectGrid">
          {projects.filter((project) => project.title === "Weather ETL Pipeline").map((project) => (
            <article className="featuredProject weatherProject" key={project.title}>
              <div className="featuredProjectImage weatherImage">
                <img src={project.image} alt={project.imageAlt} />
              </div>
              <div className="featuredProjectCopy">
              <p className="eyebrow">Independent project / Weather data</p>
              <h3>{project.title}</h3>
              <p className="projectLead">Live weather. Structured data.</p>
              <p>{project.detail}</p>
              <dl className="projectFacts">
                <div><dt>Hourly</dt><dd>scheduled runs</dd></div>
                <div><dt>7</dt><dd>rotating countries</dd></div>
                <div><dt>SQLite</dt><dd>typed storage</dd></div>
              </dl>
              <p className="projectTools">Python / GitHub Actions / SQLite / Open-Meteo API</p>
              <div className="projectActions">
                <a className="liveProjectLink" href={project.href} rel="noreferrer" target="_blank">
                  GitHub repository
                </a>
                <a href={`${project.href}/actions/workflows/hourly_etl.yml`} rel="noreferrer" target="_blank">Pipeline runs</a>
              </div>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>

      <section className="section productionSection" aria-labelledby="production-title">
        <div className="sectionHeader"><h2 id="production-title">Production highlights</h2></div>
        <div className="productionList">
          {projects.filter((project) => project.href === "#work").map((project) => (
            <article className="productionItem" key={project.title}>
              {project.title === "Metadata Generator Airflow DAG" ? (
                <div className="workflowVisual metadataFlow" role="img" aria-label="CSV and Excel inputs become feed metadata, which is used to generate an Airflow DAG">
                  <div className="workflowHeading">Metadata-driven DAG generation</div>
                  <div className="workflowStages">
                    <div className="workflowStage"><div className="filePair"><span>CSV</span><span>XLSX</span></div><strong>CSV / Excel</strong><small>Input files</small></div>
                    <span className="workflowArrow" aria-hidden="true">→</span>
                    <div className="workflowStage"><div className="metadataSheet"><span>feed</span><span>columns</span><span>rules</span></div><strong>Feed metadata</strong><small>Configuration</small></div>
                    <span className="workflowArrow" aria-hidden="true">→</span>
                    <div className="workflowStage"><div className="dagPreview"><img src="/portfolio-images/brand-airflow.svg" alt="" /><svg viewBox="0 0 100 42" aria-hidden="true"><path d="M12 21H35L50 8H85M35 21L50 34H85" fill="none" stroke="currentColor" strokeWidth="2"/><g fill="currentColor"><rect x="5" y="15" width="13" height="12" rx="2"/><rect x="48" y="2" width="13" height="12" rx="2"/><rect x="48" y="28" width="13" height="12" rx="2"/><rect x="80" y="2" width="13" height="12" rx="2"/><rect x="80" y="28" width="13" height="12" rx="2"/></g></svg></div><strong>Airflow DAG</strong><small>Generated workflow</small></div>
                  </div>
                </div>
              ) : (
                <div className="workflowVisual migrationFlow" role="img" aria-label="Legacy SAS and SSIS jobs migrate into Airflow workflows that load a Snowflake table">
                  <div className="workflowHeading">Legacy jobs to Snowflake tables</div>
                  <div className="workflowStages">
                    <div className="workflowStage"><div className="legacyPair"><span>SAS</span><span>SSIS</span></div><strong>SAS / SSIS</strong><small>Legacy jobs</small></div>
                    <span className="workflowArrow" aria-hidden="true">→</span>
                    <div className="workflowStage"><div className="workflowIcon"><img src="/portfolio-images/brand-airflow.svg" alt="" /></div><strong>Airflow</strong><small>Automated DAGs</small></div>
                    <span className="workflowArrow" aria-hidden="true">→</span>
                    <div className="workflowStage"><div className="warehousePreview"><img src="/portfolio-images/brand-snowflake.svg" alt="" /><div className="tablePreview"><i/><i/><i/><i/><i/><i/></div></div><strong>Snowflake table</strong><small>Loaded data</small></div>
                  </div>
                </div>
              )}
              <div><p className="eyebrow">Credit One Bank</p><h3>{project.title}</h3></div>
              <div><p>{project.detail.replace("Production work at Credit One Bank: turns", "Turns").replace("Production work at Credit One Bank: migrated", "Migrated")}</p><a href="#work">Related experience</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section notesSection" id="notes">
        <div className="sectionHeader">
          <h2>Engineering references</h2>
        </div>
        <div className="notesGrid">
          {notes.map((note) => (
            <a className="noteCard" href={note.href} key={note.title} rel="noreferrer" target="_blank">
              <div className="noteVisual">
                <img src={note.image} alt={note.imageAlt} />
              </div>
              <span>External reference</span>
              <h3>{note.title}</h3>
              <p>{note.detail}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section stackSection" id="stack">
        <div>
          <h2>Technical stack</h2>
        </div>
        <div className="skillGrid">
          {skillGroups.map((group) => (
            <div className="skillGroup" key={group.label}><h3>{group.label}</h3><p>{group.tools}</p></div>
          ))}
        </div>
      </section>

      <section className="section education">
        <div className="educationIntro">
          <h2>Education</h2>
          <p>Graduate data science training backed by information technology fundamentals and production data engineering work.</p>
        </div>
        <div className="educationDetails">
          <article className="educationCard">
            <div className="schoolMark">UCSD</div>
            <div>
              <h3>University of California, San Diego</h3>
              <p>Master of Science in Data Science</p>
              <div className="schoolMeta"><span>Expected Apr 2027</span><span>GPA 4.0</span></div>
              <span>Halicioglu Data Science Scholarship</span>
            </div>
          </article>
          <article className="educationCard">
            <div className="schoolMark asuMark">ASU</div>
            <div>
              <h3>Arizona State University, Polytechnic</h3>
              <p>BS Information Technology</p>
              <div className="schoolMeta"><span>Completed Aug 2025</span><span>GPA 4.0</span></div>
              <span>New American Scholarship for Academic Excellence</span>
              <span>Dean&apos;s List, 6 semesters</span>
            </div>
          </article>
        </div>
        <p className="certification">AWS Academy Cloud Foundations</p>
      </section>

      <footer className="footer">
        <p>Amir Mirkazemi <span>Data engineer</span></p>
        <a href="#top">Back to top</a>
      </footer>
    </main>
  );
}
