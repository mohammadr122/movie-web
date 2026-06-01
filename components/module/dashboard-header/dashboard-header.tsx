"use client"
import styles from "./dashboard-header.module.css"
import { FiMenu} from "react-icons/fi";
import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useSWR from "swr";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const fetcher = async (url:string) => {
  const res = await fetch(url)
  const data = res.json()
  return data
}


const DashboardHeader = () => {
  const { data, isLoading, error } = useSWR("/api/user/auth/get-me", fetcher);
  const [showSideBar, setShowSideBar] = useState<boolean>(false);
  const PathName = usePathname();
  const route = useRouter();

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

  const showSideBarHandeler: () => void = () => {
    setShowSideBar(true);
  };

  const closeSideBar: () => void = () => {
    setShowSideBar(false);
  };

  const isActiveLink: (path: string) => boolean = (path) => {
    return PathName === path;
  };

  return (
    <div className={styles.header}>
      {isLoading ? (
        <div className={styles.animate}></div>
      ) : (
        <>
          <button className={styles.listBtn} onClick={showSideBarHandeler}>
            <FiMenu />
          </button>
          <div className={styles.profile}>
            <img src={data?.avatar} alt="" />
          </div>
          <div
            className={
              showSideBar ? `${styles.sideBar} ${styles.show}` : styles.sideBar
            }
          >
            <div className={styles.closeContainer}>
              <button className={styles.closeBtn} onClick={closeSideBar}>
                <AiOutlineClose />
              </button>
            </div>
            <div className={styles.links}>
              {data?.role === "ADMIN" ? (
                <>
                  <Link
                    href={"/dashboard"}
                    className={
                      isActiveLink("/dashboard")
                        ? `${styles.link} ${styles.active}`
                        : styles.link
                    }
                  >
                    خانه
                  </Link>

                  <Link
                    href={"/dashboard/movies"}
                    className={
                      isActiveLink("/dashboard/movies")
                        ? `${styles.link} ${styles.active}`
                        : styles.link
                    }
                  >
                    فیلم ها
                  </Link>
                  <Link
                    href={"/dashboard/artists"}
                    className={
                      isActiveLink("/dashboard/artists")
                        ? `${styles.link} ${styles.active}`
                        : styles.link
                    }
                  >
                    بازیگران
                  </Link>
                  <Link
                    href={"/dashboard/profile"}
                    className={
                      isActiveLink("/dashboard/profile")
                        ? `${styles.link} ${styles.active}`
                        : styles.link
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
                        ? `${styles.link} ${styles.active}`
                        : styles.link
                    }
                  >
                    خانه
                  </Link>

                  <Link
                    href={"/dashboard/profile"}
                    className={
                      isActiveLink("/dashboard/profile")
                        ? `${styles.link} ${styles.active}`
                        : styles.link
                    }
                  >
                    پروفایل
                  </Link>
                </>
              )}
            </div>
            <div className={styles.logout}>
              <button className={styles.logoutBtn} onClick={logOutHandeler}>
                خروج
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default DashboardHeader