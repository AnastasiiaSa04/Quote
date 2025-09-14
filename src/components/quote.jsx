import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react'
import { fetchQuote } from '../quoteSlice';
import styles from './quote.module.css';

const Quote = () => {
  const dispatch = useDispatch();
  const { quote, author, status, error } = useSelector((state) => state.quote);

  useEffect(() => {
    dispatch(fetchQuote());
  }, [dispatch]);

  const handleNewQuote = () => {
    dispatch(fetchQuote());
  };

  return (
    <div className={styles.quoteContainer}>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p>Error: {error}</p>}
      {status === 'succeeded' && (
        <>
          <p className={styles.quote}>"{quote}"</p>
          <p className={styles.author}>— {author}</p>
        </>
      )}
      <button onClick={handleNewQuote} className={styles.button}>
        New Quote
      </button>
    </div>
  );
};

export default Quote;
