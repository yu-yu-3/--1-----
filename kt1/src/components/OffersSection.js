import React from 'react';
import styles from './OffersSection.module.css';
import bikes1 from '../img/bikes1.png';

export default function OffersSection() {
  return (
    <section className={styles['offers-section']}>
      <div className={styles['offer-text']}>
        <h3 className={styles['offers-header']}>Что мы предлагаем</h3>
        <p>
          В нашей мастерской можно выполнить комплексное техническое обслуживание велосипеда, ремонт и настройку всех его узлов, шиномонтажные работы. Вовремя проведенное ТО велосипеда поможет избежать многих проблем и дорогого ремонта. Все работы выполняем качественно и с душой.
        </p>
        <p>
          Приехав к нам однажды, многие наши клиенты становятся постоянными, а часть из них даже друзьями.
          <br />
          А также в нашей мастерской можно отремонтировать электросамокат и электровелосипед.
        </p>
      </div>
      <img src={bikes1} alt="Веломастерская" className={styles['offer-img']} />
    </section>
  );
}
