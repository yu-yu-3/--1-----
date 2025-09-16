import React from 'react';
import styles from './Header.module.css';
import logo from '../img/logo.png';

export default function Header() {
  return (
    <header className={styles.header}>
      <img src={logo} alt="Logo" className={styles.logo} />
      <nav>
        <ul className={styles['nav-list']}>
          <li>О нас</li>
          <li>Услуги</li>
          <li>Аренда</li>
        </ul>
      </nav>
      <button className={styles['login-btn']}>Войти</button>
    </header>
  );
}
