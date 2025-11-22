const UserCards = ({users}) =>{
    return(
        <>

  {users.map((user, index) => {
  return (
    <div
      key={index}
      className="bg-blue-900 text-white p-4 rounded-lg shadow-lg border-l-4 border-yellow-400"
    >
      <h5 className="font-bold text-yellow-300">Username: {user.username}</h5>
      <h5>Email: {user.email}</h5>
      <h6>Password: {user.password}</h6>
    </div>
  );
})}


        
        
        </>

    )

}

export default UserCards;
