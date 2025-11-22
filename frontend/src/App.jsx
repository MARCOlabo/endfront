import { useState } from 'react'
import Header from './components/Header.jsx'; 
import UserCards from './components/UserCards.jsx';

function App() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);


  const handleSubmit = (e) =>{
    e.preventDefault();

    const user = {username,email, password};
    setUsers([... users, user]);
    setUsername('');
    setEmail('');
    setPassword('');
    console.log(users);

  }



  const name = "LTO PORTAL";

  return (
    <>
      <Header name={name}  />
 <form className='' onSubmit={handleSubmit}>
  
  <input 
    type="text"
    placeholder="Username"
    className="bg-gray-500 text-white p-2 mt-14 ml-4 rounded-l-lg"
    onChange={(e) => setUsername(e.target.value)}
  />
  <h3 className='font-bold'>Username: {username}</h3>

  <input 
    type="text"
    placeholder="Email"
    className="bg-gray-500 text-white p-2 ml-4 rounded-l-lg"
    onChange={(e) => setEmail(e.target.value)}
  />
  <h3 className='font-semibold'>Email: {email}</h3>

  <input 
    type="password"
    placeholder="Password"
    className="bg-gray-500 text-white p-2 ml-4 rounded-l-lg"
    onChange={(e) => setPassword(e.target.value)}
  />
   <h3 className='font-semibold'>Password: {password}</h3>

     
      


    <button className="bg-blue-900 text-white p-2 hover:bg-red-500 transition ml-5 mt-5 rounded font-serif sha">Submit</button>
</form>

  <UserCards users={users} />

    </>

  )
}

export default App;




