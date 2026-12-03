
import useCart from "../../hooks/useCart";
import { formatCurrency } from "../../utils/currency";
import BookCover from "../BookCover/BookCover";
import "./BookDetails.css";

function BookDetails({ book, onBack }) {
  const { addToCart } = useCart();

  if (!book) {
    return (
      <section className="book-details">
        <h2>Book not found</h2>
        <button type="button" onClick={onBack}>
          Back to Books
        </button>
      </section>
    );
  }

  const outOfStock = book.stock === 0;

  return (
    <section className="book-details">
      <button
        type="button"
        className="book-details-back"
        onClick={onBack}
      >
        ← Back to Books
      </button>

      <div className="book-details-layout">
        <div className="book-details-image-wrap">
          <BookCover book={book} />
        </div>

        <div className="book-details-content">
          <p className="book-details-category">
            {book.category}
          </p>

          <h1>{book.title}</h1>
          <p className="book-details-author">
            By {book.author}
          </p>

          <p className="book-details-price">
            {formatCurrency(book.price)}
          </p>

          <section
            className="book-details-description"
            aria-labelledby="book-description-heading"
          >
            <h2 id="book-description-heading">About this book</h2>
            <p>{book.description}</p>
          </section>

          <p>
            {outOfStock
              ? "Currently unavailable"
              : `${book.stock} copies available`}
          </p>

          <button
            type="button"
            className="book-details-add"
            disabled={outOfStock}
            onClick={() => addToCart(book)}
          >
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default BookDetails;
