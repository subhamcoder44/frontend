export default function Register() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h2>

        {/* Form */}
        <form className="space-y-5">
          
          {/* Full Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>react router 




            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Choose a username"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Avatar Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Avatar
            </label>
            <input
              type="file"
              className="w-full text-gray-600 border rounded-lg p-2 file:mr-4 file:py-2 file:px-4 file:border-0 file:rounded-lg file:bg-blue-500 file:text-white hover:file:bg-blue-600"
            />
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Cover Image
            </label>
            <input
              type="file"
              className="w-full text-gray-600 border rounded-lg p-2 file:mr-4 file:py-2 file:px-4 file:border-0 file:rounded-lg file:bg-green-500 file:text-white hover:file:bg-green-600"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Register
          </button>
        </form>

        {/* Login Link */}
        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Login
          </span>
        </p>
      </div>
    </div>
  );
}