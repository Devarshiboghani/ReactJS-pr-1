import { useState } from 'react'
import ProfileCard from './Components/ProfileCard';
import profileData from "./Components/profiles";
import './App.css'

function App() {
  const [profiles] = useState(profileData);

  return (
    <>
      <div className="container">
        <h1 className="title">User Id card</h1>
        
      <div className="card-grid">
        {profiles.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
      </div>
    </>
  )
}

export default App;