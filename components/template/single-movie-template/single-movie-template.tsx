"use client"
import styles from "./single-movie-template.module.css"
import { useState, useEffect, MouseEvent, FormEvent,} from "react"
import { FaTimes } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import useSWR from "swr";
import ArtistSlider from "../../module/artist-slider/artist-slider"
import toast from "react-hot-toast";
import CommentCard from "../../module/comment-card/comment-card";


type SingleMovieTemplateProps = {
  id: string
}

const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data
} 

const SingleMovieTemplate = ({id}: SingleMovieTemplateProps) => {
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);
  const [showCommentModal, setShowCommentModal] = useState<boolean>(false);
  const [imageLoading, setImageLoading] = useState<boolean>(true);
  const [videoUrl, setVideoUrl] = useState<string>("");
  const { data, error, isLoading, mutate } = useSWR(
    `/api/movies/${id}`,
    fetcher,
  );

  console.log(data);

  const [isLogin, setIsLogin] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>("");

  useEffect(() => {
    imageLoader();
    getUserDataHandeler();
  }, []);

  useEffect(() => {
    console.log(true);
    addMovieInHistory();
  }, [isLogin]);

  const getUserDataHandeler = async () => {
    const res = await fetch("/api/user/auth/get-me");
    if (res.ok) {
      const data = await res.json();
      setIsLogin(true);
      setUserId(data?._id);
    }
  };

  const showVideoModalHandeler = (
    e: MouseEvent<HTMLButtonElement>,
    url: any,
  ) => {
    setShowVideoModal(true);
    setVideoUrl(url);
  };

  const closeVideoModalHandeler: () => void = () => {
    setShowVideoModal(false);
    setVideoUrl("");
  };

  const imageLoader = async () => {
    try {
      const img = new Image();
      img.src = data.introductionImage;
      await img.decode();
      setImageLoading(false);
    } catch (error) {
      setImageLoading(false);
    }
  };

  const addMovieInHistory = async () => {
    const movieId = data?._id;
    const res = await fetch("/api/add-user-movie", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        movieId: movieId,
      }),
    });
  };

  const openCommentModal: () => void = () => {
    setShowCommentModal(true);
  };

  const closeCommentModal: () => void = () => {
    setShowCommentModal(false);
  };

  const createComment: (
    event: FormEvent<HTMLFormElement>,
  ) => Promise<void> = async (event) => {
    event.preventDefault();

    if (!isLogin) {
      toast.error("ابتدا وارد حساب کاربری خود شوید");
    } else {
      if (!userId) {
        toast.error("خطایی ناخواسته به وحود آمده");
      } else {
        const formData = new FormData(event.currentTarget);
        const commentBody = formData.get("comment-body");
        if (!commentBody.toString().trim()) {
          toast.error("متنی را برای ایجاد نظر خود بنویسید");
        } else {
          formData.append("userId", userId);
          formData.append("movieId", id);
          const res = await fetch("/api/comment", {
            method: "POST",
            body: formData,
          });
          if (!res.ok) {
            toast.error("خطایی ناخواسته درثبت نظر شما به وجود آمد");
          } else {
            await mutate();
            toast.success("نظر شما با موفقیت ثبت گردید");
            closeCommentModal();
          }
        }
      }
    }
  };

  type commentObject = {
    _id: string;
    commentAuthor: {
      name: string;
      lastName: string;
      email: string;
      userName: string;
      role: string;
      password: string;
      avatar: string;
    }[];
    commentBody: string;
    commentmovie: string;
  };

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h1>خطا در گرفتن اطلاعات</h1>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <h1>در حال بارگذاری...</h1>
      </div>
    );
  }

  console.log(data.comments);

  return (
    <div className={styles.moviePage}>
      <div className={styles.itroduction}>
        <div className={styles.introductionImage}>
          <div className={styles.imageContainer}>
            {imageLoading ? (
              <div className={styles.animate}></div>
            ) : (
              <img
                src={data.introductionImage}
                alt="introduction movie image"
                className={styles.image}
              />
            )}
          </div>
        </div>
        <div className={styles.introductionText}>
          <div className={styles.textContainer}>
            <div className={styles.textFloat}>
              <h1>{data.title}</h1>
              <p>{data.introductionText}</p>
            </div>
            <div className={styles.addCommentContainer}>
              <button
                className={styles.addCommentBtn}
                onClick={openCommentModal}
              >
                افزدون نظر
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.artistSlider}>
        <ArtistSlider data={data?.artists} />
      </div>
      <div className={styles.fasl}>
        <div className={styles.titleContainer}>
          <h2>قسمت ها</h2>
        </div>
        <div className={styles.movieChapter}>
          {data?.chapters?.length === 0 ? (
            <h3> فایلی برای این سریال آپلود نشده</h3>
          ) : (
            <Swiper
              // modules={[Autoplay]}
              className={styles.slider}
              spaceBetween={10}
              slidesPerView={7}
              breakpoints={{
                300: {
                  slidesPerView: 2,
                },
                500: {
                  slidesPerView: 3,
                },
                695: {
                  slidesPerView: 4,
                },
                992: {
                  slidesPerView: 5,
                },
                1200: {
                  slidesPerView: 6,
                },
              }}
            >
              {data?.chapters?.map((item: any) => (
                <SwiperSlide className={styles.sliderItem} key={item._id}>
                  <div className={styles.movieCard}>
                    <div className={styles.movieImage}>
                      <img src={data.introductionImage} />
                    </div>
                    <div className={styles.movieBtn}>
                      <button
                        onClick={(e) => showVideoModalHandeler(e, item.file)}
                      >
                        مشاهده فیلم
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
        {data?.comments?.length === 0 ? (
          ""
        ) : (
          <div className={styles.commentContainer}>
            <h2>نظرات</h2>
            <div className={styles.commentBox}>
              {data?.comments?.map((comment: commentObject) => (
                <CommentCard
                  authorName={`${comment.commentAuthor[0].name} ${comment.commentAuthor[0].lastName}`}
                  image={comment.commentAuthor[0].avatar}
                  commentText={comment.commentBody}
                  key={comment._id}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {showCommentModal && (
        <>
          <div className={styles.modal}>
            <div className={styles.modalScreen}>
              <button className={styles.closeBtn} onClick={closeCommentModal}>
                <FaTimes />
              </button>
              <form className={styles.form} onSubmit={(e) => createComment(e)}>
                <textarea name="comment-body"></textarea>
                <div className={styles.btns}>
                  <button className={styles.sendBtn}>ارسال</button>
                  <button
                    className={styles.canselBtn}
                    onClick={closeCommentModal}
                  >
                    لغو
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      {showVideoModal && (
        <div className={styles.videoModal}>
          <div className={styles.modalContainer}>
            <button
              className={styles.closeBtn}
              onClick={closeVideoModalHandeler}
            >
              <FaTimes />
            </button>
            <div className={styles.videPlayer}>
              <video
                controls
                className={styles.video}
                src={videoUrl}
                autoPlay
                onError={(error) => {
                  console.log(error);
                  toast.error("error");
                }}
              ></video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SingleMovieTemplate