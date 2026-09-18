import { team, type Member } from "@/content/team";

/** Two-letter monogram: word initials ("Mahesh Reddy" → MR), capital initials ("SriRam" → SR), else first two letters. */
function initials(name: string) {
  const words = name.trim().split(/\s+/);
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  const caps = name.match(/[A-Z]/g);
  if (caps && caps.length > 1) return caps.slice(0, 2).join("");
  return name.slice(0, 2).toUpperCase();
}

function Avatar({ name }: { name: string }) {
  return (
    <span className="tm-avatar" aria-hidden="true">
      {initials(name)}
    </span>
  );
}

function Profile({ member: m, featured }: { member: Member; featured: boolean }) {
  return (
    <article className={featured ? "tm-card tm-card--lead ab-reveal" : "tm-card ab-reveal"}>
      <div className="tm-top">
        <Avatar name={m.name} />
        <div className="tm-id">
          <h4 className="tm-name">{m.name}</h4>
          <p className="tm-role">{m.role}</p>
          <p className="tm-exp">{m.experience}</p>
        </div>
      </div>
      <p className="tm-bio">{m.bio}</p>
      <ul className="tm-focus" aria-label={`${m.name}’s focus areas`}>
        {m.focus.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      {m.email && (
        <a className="tm-mail" href={`mailto:${m.email}`}>
          {m.email}
        </a>
      )}
    </article>
  );
}

/** About page: the whole team, grouped, each group in its practice colour. */
export function TeamSection() {
  return (
    <section className="ab-sec tm" id="team" aria-labelledby="tm-title">
      <p className="ab-kicker ab-reveal">Our people</p>
      <h2 className="tm-title ab-reveal" id="tm-title">
        {team.title}
      </h2>

      {team.groups.map((g) => {
        const featured = "featured" in g && g.featured === true;
        return (
          <div key={g.id} className={`tm-group tone-${g.tone}`}>
            <h3 className="tm-group-title">
              <span>{g.title}</span>
              <i aria-hidden="true" />
            </h3>
            <div className={featured ? "tm-grid tm-grid--lead" : "tm-grid"}>
              {g.members.map((m) => (
                <Profile key={m.name} member={m} featured={featured} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
