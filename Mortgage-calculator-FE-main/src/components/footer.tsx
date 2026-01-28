import Logo from '../assets/TEC logo II.svg'
import EdgeIfc from "../assets/EDGE-IFC-300x122.png.svg"

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#1f2933] text-white" style={{ backgroundImage: 'url(/sectionrl.png)' }}>
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-xl mb-3">About The Cooperative</h4>
            <p className="text-lg text-gray-300">1412 Ahmadu Bello Way, Victoria Island, Lagos</p>
            <p className="text-lg text-gray-300 mt-2">+234 915 987 0466</p>
            <p className="text-lg text-gray-300 mt-2">salesandmarketing@tehcoop.com</p>

            <div className="mt-4">
              <div className="text-xl font-bold text-gray-300 mb-2">Edge Certified</div>
                <div className="flex items-center gap-3">
                <img src={EdgeIfc} alt="edge" className="w-20 opacity-90" style={{ width: '237.34px', height: '96.52px', marginTop: '7.91px' }} />
                {/* <img src={EdgeIfc} alt="ifc" className="w-20 opacity-90" /> */}
                </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-3">Useful Links</h4>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>The Cooperative</li>
              <li>Apartments</li>
              <li>Mortgage Calculator</li>
              <li>Contact</li>
              <li>Our journal</li>
              <li>Need an apartment? Sign Up</li>
              <li>Already a member? Sign In</li>
              <li>Acceptable Use Policy</li>
              <li>Terms and Conditions</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>
          </div>

          

          <div>
            <h4 className="font-semibold mb-3">Subscribe to Newsletter</h4>
            <p className="text-sm text-gray-300">Sign up for our latest news & articles. We won't give you spam mails.</p>
            <form className="mt-4 flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                aria-label="email"
                type="email"
                placeholder="Your email"
                className="px-3 py-2 rounded border border-gray-300 text-black w-full"
              />
              <button className="px-4 py-2 bg-[#BAA360] text-black rounded">Submit</button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-[#073233]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
            <img src={Logo} alt="logo" className="w-28 opacity-60" style={{ width: '237.34px', height: '53.01px' }} />
            </div>
          <div className="text-xs text-gray-300">© {new Date().getFullYear()} All rights reserved</div>
        </div>
      </div>
    </footer>
  )
}
