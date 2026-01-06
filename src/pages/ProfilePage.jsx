const ProfilePage = () => {
  // Static demo content for now; hook to real user data/auth later
  const user = {
    name: 'Diecast Enthusiast',
    email: 'user@example.com',
    memberSince: '2021',
    tier: 'Gold Member',
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-8 md:pt-10 lg:pt-12 pb-6 border-b border-gray-100 bg-gradient-to-b from-gray-50 via-white to-white">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-black text-white shadow-sm">
              <span className="text-lg md:text-xl font-semibold">DE</span>
              <span className="absolute inset-0 rounded-full border border-white/40" />
            </div>
            <div>
              <p className="uppercase tracking-[0.25em] text-[11px] md:text-xs text-gray-500 font-semibold mb-1">
                Profile
              </p>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-light tracking-tight mb-1">
                {user.name}
              </h1>
              <p className="text-xs md:text-sm text-gray-600">Member since {user.memberSince}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <div className="px-4 py-3 rounded-2xl bg-white shadow-sm border border-gray-100 min-w-[160px]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 mb-1">Tier</p>
              <p className="text-sm md:text-base font-medium">{user.tier}</p>
              <p className="text-[11px] text-gray-500 mt-1">Unlocks early access and offers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-8 md:py-10 lg:py-12">
        <div className="container mx-auto px-4 md:px-8 grid gap-8 lg:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)]">
          {/* Left: account details & recent activity */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 lg:p-7">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight mb-3">Account details</h2>
              <dl className="space-y-3 text-sm md:text-base text-gray-700">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-gray-500">Full name</dt>
                  <dd className="font-medium">{user.name}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-gray-500">Email</dt>
                  <dd className="font-medium">{user.email}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="text-gray-500">Member since</dt>
                  <dd className="font-medium">{user.memberSince}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 lg:p-7">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold tracking-tight">Recent activity</h2>
                <span className="text-xs text-gray-500">Sample data</span>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Placed an order for premium diecast bundle</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                  <span>Saved RC monster truck and kids gift set to wishlist</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span>Used festive offer on Hot Wheels mainline collection</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: preferences / addresses placeholder */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 lg:p-7">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight mb-3">Contact & preferences</h2>
              <p className="text-sm md:text-base text-gray-600 mb-3">
                Manage how we reach out to you about new drops, offers and order updates.
              </p>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center justify-between">
                  <span>Email updates</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-emerald-50 text-emerald-700 border border-emerald-100">
                    Enabled
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Order alerts on mobile</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-gray-50 text-gray-700 border border-gray-200">
                    Set up later
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 lg:p-7">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight mb-3">Addresses</h2>
              <p className="text-sm md:text-base text-gray-600 mb-4">
                Save your favourite delivery addresses to speed up checkout.
              </p>
              <button className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-800 hover:bg-gray-50 hover:border-gray-400 transition-colors">
                Add address
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProfilePage
