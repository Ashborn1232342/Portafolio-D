import './ProfileHeader.css'

function ProfileHeader({ name, title, avatarUrl, onViewProjects }) {
  return (
    <section className="profile-card">
      <img className="profile-card__avatar" src={avatarUrl} alt={`Foto de perfil de ${name}`} />
      <div className="profile-card__info">
        <h1 className="profile-card__name">{name}</h1>
        <p className="profile-card__title">{title}</p>
        <button className="profile-card__cta" onClick={onViewProjects}>
          Ver Proyectos
        </button>
      </div>
    </section>
  )
}

export default ProfileHeader
