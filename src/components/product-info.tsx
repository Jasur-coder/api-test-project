import { ChartNoAxesColumn, Heart } from "lucide-react"
import type { ProductInfoPropsI } from "./type"
import { Button } from "./ui/button"
import { useState } from "react";
import { LikeModal } from "./modals";
import { StarRating } from "react-flexible-star-rating";


const ProductInfo = ({ title, rating, availabilityStatus, brand, shippingInformation, stock, warrantyInformation }: ProductInfoPropsI) => {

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
                <div className="flex flex-col gap-6 mt-12">
                    <div className="flex justify-between items-center border-b-2 pb-1.5">
                         <h2>Бренд</h2>
                         <p>{brand}</p>
                    </div>
                    <div className="flex justify-between items-center border-b-2 pb-1.5">
                         <h2>Гарантия</h2>
                         <p>{warrantyInformation}</p>
                    </div>
                    <div className="flex justify-between items-center border-b-2 pb-1.5">
                         <h2>Доставка</h2>
                         <p>{shippingInformation}</p>
                    </div>
                    <div className="flex justify-between items-center border-b-2 pb-1.5">
                         <h2>Статус доступности</h2>
                         <p>{availabilityStatus}</p>
                    </div>
                    <div className="flex justify-between items-center border-b-2 pb-1.5">
                         <h2>В наличие</h2>
                         <p>{stock}</p>
                    </div>
                </div>
                <button className="px-9 py-4 bg-[#1C62CD] uppercase text-white rounded-lg mt-20 cursor-pointer hover:bg-blue-500">купить</button>
            </div>
            <LikeModal open={favourite} onClose={handleFavouriteModal} />
        </>
    )
}

export default ProductInfo