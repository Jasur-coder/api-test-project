import { ChartNoAxesColumn, Heart } from "lucide-react"
import type { ProductInfoPropsI } from "./type"
import { Button } from "./ui/button"
import { useState } from "react";
import { LikeModal } from "./modals";
import { StarRating } from "react-flexible-star-rating";


const ProductInfo = ({ title, rating }: ProductInfoPropsI) => {

    const [favourite, setFavourite] = useState<boolean>(false);

    function handleFavouriteModal(): void {
        setFavourite((prev) => (prev = !prev));
    }

    const handleRatingChange = (rating: number) => {
    // Logs the new rating; resets to 0 if the same rating is clicked again
    console.log(`New rating: ${rating}`);
  };

  const new_rating: number = rating ? Math.round(rating) : 0;

    return (
        <>
            <div className="mt-10 flex flex-col">
                <h2 className="font-bold text-2xl">{title}</h2>
                <div className="mt-2.5 flex items-center gap-5">
                    <Button variant="ghost" size="icon-lg" onClick={handleFavouriteModal}>
                        <Heart size={60} />
                    </Button>
                    <ChartNoAxesColumn />
                    <StarRating
                                onRatingChange={handleRatingChange}
                                initialRating={rating ? new_rating : 0}
                                isHalfRatingEnabled={true}
                                dimension={7}
                                isReadOnly={true}
                              />
                </div>
            </div>
            <LikeModal open={favourite} onClose={handleFavouriteModal} />
        </>
    )
}

export default ProductInfo