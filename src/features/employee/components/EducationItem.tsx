import React from 'react';
import { EducationItem as Edu } from '../type';
import styles from '../employee.module.css';

type Props = {
  item: Edu;
};

const EducationItem: React.FC<Props> = ({ item }) => {
  return (
    <section className="mb-4">
      <h3 className={styles.eduItemTitle}>{item.title}</h3>
      {item.subtitle && <p className="italic">{item.subtitle}</p>}
      {item.details && <p>{item.details}</p>}
    </section>
  );
};

export default EducationItem;