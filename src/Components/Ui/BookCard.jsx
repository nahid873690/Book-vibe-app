import React from 'react';
import { CiStar } from "react-icons/ci";
const BookCard = ({book}) => {
    return (
        <div className="card bg-base-100  shadow-sm">
            <figure className="p-6">
              <img src={book.image} 
              alt={book.bookName}
              className="rounded-xl h-[250px]"/>
            </figure>
            <div className="card-body">
              <h2 className="card-title">
                <div className="flex items-center gap-2 ">
                    {book.tags.map((tag,ind) =>
                 <div key={ind} className="badge text-green-500 bg-greeen-100 font-bold ">{tag}</div>)}
                </div>
                <h2 className="font-bold text-2xl">{book.bookName}</h2>
              </h2>
              <p className="font-semibold text-lg">{book.author}</p>
              
              <div className="card-actions justify-between border-t border-dashed borfer-gray-300 pt-4 ">
                <div className="font-semibold ">{book.category}</div>
                <div className="flex gap-2 items-center text-xl">{book.rating} <CiStar /></div>
              </div>
            </div>
          </div>
    );
};

export default BookCard;