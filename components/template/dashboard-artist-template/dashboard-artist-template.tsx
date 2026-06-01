"use client"
import styles from "./dashboard-artist-template.module.css"
import ArtistCard from "../../module/artist-card/artist-card";
import { FaTimes } from "react-icons/fa";
import { useState , FormEvent ,ChangeEvent, useEffect} from "react";
import toast from "react-hot-toast";
import useSWR from "swr";
import { checkRole } from "../../../actions/server-action";


const fetcher= async (url:string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data 
}

const ArtistsDashboardTemplate = () => {
  const {data, mutate , isLoading , error} = useSWR("/api/artists" ,fetcher)
  const [showModal, setShowModal] = useState<boolean>(false)
  const [isTextImage, setIsTextImage] = useState<boolean>(false)

  useEffect(() => {
    checkRole()
  }, [])

  const opnenModalHandeler:() => void = () => {
    setShowModal(true)
  } 

  const closeModalHandeler:() => void = () => {
    setShowModal(false)
    setIsTextImage(false)
  } 

  const changeHandeler: (event:ChangeEvent<HTMLInputElement>) => void = (event) => {
    setIsTextImage(event.target.checked)
  } 

  const submitHandeler = async (event:FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = formData.get("artist-name");
    const image = formData.get("artist-avatar");
    const lifeStory = formData.get("artist-life-story");

    if (!name || !lifeStory) {
      toast.error("خطا! تمامی فیلد ها را پر کنید");
    } else {
      if (typeof image === "string") {
        if (image) {
          // send request for server
          const res = await fetch("/api/artists", {
            method: "POST",
            body: formData,
          });
          if (res.status === 422) {
            toast.error("خطا ! این بازیگر قبلا وجود داشته");
          } else if (!res.status) {
            toast.error("خطا ! مشکلی نا خواسته در ایجاد بازیگر به وجود آمده");
          } else {
            toast.success("موفقیت ! بازیگر با موفقیت ایجاد شد");
            await mutate();
            closeModalHandeler();
          }
        } else {
          const res = await fetch("/api/artists", {
            method: "POST",
            body: formData,
          });
          if (res.status === 422) {
            toast.error("خطا ! این بازیگر قبلا وجود داشته");
          } else if (!res.status) {
            toast.error("خطا ! مشکلی نا خواسته در ایجاد بازیگر به وجود آمده");
          } else {
            toast.success("موفقیت ! بازیگر با موفقیت ایجاد شد");
            await mutate();
            closeModalHandeler();
          }
        }
      } else {
        console.log("file");
        if (image.name) {
          const result = formatChecker(image.name);

          if (!result) {
            toast.error("فرمت نامعتبر! از عکس استفاده کنید");
          } else {
            const res = await fetch("/api/artists", {
              method: "POST",
              body: formData,
            });
            if (res.status === 422) {
              toast.error("خطا ! این بازیگر قبلا وجود داشته");
            } else if (!res.status) {
              toast.error("خطا ! مشکلی نا خواسته در ایجاد بازیگر به وجود آمده");
            } else {
              toast.success("موفقیت ! بازیگر با موفقیت ایجاد شد");
              await mutate();
              closeModalHandeler();
            }
          }
        } else {
          const res = await fetch("/api/artists", {
            method: "POST",
            body: formData,
          });
          if (res.status === 422) {
            toast.error("خطا ! این بازیگر قبلا وجود داشته");
          } else if (!res.status) {
            toast.error("خطا ! مشکلی نا خواسته در ایجاد بازیگر به وجود آمده");
          } else {
            toast.success("موفقیت ! بازیگر با موفقیت ایجاد شد");
            await mutate();
            closeModalHandeler();
          }
        }
      }
    }
  }

  const formatChecker = (fileUrl: string): boolean =>{
    const formatsImage: string[] = ["jpg", "jpeg" , "png" , "webp"]
    const filValidation:boolean = formatsImage.some(format => fileUrl.endsWith(format))
    return filValidation
  }

  if(error){
    return(
      <div className={styles.errorContainer}>
        <h1>خطا در گرفتن اطلاعات</h1>
      </div>
    )
  }

  if(isLoading){
    return(
      <div className={styles.loadingContainer}>
        <h1>در حال بارگذاری...</h1>
      </div>
    )
  }

  return (
    <div className={styles.artists}>
      <div className={styles.addArtistsContainer}>
        <div className={styles.title}>بازیگران</div>
        <button className={styles.addArtistBtn} onClick={opnenModalHandeler}>
          افزودن بازیگر
        </button>
      </div>
      <div className={styles.ArtistContainer}>
        {Array.isArray(data) ? 
        data?.map((artist) => (
          <ArtistCard
            key={artist._id}
            avatatr={artist.artisAvatar}
            id={artist._id}
            artistName={artist.name}
          />
        )): (
          "خطا در گرفتن اطلاعات"
        )}
      </div>
      {showModal && (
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
              onSubmit={(e) => submitHandeler(e)}
            >
              <input
                type="text"
                className={styles.input}
                name="artist-name"
                placeholder="نام بازیگر..."
              />
              <input
                type={isTextImage ? "text" : "file"}
                placeholder="عکس..."
                className={
                  isTextImage ? styles.input : `${styles.file} ${styles.input}`
                }
                name="artist-avatar"
              />
              <textarea
                name="artist-life-story"
                placeholder="داستان زندگی..."
              ></textarea>
              <div className={styles.checkBox}>
                <label htmlFor="checkBox-id" className={styles.checkBoxLabel}>
                  <input
                    type="checkbox"
                    id="checkBox-id"
                    onChange={(e) => changeHandeler(e)}
                  />
                  <span className={styles.checkBoxSpan}></span>
                </label>
                <p>استفاده از فایل های خارجی</p>
              </div>
              <div className={styles.btns}>
                <button className={styles.submitBtn}>ارسال</button>
                <button
                  className={styles.closeBTn}
                  onClick={closeModalHandeler}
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

export default ArtistsDashboardTemplate