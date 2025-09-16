import React from 'react';
import styles from './ServicesGrid.module.css';

export default function ServicesGrid() {
  return (
    <section className={styles['services-grid']}>
      <div className={`${styles.service} ${styles['service-blue']}`}>Годовое ТО</div>
      <div className={`${styles.service} ${styles['service-midblue']}`}>Выравнивание колес</div>
      <div className={`${styles.service} ${styles['service-green']}`}>Настройка переключателей</div>
    </section>
  );
}
