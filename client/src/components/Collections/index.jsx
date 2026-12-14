import React, { useState } from 'react';

import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import CollectionItem from './CollectionItem/CollectionItem';
import styles from './Collections.module.sass';

const PAGE_SIZE = 3;

function Collections (props) {
  const { collectionsData } = props;

  const [page, setPage] = useState(0); // номер поточної сторінки: 1, 2...

  const totalPages = Math.ceil(collectionsData.length / PAGE_SIZE);
  const hasPagination = collectionsData.length > PAGE_SIZE;

  const startIndex = page * PAGE_SIZE;
  const visibleItems = collectionsData.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const handlePrev = () => {
    setPage(prev => (prev > 0 ? prev - 1 : totalPages - 1)); // або зупинятись на 0
  };

  const handleNext = () => {
    setPage(prev => (prev < totalPages - 1 ? prev + 1 : 0)); // або зупинятись на totalPages - 1
  };

  return (
    <div className={styles.container}>
      <div className={styles.collectionsContainer}>
        <h3 className={styles.title}>Largest Collection of Brandable Names</h3>
        <p className={styles.text}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Harum
          asperiores praesentium esse deleniti
        </p>
        <div className={styles.newContainer}>
          {hasPagination && (
            <button
              className={`${styles.navButton} ${styles.navPrev}`}
              onClick={handlePrev}
              aria-label='Previous collections'
            >
              {'<'}
            </button>
          )}
          <div className={styles.itemsContainer}>
            {visibleItems.map(i => {
              return <CollectionItem key={i.id} itemInfo={i} />;
            })}
          </div>
          {hasPagination && (
            <button
              className={`${styles.navButton} ${styles.navNext}`}
              onClick={handleNext}
              aria-label='Next collections'
            >
              {'>'}
            </button>
          )}
        </div>

        <Link className={styles.link} to='/'>
          View all Categories
        </Link>
      </div>
    </div>
  );
}

export default Collections;
