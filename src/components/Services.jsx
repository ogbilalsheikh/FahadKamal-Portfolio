import { IoLayersOutline } from "react-icons/io5";

function Services() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6" id="serviceSection">
      <div className="max-w-6xl mx-auto">

        <p className="text-center text-gray-400 text-xs sm:text-sm mb-3">
          Services
        </p>

        <h2 className="text-center text-white text-2xl sm:text-4xl lg:text-[40px] font-semibold leading-tight mb-10 sm:mb-16">
          My <span className="text-[#E5C83A]">Special Service</span> For your
          <br className="hidden sm:block" />
          Website Development
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">

          <div className="bg-[#E5C83A] rounded-2xl p-6 sm:p-8 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center mb-5 sm:mb-6">
              <IoLayersOutline className="text-white text-lg sm:text-xl" />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold mb-3">
                Backend Development
            </h3>

            <p className="text-sm sm:text-base leading-6 sm:leading-7">
                Building secure and scalable Web APIs using ASP.NET Core MVC, focusing on performance, maintainability, and seamless data flow.
            </p>
          </div>

          <div className="bg-[#E5C83A] rounded-2xl p-6 sm:p-8 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center mb-5 sm:mb-6">
              <IoLayersOutline className="text-white text-lg sm:text-xl" />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold mb-3">
              Web Application Development
            </h3>

            <p className="text-sm sm:text-base leading-6 sm:leading-7">
              Developing modern web applications and business solutions with responsive interfaces, API integration, and clean architecture.
            </p>
          </div>

          <div className="bg-[#E5C83A] rounded-2xl p-6 sm:p-8 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center mb-5 sm:mb-6">
              <IoLayersOutline className="text-white text-lg sm:text-xl" />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold mb-3">
              Database Management
            </h3>

            <p className="text-sm sm:text-base leading-6 sm:leading-7">
              Designing and managing SQL Server databases with optimized queries, data integrity, and efficient backend integration.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;