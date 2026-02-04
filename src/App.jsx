import React from 'react'
import Navigation from './components/Navigation'
import UserCard from './components/UserCard'

const App = () => {
  const user = {
      name : "Hannibal",
      age: 100,
      isAdmin: true
  }

  let thisYear = new Date().getFullYear
  console.log(thisYear)

  return (
    <div className='min-vh-100 bg-light'>
      <Navigation user={user}/>
      <UserCard user={user} copyrights={2025} />
    </div>
  )
}

export default App