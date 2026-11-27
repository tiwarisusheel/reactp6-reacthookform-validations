import {useForm} from "react-hook-form";
import {nanoid} from "nanoid";

const ProductForm = ({setUsers, setToggle, users, updatedData}) => {

    let { register, handleSubmit, reset, formState: { errors } } = useForm({
      mode: "onChange",
      defaultValues: updatedData,
    }); 

    // console.log("errors", errors)

const formSubmit = (data) => {
  if (updatedData) {
    const updatedUsers = users.map((user)=>{
       return user.id === updatedData.id ? {...data, id:updatedData.id} : user;
    })
    // setUsers((prev)=>{
    //   return prev.map((user)=>{
    //     return user.id === updatedData.id ? {...data} : user;
    //   })
    // })
    setUsers(updatedUsers);
    localStorage.setItem("appUsers", JSON.stringify(updatedUsers));
  } else {
    let usersData = [...users, {...data, id: nanoid()}];
    console.log("id data", usersData)
   setUsers(usersData)
   localStorage.setItem("appUsers", JSON.stringify(usersData));
  }
   reset()
   setToggle((prev)=> !prev)
}


  return (
    <div className="mx-auto mt-8 w-full max-w-lg rounded-2xl bg-white p-8 shadow-md">
      
      <h2 className="mb-6 text-2xl font-bold">
        Create Product
      </h2>

      <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">

        {/* Product Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Name
          </label>

          <input
            {...register("name", {
              required: "Name is required",
              validate: (value)=> value.trim() !== "" || "Spaces are not allowed as a valid input"
            })}
            type="text"
            placeholder="Enter name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />
          {errors.name  && <span className="text-red-600">{errors.name.message}</span>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Email
          </label>

          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Please Enter Valid Email",
              },
            })}
            type="email"
            placeholder="Enter email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />
          {errors.email && <span className="text-red-600">{errors.email.message}</span>}
        </div>

         <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Mobile Number
          </label>

          <input
            {...register("mobile", {
              required: "Mobile is required",
              minLength: {
                value: 10,
                message: "Minimum 10 digits are required",
              },
              maxLength: {
                value: 10,
                message: "Maximum 10 digits are required",
              }
            })}
            type="number"
            placeholder="Enter mobile number"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />
          {errors.mobile && <span className="text-red-600">{errors.mobile.message}</span>}
        </div>

        {/* Category */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Category
          </label>

          <select
            {...register("category", {
              required: "Category is required",
            })}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-black"
          >
            <option value="">Select category</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
          </select>
          {errors.category && <span className="text-red-600">{errors.category.message}</span>}
        </div>

        {/* Image URL */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Image URL
          </label>

          <input
            {...register("image", {
              required: "Image is required",
            })}
            type="url"
            placeholder="Enter image URL"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
          />
          {errors.image && <span className="text-red-600">{errors.image.message}</span>}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-black py-3 font-medium text-white hover:bg-gray-800 cursor-pointer"
        >
          {updatedData ? "Update User" : "Create User"}
        </button>

      </form>
    </div>
  );
};

export default ProductForm;