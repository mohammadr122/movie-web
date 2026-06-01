"use client"
import styles from "./dashboard-side-bar.module.css"
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import useSWR from "swr";


const fetcher = async (url:string) => {
  const res = await fetch(url)
  const data = res.json()
  return data
}

const DashboardSideBar = () => {
  const pathName = usePathname();
  const route = useRouter();
  const { data, isLoading, error } = useSWR("/api/user/auth/get-me", fetcher);

  const isActiveLink: (path: string) => boolean = (path) => {
    return pathName === path;
  };

  const logOutHandeler: () => Promise<void> = async () => {
    const res = await fetch("/api/user/auth/log-out", {
      method: "POST",
    });
    if (!res.ok) {
      toast.error("خطا ! عملیات با مشکلی ناخواسته رو به رو شد");
    } else {
      route.push("/");
    }
  };

  return (
    <div className={styles.sideBar}>
      { isLoading ? (
        <div className={styles.animate}></div>
      ) : (
        <>
          <div className={styles.sideBarLogo}>
            <h1>مووی باز</h1>
          </div>

          <div className={styles.servises}>
            {data?.role === "ADMIN" ? (
              <>
                <Link
                  href={"/dashboard"}
                  className={
                    isActiveLink("/dashboard")
                      ? `${styles.servise} ${styles.active}`
                      : styles.servise
                  }
                >
                  خانه
                </Link>

                <Link
                  href={"/dashboard/movies"}
                  className={
                    isActiveLink("/dashboard/movies")
                      ? `${styles.servise} ${styles.active}`
                      : styles.servise
                  }
                >
                  فیلم ها
                </Link>
                <Link
                  href={"/dashboard/artists"}
                  className={
                    isActiveLink("/dashboard/artists")
                      ? `${styles.servise} ${styles.active}`
                      : styles.servise
                  }
                >
                  بازیگران
                </Link>
                <Link
                  href={"/dashboard/profile"}
                  className={
                    isActiveLink("/dashboard/profile")
                      ? `${styles.servise} ${styles.active}`
                      : styles.servise
                  }
                >
                  پروفایل
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={"/dashboard"}
                  className={
                    isActiveLink("/dashboard")
                      ? `${styles.servise} ${styles.active}`
                      : styles.servise
                  }
                >
                  خانه
                </Link>

                <Link
                  href={"/dashboard/profile"}
                  className={
                    isActiveLink("/dashboard/profile")
                      ? `${styles.servise} ${styles.active}`
                      : styles.servise
                  }
                >
                  پروفایل
                </Link>
              </>
            )}
          </div>
          <div className={styles.logOut} onClick={logOutHandeler}>
            <button className={styles.logoutBtn}>خروج</button>
          </div>
        </>
      )}
    </div>
  );
}

export default DashboardSideBar