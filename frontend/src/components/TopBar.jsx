export default function TopBar() {
  return (
    <div className="flex justify-between items-center mb-8">

      {/* Search */}

      <div className="w-1/2">

        <input
          type="text"
          placeholder="🔍 Search organizational memory..."
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-3 outline-none focus:border-blue-500"
        />

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-6">

        <div className="relative cursor-pointer">

          <span className="text-2xl">
            🔔
          </span>

          <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-2">
            3
          </span>

        </div>

        <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-xl">

          <span className="w-3 h-3 rounded-full bg-green-500"></span>

          <span>
            AI Online
          </span>

        </div>

        <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center font-bold">
          PP
        </div>

      </div>

    </div>
  );
}