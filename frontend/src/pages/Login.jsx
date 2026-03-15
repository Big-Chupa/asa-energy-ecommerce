import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { loginUser } from "../api/auth"

function Login() {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await loginUser(form)

      localStorage.setItem("token", res.data.token)
      localStorage.setItem("name", res.data.name)

      alert("Login successful")

      navigate("/")

    } catch (error) {

      alert("Invalid credentials")

    }

  }

  return (

    <div className="flex justify-center items-center h-screen">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 shadow-lg rounded w-96"
      >

        <h2 className="text-2xl font-bold mb-4">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <button
          className="bg-black text-white w-full py-2"
        >
          Login
        </button>

      </form>

    </div>

  )

}

export default Login