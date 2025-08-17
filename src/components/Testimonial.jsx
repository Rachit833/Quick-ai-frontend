
import { assets } from "../assets/assets";

const Testimonial = () => {
    const testimonials = [
        { id: 1, name: "Emma Rodriguez", address: "Barcelona, Spain", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200", rating: 5, review: "Exceptional service and attention to detail. Everything was handled professionally and efficiently from start to finish. Highly recommended!" },
        { id: 2, name: "Liam Johnson", address: "New York, USA", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200", rating: 3, review: "I'm truly impressed by the quality and consistency. The entire process was smooth, and the results exceeded all expectations. Thank you!" },
        { id: 3, name: "Sophia Lee", address: "Seoul, South Korea", image: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200", rating: 5, review: "Fantastic experience! From start to finish, the team was professional, responsive, and genuinely cared about delivering great results." }
    ];

    const Star = ({ filled }) => (
        <img 
            src={filled ? assets.star_icon : assets.star_dull_icon} 
            className="w-2.5 h-2.5" 
            alt={filled ? "filled star" : "empty star"}
        />
    );

    return (
        <div className="flex flex-col items-center px-3 sm:px-6 py-8">
            <div className="flex flex-col justify-center items-center text-center max-w-2xl">
                <h1 className="text-xl sm:text-2xl font-bold">Customer Testimonials</h1>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-1">
                    Hear what our users say about us. We're always looking for ways to improve.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
                {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="bg-white p-3 rounded-md shadow-xs max-w-[240px] w-full text-left">
                        <div className="lex items-center gap-1.5">
                            <img 
                                className="w-7 h-7 rounded-full object-cover" 
                                src={testimonial.image} 
                                alt={testimonial.name} 
                            />
                            <div>
                                <p className="font-medium text-xs">{testimonial.name}</p>
                                <p className="text-gray-500 text-[10px]">{testimonial.address}</p>
                            </div>
                        </div>
                        <div className="flex items-center mt-1.5">
                            {Array(5).fill(0).map((_, index) => (
                                <Star key={index} filled={index < testimonial.rating} />
                            ))}
                        </div>
                        <p className="text-gray-500 text-[11px] mt-1.5 line-clamp-3 leading-tight">"{testimonial.review}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Testimonial;