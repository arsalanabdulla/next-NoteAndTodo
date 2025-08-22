import Image from "next/image";
import Link from "next/link";

const NotLogged = () => {
    return (
    <main className="min-h-screen ">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20  to-white px-6">
        <div className="flex items-center justify-center gap-10 mb-4">
          <Image src={'/logo.png'} alt="logo" width={60} height={0} />
          <h1 className="text-5xl font-bold text-blue-600 mb-4">DoNote</h1>
        </div>
        <p className="text-lg text-gray-600 mb-6">
          Your all-in-one app for Notes 📝 and Todos ✅
        </p>
        <Link
          href="/login"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </section>

      {/* Feature Grid */}
      <section className="py-14 px-8 max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center ">
        <div>
          <div className="text-4xl mb-3">🔒</div>
          <h3 className="text-xl font-semibold mb-2">Secure Authentication</h3>
          <p className="text-gray-600">Login safely with email & Google OAuth.</p>
        </div>
        <div>
          <div className="text-4xl mb-3">📝</div>
          <h3 className="text-xl font-semibold mb-2">Notes & Todos in One</h3>
          <p className="text-gray-600">Manage all your tasks and notes together.</p>
        </div>
        <div>
          <div className="text-4xl mb-3">☁️</div>
          <h3 className="text-xl font-semibold mb-2">Sync Across Devices</h3>
          <p className="text-gray-600">Access your data anywhere, anytime.</p>
        </div>
      </section>

      {/* Screenshot/Demo Placeholder */}
      {/* <section className="py-16 px-8 text-center bg-gray-50">
        <h2 className="text-2xl font-bold mb-6">Preview</h2>
        <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center text-gray-500">
          [ App Screenshot Here ]
        </div>
      </section> */}

      {/* Call To Action */}
      <section className="py-16 px-8 text-center">
        <h2 className="text-3xl font-bold mb-8">Ready to boost your productivity?</h2>
        <Link
          href="/register"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          Create Free Account
        </Link>
      </section>
    </main>
  );
}
 
export default NotLogged;