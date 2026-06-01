"use client"
import { useState, useEffect } from "react";
import styles from "./dashboard-template.module.css"
import {    
  FaFilm,   
  FaUser,  
  FaComment 
} from 'react-icons/fa';
import UserCard from "../../module/user-card/user-card";
import CommentCard from "../../module/comment-card/comment-card";
import {isUserAccess} from "../../../actions/server-action";
import useSWR from "swr";
import MovieCard from "../../module/movie-card/movie-card";

const fetcher = async (url: string) => {
  const res = await fetch(url)
  const data = await res.json()
  return data
} 

const DashboardTemplate = () => {
  type dataItem = {
    id: number;
    value: number;
    color: string;
    title: string;
    icon: any;
  };
  const {
    data: userData,
    error,
    isLoading,
  } = useSWR("/api/user/auth/get-me", fetcher);
  const { data: commentData,  error: commentError, isLoading: commentLoading} = useSWR("/api/comment",fetcher)
  const { data: usersData,  error: usersError, isLoading: usersLoading} = useSWR("/api/user",fetcher)

  const [data] = useState<dataItem[]>([
    {
      id: 1,
      value: 20,
      color: "#009ab2",
      title: "کاربران ",
      icon: <FaUser />,
    },
    {
      id: 2,
      value: 45,
      color: "#050047",
      title: "فیلم ها ",
      icon: <FaFilm />,
    },
    {
      id: 3,
      value: 66,
      color: "#206600",
      title: "بازیگران",
      icon: <FaUser />,
    },
    {
      id: 4,
      value: 22,
      color: "#300139",
      title: "نظرات",
      icon: <FaComment />,
    },
  ]);

  useEffect(() => {
    isUserAccess();
  }, []);

  console.log(usersData);
  

  type commentType = {
   _id: string,
   commentBody: string,
   commentmovie: string,
   commentAuthor: {
    _id: string,
    name: string,
    lastName: string,
    email: string,
    password: string,
    userName: string,
    role: string,
    avatar: string,
   }[]
  }

  type userType = { _id: string,
    name: string,
    lastName: string,
    email: string,
    password: string,
    userName: string,
    role: string,
    avatar: string,
  }

  if (error ||commentError) {
    return (
      <div className={styles.errorContainer}>
        <h1>خطا در گرفتن اطلاعات</h1>
      </div>
    );
  }

  if (isLoading || commentLoading) {
    return (
      <div className={styles.loadingContainer}>
        <h1>در حال بارگذاری</h1>
      </div>
    );
  }

  if (userData?.role === "ADMIN") {
    return (
      <div className={styles.dashboard}>
        <div className={styles.webStatus}>
          {data.map((item) => (
            <div className={styles.webStatusCard} key={item.id}>
              <div className={styles.iconBox}>
                <div className={styles.icon} style={{ background: item.color }}>
                  {item.icon}
                </div>
              </div>
              <div className={styles.textBox}>
                <p className={styles.textTitle}>{item.title}</p>
                <p className={styles.textNumber}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.webUserInfo}>
          <div className={styles.users}>
            <div className={styles.userTitle}>کاربران</div>
            <div className={styles.usersContainer}>
              {usersData?.map((user: userType) => (
                <UserCard
                  email={user.email}
                  name={`${user.name} ${user.lastName}`}
                  userImage={user.avatar}
                  key={user._id}
                />
              ))}
            </div>
          </div>
          <div className={styles.usersComments}>
            <div className={styles.userTitle}>نظرات</div>
            <div className={styles.commentsContainer}>
              {commentData.map((comment: commentType) => (
                <CommentCard
                  authorName={`${comment.commentAuthor[0].name} ${comment.commentAuthor[0].lastName}`}
                  commentText={comment.commentBody}
                  image={comment.commentAuthor[0].avatar}
                  key={comment._id}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className={styles.dashboard}>
        <div className={styles.usermovies}>
          {userData?.movies?.length === 0 ? (
            <h1>فیلمی وجود ندارد</h1>
          ) : 
          userData?.movies?.map(video => (
            <MovieCard
                key={video._id}
                id={video.movie[0]._id}
                image={video.movie[0].introductionImage}
                moviName={video.movie[0].title}
                productionYear={video.movie[0].productionYear}
              />
          ))}
        </div>
      </div>
    );
  }
}

export default DashboardTemplate