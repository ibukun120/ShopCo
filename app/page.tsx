
// import Button from "@/components/Button";
import HappyCustomers from "@/components/HappyCustomers";
// import Pics from "@/components/Pics";
// import Review from "@/components/Review";
// import ReviewTwo from "@/components/ReviewTwo";
import Image from "next/image";

export default function Home() {
  
  return(
    <div>
      {/* main div */}
      <div className="md:bg-[url('/images/Rectangle2.png')]  bg-contain  md:bg-right  bg-no-repeat w-full bg-[#F2F0F1] text-black p-6 md:py-16 md:px-16">
      <div className="md:w-1/2">
          <h1 className="uppercase text-4xl mb-3 md:text-6xl font-extrabold ">
          find clothes that matches you style
          </h1>
          <p className=" text-gray-400 my-8 md:w-2/3">
            Browse through our diverse range of meticulously crafted garments, deigned to bring out you individuality and cater for your sense of style.
          </p>

          <button className="bg-black w-full md:w-60 text-white text-xl py-4 rounded-full mb-8">Shop Now</button>



      <div className="flex flex-col md:flex-row md:justify-center md:items-center md:gap-8">
          <div className="flex gap-8 items-center justify-center my-4">
              <div>
                <h1 className="font-bold text-2xl">200+</h1>
                <p className="text-gray-400 text-sm">International Brands</p>
              </div>

              <div >
                <h1 className="font-bold text-2xl">2,000+</h1>
                <p className="text-gray-400 text-sm">High-Quality Products</p>
              </div>
          </div>

          <div className="flex justify-center">
            <div>
            <h1 className="font-bold text-2xl">30,000+</h1>
            <p className="text-gray-400 text-sm">Happy Customers</p>
            </div>
          </div>

      </div>

      
      {/*IMAGE */}

      <div className="md:hidden">
        <Image src='/images/Rectangle2.png' width={3000} height={2000} className="bg-right" alt=""/>
      </div>

            </div>
           

           

          </div>

        {/* images */}

       <div className="md:flex py-8 bg-black p-6 md:py-8 md:px-16">
            <div className="flex gap-6 flex-1 justify-evenly">
              <Image src='/images/versace.png' width={100} height={300} alt="versace" className=""/>
              <Image src='/images/zara.png' width={100} height={100} alt="zara" className=""/>
              <Image src='/images/gucci.png' width={100} height={300} alt="gucci" className=""/>
              <span className="hidden md:flex md:gap-16">
              <Image src='/images/prada.png' width={100} height={300} alt="prada"/>
              <Image src='/images/calvin.png' width={100} height={300} alt="calvin"/>
              </span>
            </div>

            <div className="md:hidden flex gap-8 mt-6 justify-between flex-1">
            <Image src='/images/prada.png' width={100} height={300} alt="prada"/>
            <Image src='/images/calvin.png' width={100} height={300} alt="calvin"/>
            </div>
              
        </div>

        {/* <div className="bg-white mt-8">
          <h1 className="uppercase text-3xl font-semibold ">new  arrivals</h1>
          

          <div className='bg-white text-gray-800'>
      
            <div className='md:w-1/4 '>
              <Image src='/images/Frame.png' alt='image' width={200} height={200} />
              <h1>chgcjcj</h1>
              <p>$55</p> 
            </div>
      
          </div>
        </div> */}




        <div className="bg-white py-12 px:6 md:px-20 text-gray-900">
          <h1 className="text-4xl uppercase font-extrabold text-center">new  arrivals</h1>

          <div className="flex flex-row overflow-auto space-x-6">
              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">T-shirt with Tape Details</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$120</p>
              </div>

              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame33.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Skinny Fit Jeans</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$240</p>
              </div>

              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame34.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Checkered Shirt</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$180</p>
              </div>

              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame38.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Sleeve Striped T-shirt</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$130</p>
              </div>

          </div>

          <div className="flex justify-center mt-4">
            <button className="py-3 px-40 md:px-20 rounded-full border">View All</button>
          </div>
        </div>


        <div className="bg-white py-10 px:6 md:px-20 text-gray-900">
          <h1 className="text-4xl uppercase font-extrabold text-center">top selling</h1>

          <div className="flex flex-row overflow-auto space-x-6">
              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame3.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Vertical Striped Shirt</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$212</p>
              </div>

              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame4.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Courage Graphic T-Shirt</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$145</p>
              </div>

              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame2.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Loose Fit Bermuda Short</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$80</p>
              </div>

              <div className="mt-8 space-y-4 px-6 md:px-0  md:w-1/4">
                <Image src='/images/Frame1.png' alt='image' width={200} height={250} className="w-full" />
                <h1 className="font-bold">Faded Skinny Jean</h1>
                <h1>⭐⭐⭐⭐⭐</h1>
                <p className="text-xl font-bold">$210</p>
              </div>

          </div>

          <div className="flex justify-center mt-4">
            <button className="py-3 px-40 md:px-20 rounded-full border">View All</button>
          </div>
        </div>


        <div className="bg-white">
          <div className="container p-8 bg-gray-200 mx-auto rounded-md space-y-6">
            <h1 className="uppercase text-4xl my-12 font-extrabold text-center text-black">browse by dress style</h1>

            <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
              {/* 8765 */}
              <Image src='/images/Frame8.png' alt='image' width={200} height={200} className="w-full  md:w-1/3 h-60" />
              <Image src='/images/Frame7.png' alt='image' width={200} height={200} className="w-full  md:w-2/3 h-60" />
            </div>

            <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
            <Image src='/images/Frame6.png' alt='image' width={200} height={200} className="w-full  md:w-2/3 h-60" />
            <Image src='/images/Frame5.png' alt='image' width={200} height={200} className="w-full  md:w-1/3 h-60" />
            </div>

          </div>

        </div>
    <HappyCustomers/>


    </div>
  )}
