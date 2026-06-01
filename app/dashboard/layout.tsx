import styles from "./style.module.css"
import DashboardSideBar from "../../components/module/dashboard-side-bar/dashboard-side-bar";
import DashboardHeader from "../../components/module/dashboard-header/dashboard-header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className={styles.dashboardPage}>
        <div className={styles.dashboardSideBar}>
          <DashboardSideBar />
        </div>
        <div className={styles.dashboardContent}>
          <div className={styles.header}>
            <DashboardHeader />
          </div>
            {children}
        </div>
      </div>
    </>
  );
}
