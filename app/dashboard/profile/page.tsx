import ProfileTemplate from "../../../components/template/dashboard-profile/dashboard-profile-template"

const Profile = () => {
  fetch("https://newsapi.org", {cache: "no-store"})

  return <ProfileTemplate />;
};

export default Profile