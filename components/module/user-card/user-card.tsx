import styles from "./user-card.module.css"

type UserCardProps = {
  userImage: string,
  name: string,
  email: string
}

const UserCard = ({userImage, email , name}: UserCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.avatar}>
        <div className={styles.avatarBox}>
          <img src={userImage} className={styles.image} />
        </div>
      </div>
      <div className={styles.userInfo}>
        <p className={styles.cardTitle}> {name} </p>
        <p className={styles.cardEmail}>{email}</p>
      </div>
    </div>
  );
}

export default UserCard