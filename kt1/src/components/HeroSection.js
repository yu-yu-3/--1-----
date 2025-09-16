import React from 'react';
import styles from './HeroSection.module.css';
import dino from '../img/dino.png';

export default function HeroSection() {
  return (
    <section className={styles['hero-section']}>
      <div>
        <h2 className={styles['shop-title']}>Веломастерская "Велозар"</h2>
        <p className={styles['hero-text']}>
          Мы, мастера веломастерской «Велозар», как раз те самые счастливые люди, которые смогли превратить свое увлечение и хобби в профессию.
          <br />
          Мы сами любим кататься и хотим чтобы Ваш двухколесный друг приносил Вам только радость и удовольствие от езды.
        </p>
      </div>
      <img src={dino} alt="Динозавр на велосипеде" className={styles['dino-img']} />
    </section>
  );
}
