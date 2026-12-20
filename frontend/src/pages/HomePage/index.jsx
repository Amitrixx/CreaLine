import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import PinCard from "../components/PinCard";
import styles from "./Homepage.module.css";


function Homepage() {
  const [pins, setPins] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api
      .getPins()
      .then((data) => {
        if (!cancelled) setPins(data);
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredPins = pins.filter((pin) => {
    const searchText = [
      pin.title,
      pin.description,
      pin.author_username,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchText.includes(search.trim().toLowerCase());
  });

  return (
    <main className={styles.homepage}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          CreaLine
        </Link>

        <label className={styles.search}>
          <span className={styles.visuallyHidden}>Поиск пинов</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Поиск идей"
          />
        </label>

        {currentUserId ? (
          <Link
            className={styles.profileLink}
            to={`/users/${currentUserId}`}
          >
            Профиль
          </Link>
        ) : (
          <Link className={styles.profileLink} to="/login">
            Войти
          </Link>
        )}
      </header>

      <section>
        <h1 className={styles.title}>Идеи для вдохновения</h1>

        {loading && <p>Загрузка пинов...</p>}

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {!loading && !error && filteredPins.length === 0 && (
          <p>Пины не найдены.</p>
        )}

        {!loading && !error && filteredPins.length > 0 && (
          <div className={styles.pinGrid}>
            {filteredPins.map((pin) => (
              <PinCard
                key={pin.id}
                pin={pin}
                currentUserId={currentUserId}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default 
