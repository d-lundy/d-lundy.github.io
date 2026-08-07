import Socials from "@components/socials";

interface ProfileCardProps {
  aboutMe: readonly string[];
  email: string;
  github: string;
  linkedin: string;
  name: string;
  position: string;
  profileImage: string;
  skills: readonly string[];
  xcom: string;
}

/**
 * About page. Uses the same section-header rhythm as the writing index so the
 * two pages read as one site.
 */
const ProfileCard = ({
  aboutMe,
  email,
  github,
  linkedin,
  name,
  position,
  profileImage,
  skills,
  xcom,
}: ProfileCardProps) => (
  <div>
    <header className="enter">
      <p className="eyebrow">{position}</p>
      <h1 className="display-sm mt-3">{name}</h1>
    </header>

    {/* Intro prose runs straight on from the name; it needs no "About" heading
        on a page already titled About in the nav. */}
    <section className="mt-10 sm:mt-12">
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-10">
        <div className="avatar h-28 w-28 shrink-0 sm:h-36 sm:w-36">
          <img alt={name} height="144" loading="eager" src={profileImage} width="144" />
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {/* Keyed on the full paragraph rather than a truncation, which could
              collide if two paragraphs ever opened the same way. */}
          {aboutMe.map((paragraph) => (
            <p className="lead max-w-[62ch]" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>

    {skills.length > 0 && (
      <section className="mt-16 sm:mt-20">
        <div className="section-head">
          <h2 className="section-title">What I work with</h2>
          <p className="meta">{skills.length} tools</p>
        </div>

        <ul className="mt-7 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li className="badge badge-lg" key={skill}>
              {skill}
            </li>
          ))}
        </ul>
      </section>
    )}

    <section className="mt-16 sm:mt-20">
      <div className="section-head">
        <h2 className="section-title">Get in touch</h2>
      </div>

      <div className="mt-7">
        <Socials email={email} github={github} linkedin={linkedin} xcom={xcom} />
      </div>
    </section>
  </div>
);

export default ProfileCard;
