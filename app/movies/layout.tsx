import NavBar from "../../components/module/nav-bar/nav-bar";
import Header from "../../components/module/header/header";
import styles from "./movies.module.css"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className={styles.moviesPage}>
        <div className={styles.header}>
          <Header />
        </div>
        <div className={styles.content}>
          {children}
        </div>
        <div className={styles.bottomNavBar}>
          <NavBar />
        </div>
      </div>
    </>
  );
}
