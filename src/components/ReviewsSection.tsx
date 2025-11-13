import { useState } from "react";
import { reviews } from "@/data/reviews";
import { Button } from "./ui/button";
import { Star } from "lucide-react";

export const ReviewsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 6);

  return (
    <section id="reviews" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Client <span className="text-gradient">Reviews</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedReviews.map((review, index) => (
            <div
              key={review.id}
              className="glass rounded-lg p-6 hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-bold">{review.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {review.role} at {review.company}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(review.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : i < review.rating
                        ? "fill-yellow-400/50 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-2 font-semibold">{review.rating}</span>
              </div>

              <p className="text-muted-foreground italic">"{review.comment}"</p>
            </div>
          ))}
        </div>

        {/* Show More/Less Button */}
        <div className="text-center">
          <Button
            onClick={() => setShowAll(!showAll)}
            size="lg"
            variant="outline"
            className="hover-lift"
          >
            {showAll ? "Show Less" : "Show More"}
          </Button>
        </div>
      </div>
    </section>
  );
};
