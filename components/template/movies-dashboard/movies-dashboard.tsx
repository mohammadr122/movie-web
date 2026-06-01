"use client"
import styles from "./movies-dashboard.module.css"
import MovieCard from "../../module/movie-card/movie-card";
import { useState, FormEvent , ChangeEvent, useEffect } from "react";
import { FaPray, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import useSWR from "swr";
import { checkRole } from "../../../actions/server-action";


const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data
}

const MoviesDashboardTemplate = () => {
  const [showCreateMovieModal, setShowCreateMovieModal] =
    useState<boolean>(false);
  const [isTextImage, setIsTextImage] = useState<boolean>(false);
  const [showAddChapterModal, setShowAddChapterModal] = useState<boolean>(false);
  const { data: moviesData, error: moviesError, isLoading , mutate} = useSWR(
    "/api/movies",
    fetcher,
  );

  useEffect(() => {
    checkRole()
  }, [])

  const opneModalHandeler: () => void = () => {
    setShowCreateMovieModal(true);
  };

  const closeModalHandeler: () => void = () => {
    setShowCreateMovieModal(false);
    setIsTextImage(false);
  };

  const changeHandeler: (event: ChangeEvent<HTMLInputElement>) => void = (
    event,
  ) => {
    setIsTextImage(event.target.checked);
  };

  const submitHandeler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const movieName = formData.get("movie-name");
    const movieText = formData.get("movie-text-introduction");
    const movieActors = formData.get("movie-actors");
    const movieProductionYear = formData.get("movie-production-year");
    const movieImage: File | string = formData.get("movie-image");

    if (!movieName || !movieText || !movieActors || !movieProductionYear) {
      toast.error("تمامی فیلد ها  را پر کنید");
    } else {
      if (typeof movieImage === "string") {
        if (!movieImage) {
          toast.error("ازیک عکس برای ساخت فیلم استفاده کنید");
        } else {
          const res = await fetch("/api/movies", {
            method: "POST",
            body: formData,
          });
          if (res.status === 409) {
            toast.error("خطا! این فیلم را قبلا ایجاد کرده اید");
          } else if (!res.ok) {
            toast.error("خطا! عملیات ایجاد فیلم به مشکی نا شناخته بر خورده");
          } else {
            toast.success("موفقیت!فیلم مورد نظر شما با موفقیت ایجاد شد");
            closeModalHandeler()
            await mutate()
          }
        }
      } else {
        if (!movieImage.name) {
          toast.error("ازیک عکس برای ساخت فیلم استفاده کنید");
        } else {
          const resulte = imageTypeChecker(movieImage.name);
          if (!resulte) {
            toast.error("فایل شما عکس نیست ! از یک عکس استفاده کنید");
          } else {
            const res = await fetch("/api/movies", {
              method: "POST",
              body: formData,
            });
            if (res.status === 409) {
              toast.error("خطا! این فیلم را قبلا ایجاد کرده اید");
            } else if (!res.ok) {
              toast.error("خطا! عملیات ایجاد فیلم به مشکی نا شناخته بر خورده");
            } else {
              toast.success("موفقیت!فیلم مورد نظر شما با موفقیت ایجاد شد");
              closeModalHandeler()
              await mutate()
            }
          }
        }
      }
    }
  };

  const imageTypeChecker = (imageAddres: string): boolean => {
    const formatsImage: string[] = ["jpg", "jpeg", "png", "webp"];
    const imageValidation: boolean = formatsImage.some((format) =>
      imageAddres.endsWith(format),
    );
    return imageValidation;
  };

  const openModalChapter: () => void = () => {
    setShowAddChapterModal(true)
  } 

  const closeModalChapter: () => void = () => {
    setShowAddChapterModal(false)
  }

  const submitChaptrHandeler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const chapterName = formData.get("chapter-name");
    const chapterFile = formData.get("chapter-file");

    if (!chapterName || !chapterFile) {
      toast.error("خطا ! تمامی فیلد ها پر کنید")
    } else {
      const res = await fetch("/api/chapter",{
        method: "POST",
        body: formData
      })
      if(!res.ok){
        toast.error("خطا ! ایجاد چپتر با خطا مواجه شد")
      } else{ 
        toast.success("موفقیت ! چپتر با موفقیت ایجاد شد")
        closeModalChapter()
      }
    }
  }

  if(moviesError){
    return <div className={styles.errorContainer}>
      <h1>خطا در گرفتن اطلاعات</h1>
    </div>
  }

  if(isLoading){
    return <div className={styles.loadingContainer}>
      <h1>در حال بارگذاری...</h1>
    </div>
  }

  return (
    <div className={styles.movies}>
      <div className={styles.addMovieContainer}>
        <div className={styles.title}>فیلم ها</div>
        <div className={styles.addMovieBtns}>
          <button className={styles.addMovieBtn} onClick={opneModalHandeler}>
            افزودن فیلم
          </button>
          <button className={styles.addChapterBtn} onClick={openModalChapter}>
            افزدون قسمت های سریال
          </button>
        </div>
      </div>
      <div className={styles.moviesContainer}>
        {moviesData?.map((movie) => (
          <MovieCard
            key={movie._id}
            id={movie._id}
            image={movie.introductionImage}
            moviName={movie.title}
            productionYear={movie.productionYear}
          />
        ))}
      </div>

      {showCreateMovieModal && (
        <div className={styles.modal}>
          <div className={styles.modalScreen}>
            <button className={styles.closeBtn} onClick={closeModalHandeler}>
              <FaTimes />
            </button>
            <form className={styles.form} onSubmit={(e) => submitHandeler(e)}>
              <input
                type="text"
                className={styles.input}
                placeholder="نام سریال یا فیلم..."
                name="movie-name"
              />
              {/* <input type="text" className={styles.input} placeholder="خلاصه داستان..." /> */}
              <input
                type="text"
                className={styles.input}
                placeholder="بازیگران را ',' جدا کنید..."
                name="movie-actors"
              />
              <input
                type="text"
                className={styles.input}
                placeholder="سال تولید فیلم یا سریال..."
                name="movie-production-year"
              />
              <input
                type={isTextImage ? "text" : "file"}
                className={
                  isTextImage
                    ? styles.input
                    : `${styles.input} ${styles.fileInput}`
                }
                name="movie-image"
                placeholder="عکس معرفی فیلم یا سریال..."
              />
              <textarea
                className={styles.input}
                placeholder="خلاصه داستان فیلم با سریال..."
                name="movie-text-introduction"
              ></textarea>
              <div className={styles.checkBox}>
                <label htmlFor="checkBox" className={styles.checkBoxLabel}>
                  <input
                    type="checkbox"
                    id="checkBox"
                    onChange={(e) => changeHandeler(e)}
                  />
                  <span className={styles.checkBoxSpan}></span>
                </label>
                <p>استفاده ار فایل خارجی</p>
              </div>

              <div className={styles.btns}>
                <button className={`${styles.btn} ${styles.successBtn}`}>
                  ایجاد
                </button>
                <button
                  className={`${styles.btn} ${styles.canselBtn}`}
                  onClick={closeModalHandeler}
                >
                  لغو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddChapterModal && (
        <div className={styles.modal}>
          <div className={styles.modalScreen}>
            <button className={styles.closeBtn} onClick={closeModalChapter}>
              <FaTimes />
            </button>
            <form className={styles.form} onSubmit={submitChaptrHandeler}>
              <input
                type="text"
                className={styles.input}
                placeholder="نام سریال یا فیلم..."
                name="chapter-name"
              />
              <input
                type="text"
                className={`${styles.input}`}
                placeholder="اپلود فایل ..."
                name="chapter-file"
              />
              <div className={styles.btns}>
                <button className={`${styles.btn} ${styles.successBtn}`}>
                  ایجاد
                </button>
                <button
                  className={`${styles.btn} ${styles.canselBtn}`}
                  onClick={closeModalChapter}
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

export default MoviesDashboardTemplate