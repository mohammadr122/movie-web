"use client"
import styles from "./dashboard-profile-template.module.css"
import { useState, useEffect, ChangeEvent } from "react";
import { FaTimes } from "react-icons/fa"
import { FormEvent } from "react";
import useSWR from "swr";
import toast from "react-hot-toast";

const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data
} 

const ProfileTemplate = () => {
  const [shomUpdateModal, setShomUpdateModal] = useState<boolean>(false);
  const [shomProfileModal, setShomProfileModal] = useState<boolean>(false);
  const [isTextImage, setIsTextImage] = useState<boolean>(false);
  const { data, error, isLoading, mutate } = useSWR("/api/user/auth/get-me", fetcher)
  const [name, setName ] = useState<string>("")
  const [lastName, setLastName ] = useState<string>("")
  const [userName, setUserName ] = useState<string>("")
  const [email, setEmail ] = useState<string>("") 
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


  useEffect(() => {
    toast("برای ویرایش عکس پروفایل خود برای روی آن کلیک کنید")
  }, [])


  const openModalHandeler: () => void = () => {
    setShomUpdateModal(true);
    setName(data?.name);
    setLastName(data?.lastName);
    setUserName(data?.userName);
    setEmail(data?.email);
  };

  const closeModalHandeler: () => void = () => {
    setShomUpdateModal(false);
    setName("");
    setLastName("");
    setUserName("");
    setEmail("");
  };

  const openProfileModalHandeler: () => void = () => {
    setShomProfileModal(true)
  }   

  const colseProfileModalHandeler: () => void = () => {
    setShomProfileModal(false)
  }    

  const updateUserInfo = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("first-name");
    const lastName = formData.get("last-name");
    const userName = formData.get("user-name");
    const email = formData.get("email");

    if (!name || !lastName || !userName || !email) {
      toast.error("خطا ! تمامی فیلد هارا پر کنید");
    } else {
      if (!emailRegex.test(email.toString())) {
        toast.error("خطا از ایمیل معتبری استفاده کنید");
      } else {
        const res = await fetch(`/api/user/${data?._id}`, {
          method: "PUT",
          body: formData,
        });
        if (!res.ok) {
          toast.error("خطا ! بروز رسانی اطلاعات با شکست مواجه شد");
        } else {
          toast.success("موفقیت !اطلاعات شما با موفقیت بروزرسانی شد");
          await mutate();
          closeModalHandeler();
        }
      }
    }
  };

  const changeCheckBoxStatus: (evant: ChangeEvent<HTMLInputElement>) => void = (
    event,
  ) => {
    setIsTextImage(event.target.checked)
  };

  const changeUserAvatar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const userAvatar = formData.get("profile-image");
    if (typeof userAvatar === "string") {
      if (!userAvatar) {
        toast.error("خطا ! ابتدا عکسی برای تغییر پروفایل خود انتخاب کنید");
      } else {
        formData.append("userId", data?._id)
        const res = await fetch("/api/user-avatar", {
          method: "PUT",
          body: formData,
        });
        if(!res.ok){
          toast.error("خطا ! عملیات  با مشکلی ناخواسته روبه رو شد")
        } else{
          toast.success("پروفایل شما با موفقیت بروز شد")
          await mutate()
          colseProfileModalHandeler()
        }
      }
    } else {
      if (!userAvatar.name) {
        toast.error("خطا ! ابتدا عکسی برای تغییر پروفایل خود انتخاب کنید");
      } else {
        const result = imageTypeChecker(userAvatar.name);
        if (!result) {
          toast.error("خطا ! از یک عکس معتبر استفاده کنید");
        } else {
          formData.append("userId", data?._id)
          const res = await fetch("/api/user-avatar", {
            method: "PUT",
            body: formData,
          });
          if(!res.ok){
            toast.error("خطا ! عملیات  با مشکلی ناخواسته روبه رو شد")
          } else{
            toast.success("پروفایل شما با موفقیت بروز شد")
            await mutate()
            colseProfileModalHandeler()
          }
        }
      }
      // if()
    }
  };

  const imageTypeChecker = (imageAddres: string): boolean => {
    const formatsImage: string[] = ["jpg", "jpeg", "png", "webp"];
    const imageValidation: boolean = formatsImage.some((format) =>
      imageAddres.endsWith(format),
    );
    return imageValidation;
  };

  if(isLoading) {
    return (
      <div>
        <h1>در حال بارگذاری</h1>
      </div>
    )
  }

  if(error) {
    return (
      <div>
        <h1>خطا در گرفتن اطلاعات</h1>
      </div>
    )
  }

  return (
    <div className={styles.profilePage}>
      <div className={styles.userAvatarContainer}>
        <div className={styles.userAvatar} onClick={openProfileModalHandeler}>
          <img src={data.avatar} className={styles.image} />
        </div>
      </div>
      <div className={styles.userInfo}>
        <div className={styles.information}>
          <div className={styles.infoContainer}>
            <p className={styles.infoKey}>نام</p>
            <div className={styles.infoValue}>{data.name}</div>
          </div>
          <div className={styles.infoContainer}>
            <p className={styles.infoKey}>نام خانوادگی</p>
            <div className={styles.infoValue}> {data.lastName} </div>
          </div>
          <div className={styles.infoContainer}>
            <p className={styles.infoKey}>ایمیل</p>
            <div className={styles.infoValue}>{data.email}</div>
          </div>
        </div>
        <div className={styles.information}>
          <div className={styles.infoContainer}>
            <p className={styles.infoKey}>نام کاربری</p>
            <div className={styles.infoValue}> {data.userName} </div>
          </div>
          <div className={styles.infoContainer}>
            <p className={styles.infoKey}>نقش کاربری</p>
            <div className={styles.infoValue}>
              {data.role === "ADMIN" ? "مدیر" : "کاربر"}{" "}
            </div>
          </div>
          <div className={styles.infoContainer}>
            <p className={styles.infoKey}>ویرایش</p>
            <button
              className={`${styles.infoValue} ${styles.updateBtn}`}
              onClick={openModalHandeler}
            >
              ویرایش
            </button>
          </div>
        </div>
      </div>

      {shomUpdateModal && (
        <div className={styles.modal}>
          <div className={styles.modalScreen}>
            <button
              className={styles.closeModalBtn}
              onClick={closeModalHandeler}
            >
              <FaTimes />
            </button>
            <form
              className={styles.modalForm}
              onSubmit={(e) => updateUserInfo(e)}
            >
              <input
                type="text"
                className={styles.input}
                name="first-name"
                placeholder="نام..."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="text"
                className={styles.input}
                name="last-name"
                placeholder="نام خانوادگی..."
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <input
                type="text"
                className={styles.input}
                name="user-name"
                placeholder="نام کاربری..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <input
                type="text"
                className={styles.input}
                name="email"
                placeholder="ایمیل..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className={styles.btns}>
                <button type="submit" className={styles.editbtn}>
                  ویرایش
                </button>
                <button
                  className={styles.canselBtn}
                  onClick={closeModalHandeler}
                >
                  لغو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {shomProfileModal && (
        <div className={styles.modal}>
          <div className={styles.modalScreen}>
            <button
              className={styles.closeModalBtn}
              onClick={colseProfileModalHandeler}
            >
              <FaTimes />
            </button>
            <form className={styles.modalForm} onSubmit={e => changeUserAvatar(e)}>
              <input
                type={isTextImage ? "text" : "file"}
                className={
                  isTextImage
                    ? styles.input
                    : `${styles.input} ${styles.fileInput}`
                }
                name="profile-image"
                placeholder="عکس خود را انتخاب کنید"
              />
              <div className={styles.checkBox}>
                <label htmlFor="checkBox" className={styles.checkBoxLabel}>
                  <input
                    type="checkbox"
                    id="checkBox"
                    onChange={(e) => changeCheckBoxStatus(e)}
                  />
                  <span className={styles.checkBoxSpan}></span>
                </label>
                <p>استفاده ار فایل خارجی</p>
              </div>
              <div className={styles.btns}>
                <button className={styles.editbtn}>ویرایش</button>
                <button
                  className={styles.canselBtn}
                  onClick={colseProfileModalHandeler}
                >
                  لغو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfileTemplate