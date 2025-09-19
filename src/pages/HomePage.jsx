import { CreditCard, Calendar, FileText, FolderOpen } from "lucide-react";

function HomePage() {
  return (
    <div className="p-6">
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-lg font-bold">Hello,</h1>
          <p className="text-gray-300 text-sm">Bryce Turner</p>
        </div>
        <img
          src="https://i.pravatar.cc/50"
          alt="User avatar"
          className="w-10 h-10 rounded-full"
        />
      </div>

      
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 rounded-2xl p-5 mb-6 shadow-lg">
        <p className="text-2xl font-bold">$1.924,35</p>
        <p className="text-sm tracking-widest mt-3">5489 7654 3210 7894</p>
        <p className="text-xs mt-1">04/24</p>
      </div>

      
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="flex flex-col items-center">
          <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600">
            <CreditCard />
          </div>
          <p className="text-sm mt-2">Analyze</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="p-3 rounded-xl bg-gradient-to-r from-green-400 to-green-600">
            <Calendar />
          </div>
          <p className="text-sm mt-2">Calendar</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500">
            <FileText />
          </div>
          <p className="text-sm mt-2">Document</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="p-3 rounded-xl bg-gradient-to-r from-purple-400 to-pink-500">
            <FolderOpen />
          </div>
          <p className="text-sm mt-2">Collect</p>
        </div>
      </div>

      
      <div>
        <div className="flex justify-between mb-3">
          <h2 className="text-lg font-semibold">Transaction details</h2>
          <div className="flex gap-4 text-gray-400 text-sm">
            <span className="cursor-pointer">Ingresos</span>
            <span className="cursor-pointer">Gastos</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src="https://cdn.worldvectorlogo.com/logos/dribbble-icon-1.svg"
                alt="Dribbble"
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-semibold">Dribbble</p>
                <p className="text-xs text-gray-400">13 Jan 22</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-red-400 font-semibold">- $102,24</p>
              <p className="text-xs text-gray-400">3:24 PM</p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src="https://cdn.worldvectorlogo.com/logos/amazon-icon-1.svg"
                alt="Amazon"
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-semibold">Amazon Shopping</p>
                <p className="text-xs text-gray-400">12 Jan 22</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-green-400 font-semibold">$32,24</p>
              <p className="text-xs text-gray-400">2:35 PM</p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src="https://cdn.worldvectorlogo.com/logos/youtube-icon.svg"
                alt="YouTube"
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-semibold">YouTube TV</p>
                <p className="text-xs text-gray-400">9 Jan 22</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-red-400 font-semibold">- $20</p>
              <p className="text-xs text-gray-400">6:10 PM</p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src="https://cdn.worldvectorlogo.com/logos/paypal-3.svg"
                alt="PayPal"
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-semibold">Paypal</p>
                <p className="text-xs text-gray-400">9 Jan 22</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-green-400 font-semibold">$800</p>
              <p className="text-xs text-gray-400">5:30 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;