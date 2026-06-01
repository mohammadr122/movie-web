"use client"
import styles from "./register-page.module.css";
import { FormEvent, useState, MouseEvent, useEffect } from "react";
import { FaEye ,FaEyeSlash } from 'react-icons/fa6';
import Link from "next/link";
import toast from "react-hot-toast";
import { isUserAccessForLogin } from "../../../actions/server-action";
import { useRouter } from "next/navigation";

const RegisterTemplate = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const router = useRouter();

  useEffect(()=> {
    isUserAccessForLogin()
  }, [])

  const submitHandeler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const name = formData.get("name");
    const lastName = formData.get("last-name");
    const userName = formData.get("user-name");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!name || !lastName || !userName || !email || !password) {
      toast.error("خطا ! تمامی فیلد  ها را پر کنید");
    } else {
      if (!emailRegex.test(email.toString())) {
        toast.error("خطا ! از ایمیل معتبر ی استفاده کنید");
      } else {
        if (password.toString().length < 8) {
          toast.error("خطا ! کلمه ی عبور بایذ بیش از هفت کلمه باشد");
        } else {
          const res = await fetch("/api/user/auth/register", {
            method: "POST",
            body: formData,
          });
          if (res.status === 409) {
            toast.error("خطا ! از نام کاربری یا ایمیل دیگری استفاده کنید");
          } else if (!res.ok) {
            toast.error("خطا ! در عملیات  ثبت نام خطایی ناخواسته یه وجود آمده");
          } else {
            toast.success("موفقیت ! شما با موفقیت ثبت نام شدید");
            router.push("/");
          }
        }
      }
    }
  };

  const showPasswordHandeler: (event: MouseEvent<HTMLButtonElement>) => void = (
    event,
  ) => {
    event.preventDefault();
    setShowPassword((prevStatus) => !prevStatus);
  };

  return (
    <div className={styles.registerForm}>
      <form className={styles.form} onSubmit={(e) => submitHandeler(e)}>
        <input
          type="text"
          className={styles.input}
          placeholder="نام..."
          name="name"
        />
        <input
          type="text"
          className={styles.input}
          placeholder="نام خانوادگی..."
          name="last-name"
        />
        <input
          type="text"
          className={styles.input}
          placeholder="نام کاربری..."
          name="user-name"
        />
        <input
          type="text"
          className={styles.input}
          placeholder="ایمیل"
          name="email"
        />
        <div className={styles.passwordBox}>
          <input
            type={showPassword ? "text" : "password"}
            className={styles.passwordInput}
            placeholder="کلمه ی عبور"
            name="password"
          />
          <button onClick={(e) => showPasswordHandeler(e)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <div className={styles.btns}>
          <button className={styles.btn}>ثبت نام</button>
        </div>
        <p>
          ثبت نام از طریق فرم{" "}
          <span>
            <Link href="/login">ورود</Link>{" "}
          </span>
        </p>
      </form>
    </div>
  );
}

export default RegisterTemplate