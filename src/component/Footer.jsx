import React from "react";

const Footer = () => {
  return (
    <>
      <section className="w-full  mt-[100px] bg-black ">
        <div className="flex justify-center items-center pt-[90px] pb-[70px] gap-[35px]">

          <div className="footer_box">
            <div>
              <h3 className="font-primary ">HumanHood</h3>
              <strong className="strong text-[15px]">Organization</strong>
            </div>
            <p className="font-third">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Et sint
              provident sunt assumenda blanditiis quia error commodi minima.
            </p>
            <button
              className="button text-black bg-[#fbd45a] w-[120px] h-[120px]
            "
            >
              Donate Now
            </button>
          </div>

          <div className="footer_box_middle">
            <h3 className="footer_title">Links</h3>
            <li className="links list-none">About Us</li>
            <li className="links list-none">Contact Us</li>
            <li className="links list-none">Our Causes</li>
            <li className="links list-none">Our Works</li>
            <li className="links list-none">Recent Events</li>
            <li className="links list-none">Donations</li>
          </div>

        <div className="footer_box_middle">
            <h3 className="footer_title">Non-Profit</h3>
            <li className=" links list-none"> Blood Donation</li>
            <li className=" links list-none">Help Homeless Children</li>
            <li className=" links list-none">Clean Pure Water</li>
            <li className=" links list-none">Give Them Education</li>
            <li className=" links list-none">Reduce Hunger</li>
            <li className=" links list-none">Make Someone Happy </li>
          </div>

          <div className="footer_box">
            <h3 className="footer_title">Contact</h3>
            <li className="links list-none">New Nagmatia Road, Gaya-Bihar 823001</li>

            <li className="links list-none">contact@humanhood.org</li>
            <li className="links list-none">+91 (7277828188)</li>
            <li className="links list-none"></li>

          </div>



          </div>
      </section>
      <div className="text-center py-5 bg-[#212d2b] text-[#98a8a5]">
        © All Copyright 2022 by HumanHood
      </div>
    </>
  );
};

export default Footer;
