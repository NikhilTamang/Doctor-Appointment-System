import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* Left Section  */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3  text-gray-600 leading-6">
            Our Doctor Appointment Booking System makes scheduling healthcare
            appointments simple and convenient. Patients can easily find
            doctors, check available time slots, and book appointments online.
            The system helps manage schedules efficiently, prevents overlapping
            bookings, and provides a smooth experience for both patients and
            doctors.
          </p>
        </div>

        {/* Center Section  */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Right Section  */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+977 9812345678</li>
            <li>nikhilwaiba55@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        {/* Copyright Text  */}
        <hr />
        <p className="py-5 text-center text-sm">
          Copyright © 2027 - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
