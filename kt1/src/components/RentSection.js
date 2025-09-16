import React from 'react';
import styles from './RentSection.module.css';
import bikes2 from '../img/bikes2.jpg';

export default function RentSection() {
  return (
    <section className={styles['rent-section']}>
      <img src={bikes2} alt="Прокат велосипедов" className={styles['rent-img']} />
      <div className={styles['rent-desc']}>
        <h3>Прокат велосипедов</h3>
        <p>
          У нас вы можете взять на прокат хорошо обслуженные и настроенные велосипеды. Как раз мы находимся в прекрасном парке!
        </p>
      </div>
    </section>
  );
}
