const Ratings = ({ rating }: { rating: number }) => {
  return (
    <div
      aria-label={`${rating} out of 5 stars`}
      className="flex gap-0.5"
      role="img"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          aria-hidden="true"
          className={star <= rating ? "text-secondary" : "text-foreground/20"}
          key={star}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Ratings;
