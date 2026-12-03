import { useState } from "react";
import "./BookCover.css";

function BookCover({ book, className = "" }) {
  const [failedImage, setFailedImage] = useState(null);
  const image = book.image || book.imageUrl || book.coverImage;

  if (image && failedImage !== image) {
    return (
      <img
        className={`book-cover-image ${className}`.trim()}
        src={image}
        alt={`Cover of ${book.title}`}
        loading="lazy"
        onError={() => setFailedImage(image)}
      />
    );
  }

  return (
    <div
      className={`book-cover ${className}`.trim()}
      role="img"
      aria-label={`Book cover: ${book.title} by ${book.author}`}
    >
      <span className="book-cover-edition">MY BOOK STORE</span>
      <strong className="book-cover-title">{book.title}</strong>
      <span className="book-cover-author">{book.author}</span>
    </div>
  );
}

export default BookCover;
