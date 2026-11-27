import React from "react";

const ProductCard = ({user, deleteUser, ind, setUpdatedData, setToggle}) => {
  return (
    <div className="w-44 max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      {/* Image */}
      <div className="flex h-28 items-center justify-center p-2">
        <img
          src={user.image}
          alt="Product"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-5">

        <p className="mb-2 text-sm capitalize text-gray-500">
          {user.name}
        </p>

        <h2 className="line-clamp-2 text-sm font-semibold">
          {user.email}
        </h2>

        <div className="mt-5 flex items-center justify-between">

          <h3 className="text-sm font-bold">
           {user.mobile}
          </h3>
        </div>
        <div className="flex gap-1">
        <button
          onClick={
            ()=> {setUpdatedData(user)
            setToggle((prev)=> !prev)}
          }
          type="button"
          className="mt-5 w-full rounded-lg bg-green-600 py-3 font-medium text-white hover:bg-gray-800"
        >
          Update
        </button>
        <button
          onClick={()=> deleteUser(user.id)}
          type="button"
          className="mt-5 w-full rounded-lg bg-red-600 py-3 font-medium text-white hover:bg-gray-800"
        >
          Delete
        </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;