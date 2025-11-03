const Unauthorized = () => (
  <div className="flex justify-center items-center h-screen bg-gray-100">
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-3">Access Denied 🚫</h1>
      <p className="text-gray-600">You’re not authorized to view this page.</p>
      <a href="/login" className="text-blue-600 underline block mt-4">
        Go back to login
      </a>
    </div>
  </div>
);

export default Unauthorized;