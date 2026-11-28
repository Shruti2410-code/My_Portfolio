import profile from '../../data/profile';

export default function ProfileGlow() {
  return (
    <div className="home-profile">
      <div className="home-profile__photo-wrap">
        <img
          className="home-profile__photo"
          src="/profile.jpg"
          alt={`${profile.name} profile photo`}
          width="130"
          height="130"
        />
      </div>
      <div className="home-profile__text">
        <h1 className="home-profile__name">{profile.name}</h1>
        <p className="home-profile__role">{profile.role}</p>
      </div>
    </div>
  );
}