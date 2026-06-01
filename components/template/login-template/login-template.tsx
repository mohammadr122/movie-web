"use client"
import styles from "./login-template.module.css"
import {FormEvent, useState, MouseEvent, useEffect} from "react";
import { FaEye ,FaEyeSlash } from 'react-icons/fa6';
import Link from "next/link";
import toast from "react-hot-toast";
import { isUserAccessForLogin } from "../../../actions/server-action";
import { useRouter } from "next/navigation";

const LoginTemplate = () =>{
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [data, setData] = useState<any>({})
  const router = useRouter()


  useEffect(()=>{
    isUserAccessForLogin().then(res => console.log(res)
    )
  }, [])

  const submitHandeler: (
    event: FormEvent<HTMLFormElement>,
  ) => Promise<void> = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const userName = formData.get("user-name");
    const password = formData.get("password");

    if (!userName || !password) {
      toast.error("خطا ! تمامی فیلد هارا پر کنید");
    } else {
      const res = await fetch("/api/user/auth/log-in", {
        method: "POST",
        body: formData,
      });
      if (res.status === 404) {
        toast.error(
          "خطا ! کاربری با این نام کاربری یافت نشد از نام کاربری دیگری استفاده کنید",
        );
      } else if (res.status === 401) {
        toast.error("خطا ! کلمه ی عبور اشتباه")
      } else if (!res.ok) {
        toast.error("خطا ! عملبات لاگین کاربر با مشکلی نا خواسته روبه رو شد")
      }else{
        toast.success("موفقیت ! کاربر با موفقیت لاگین شد")
        router.push("/")
      }
    }
  };

  const showPasswordHandeler: (
    event: MouseEvent<HTMLButtonElement>,
  ) => void = (event) => {
    event.preventDefault()
    setShowPassword((prevStatus) => !prevStatus);
  };

  return (
    <div className={styles.LoginForm}>
      <form className={styles.form} onSubmit={(e) => submitHandeler(e)}>
        <input
          type="text"
          className={styles.input}
          placeholder="نام کاربری ..."
          name="user-name"
        />
        <div className={styles.passwordBox}>
          <input
            type={showPassword ? "text" : "password"}
            className={styles.passwordInput}
            placeholder="کلمه ی عبور"
            name="password"
          />
          <button onClick={e=>showPasswordHandeler(e)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <div className={styles.btns}>
          <button className={styles.btn}>ورود</button>
        </div>
        <p>
          ثبت نام از طریق فرم{" "}
          <span>
            <Link href="/register">ثبت نام</Link>{" "}
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginTemplate