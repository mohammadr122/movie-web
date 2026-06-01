import DashboardTemplate from "../../components/template/dashboard-home-template/dashboard-template"

const Dashboard = () => {
  fetch("https://newsapi.org", {cache: "no-store"})
  return <DashboardTemplate />;
}

export default Dashboard