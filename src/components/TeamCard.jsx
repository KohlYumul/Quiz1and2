export default function TeamCard({ member }) {
  return (
    <article className="card team-card">
      <img src={member.image} alt={member.name} className="team-avatar" />
      <div className="card-body">
        <h3>{member.name}</h3>
        <p className="team-role">{member.role}</p>
        <p className="team-bio">{member.bio}</p>
      </div>
    </article>
  );
}