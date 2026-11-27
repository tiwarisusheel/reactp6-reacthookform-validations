import { useState } from "react";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductCard from "./components/ProductCard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState( JSON.parse(localStorage.getItem("appUsers")) || []);
  const [updatedData, setUpdatedData] = useState(null);

  console.log("updatedData:", updatedData);

  //  console.log("app users:", users)

   const deleteUser = (id) => {
    let filteredUser = users.filter((user, index)=>{
      return index !== id;
    })
    setUsers(filteredUser);
    localStorage.setItem("appUsers", JSON.stringify(filteredUser));
    console.log("filtered user",filteredUser)
   }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header  setToggle={setToggle}/>
      {
        toggle ? (
        <ProductForm 
        updatedData={updatedData}
        users={users} 
        setUsers={setUsers} 
        setToggle={setToggle}
        />
        ) : (
        <div className="flex flex-wrap gap-2 px-8 py-10">
          {
            users.map((user)=><ProductCard 
            key={user.id} 
            deleteUser={deleteUser} 
            user={user}
            setUpdatedData={setUpdatedData}
            setToggle={setToggle}
            />)
          }
        </div>
       )
      }
    </div>
  );
};

export default App;