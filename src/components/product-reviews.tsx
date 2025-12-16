import { StarRating } from 'react-flexible-star-rating'
import type { Review } from './type'

const ProductReviews = ({ reviewerName, rating, comment, date, reviewerEmail }: Review) => {
    return (
        <div className='mt-6 border-b-2 pb-2.5'>
            <h2 className='font-medium text-[1.25rem]'>{reviewerName}</h2>
            <div className='flex items-center gap-8 mb-5'>
                <p className='text-gray-600 text-[0.875rem]'>{reviewerEmail}</p>

                <StarRating
                    initialRating={rating}
                    isHalfRatingEnabled={true}
                    dimension={5}
                    isReadOnly={true}
                />
            </div>
            <p>{comment}</p>
            <p className='mt-1.5 text-[0.875rem]'>{date}</p>
        </div>
    )
}

export default ProductReviews