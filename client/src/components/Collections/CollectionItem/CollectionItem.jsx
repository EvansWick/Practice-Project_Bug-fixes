import React from 'react';
import styles from './CollectionItem.module.sass';

function CollectionItem ({ itemInfo }) {
  const iconClasses = {
    star: 'fas fa-star',
    link: 'fas fa-link',
    globe: 'fas fa-globe',
    crown: 'fas fa-crown',
    tag: 'fas fa-tag'
  };

  const iconClass = iconClasses[itemInfo.iconType] || 'fas fa-circle';

  return (
    <article
      className={styles.itemContainer}
      style={{ backgroundColor: itemInfo.bgColor || '#f7f4f3' }}
    >
      <span className={styles.icon} aria-hidden='true'>
        {itemInfo.iconType === 'number'
          ? <span className={styles.badge}>{itemInfo.badgeText}</span>
          : <i className={iconClass} />}
      </span>
      <h4 className={styles.title}>{itemInfo.title}</h4>
    </article>
  );
}

export default CollectionItem;
