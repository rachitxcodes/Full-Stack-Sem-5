import { MyComponent1, MyComponent2 } from '../components/ImageCompo'

function Home({ componentText, componentImage }) {
  const isLoggedIn = true

  const mydetails = {
    name: "Rachit Dubey",
    email: "rachitd2210@xyz.com"
  }

  return (
    <div>
      <h1>Welcome to my React App</h1>

      {isLoggedIn ? (
        <p>
          Hello, {mydetails.name}! 
          Your email is {mydetails.email}.
        </p>
      ) : (
        <p>Please log in to see your details.</p>
      )}

      <MyComponent1
        text={componentText}
        image={componentImage}
      />
      <MyComponent2 />
    </div>
  )
}

export default Home