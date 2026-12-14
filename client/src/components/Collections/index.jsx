import React from 'react';

import styles from './Collections.module.sass';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';

function Collections (props) {
    console.log(props);
  return (
    <div className={styles.container}>
      <div className={styles.collectionsContainer}>
        <h3 className={styles.title}>Largest Collection of Brandable Names</h3>
        <p className={styles.text}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum
          asperiores praesentium esse deleniti
        </p>
        <div className={styles.itemsContainer}>items</div>
        <Link className={styles.link} to='/'>View all Categories</Link>
      </div>
    </div>
  );
}

export default Collections;
