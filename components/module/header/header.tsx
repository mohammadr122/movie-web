"use client"
import styles from "./header.module.css"
import { FaSearch } from 'react-icons/fa';
import { useState } from "react";
import { AiOutlineClose } from 'react-icons/ai';

const Header = () => {
  const [showSearchBox, setShowSearchBox] = useState<boolean>(false);

  const showSearchBoxHandeler: () => void = () => {
    setShowSearchBox((prevStatus) => !prevStatus);
  };

  return (
    <div className={styles.header}>
      <div className={styles.headerChild}>
        <button className={styles.searchBtn} onClick={showSearchBoxHandeler}>
          {showSearchBox ? <AiOutlineClose /> : <FaSearch />}
        </button>
        <div
          className={
            showSearchBox
              ? `${styles.searchBox} ${styles.showSearchBox}`
              : styles.searchBox
          }
        >
          <div className={styles.searchContact}>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="جست و جو"
            />
            <button className={styles.searchBtnHandeler}>جست وجو</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header