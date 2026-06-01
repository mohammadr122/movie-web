"use client"
import Link from "next/link";
import styles from "./nav-bar.module.css"
import { 
  FaHome,      // خانه
  FaFilm,      // فیلم
  FaUser,      // بازیگر
  FaUserCog    // پنل کاربری (تنظیمات/پروفایل)
} from 'react-icons/fa';
import { usePathname } from "next/navigation";


const NavBar = () => {
  const pathName = usePathname();

  const isActive: (path: string) => boolean = (path) => {
    return pathName === path || pathName.startsWith(path + "/");
  };

  return (
    <div className={styles.bottomNavBar}>
      <button className={`${styles.btn} ${isActive("/") ? styles.active : ""}`}>
        <Link href={"/"}>
          <FaHome />
        </Link>
      </button>
      <button
        className={`${styles.btn} ${isActive("/movies") ? styles.active : ""}`}
      >
        <Link href={"/movies"}>
          <FaFilm />
        </Link>
      </button>
      <button
        className={`${styles.btn} ${isActive("/artists") ? styles.active : ""}`}
      >
        <Link href={"/artists"}>
          <FaUser />
        </Link>
      </button>
      <button
        className={`${styles.btn} ${isActive("/dashboard") ? styles.active : ""}`}
      >
        <Link href={"/dashboard"}>
          <FaUserCog />
        </Link>
      </button>
    </div>
  );
}

export default NavBar