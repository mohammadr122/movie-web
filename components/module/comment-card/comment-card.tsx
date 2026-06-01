import styles from "./comment-card.module.css"

type CommentCard = {
  image: string,
  authorName: string,
  commentText: string 
}

const CommentCard = ({ image, authorName, commentText }: CommentCard) => {
  return (
    <div className={styles.CommentCard}>
      <div className={styles.authorInfo}>
        <div className={styles.image}>
          <img src={image} />
        </div>
        <p>{authorName}</p>
      </div>
      <div className={styles.commentBody}>
        {commentText}
      </div>
    </div>
  );
};   

export default CommentCard