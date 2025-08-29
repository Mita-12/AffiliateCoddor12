// import React from "react";
// import {
//   Popover,
//   PopoverTrigger,
//   PopoverContent,
// } from "@/components/ui/popover";
// import { Button } from "@/components/ui/button";

// const dummyData = (prefix) =>
//   Array.from({ length: 10 }, (_, i) => `${prefix} Item ${i + 1}`);

// export default function NestedPopover() {
//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-50">
//       {/* Main Popover */}
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button className="bg-blue-600 text-white hover:bg-blue-700">
//             Open Main Popover
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent side="right" sideOffset={10} className="w-64">
//           <div className="mb-2 font-semibold text-gray-700">Main Popover</div>
//           <ul className="space-y-1 mb-4">
//             {dummyData("Main").map((item, idx) => (
//               <li key={idx} className="text-sm text-gray-600">
//                 {item}
//               </li>
//             ))}
//           </ul>

//           {/* Sub Popover */}
//           <Popover>
//             <PopoverTrigger asChild>
//               <Button variant="outline" className="w-full">
//                 Open Sub Popover
//               </Button>
//             </PopoverTrigger>
//             <PopoverContent side="right" sideOffset={10} className="w-60">
//               <div className="mb-2 font-semibold text-gray-700">Sub Popover</div>
//               <ul className="space-y-1 mb-4">
//                 {dummyData("Sub").map((item, idx) => (
//                   <li key={idx} className="text-sm text-gray-600">
//                     {item}
//                   </li>
//                 ))}
//               </ul>

//               {/* Sub-Sub Popover */}
//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button variant="secondary" className="w-full">
//                     Open Deep Popover
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent side="right" sideOffset={10} className="w-56">
//                   <div className="mb-2 font-semibold text-gray-700">Nested Popover</div>
//                   <ul className="space-y-1">
//                     {dummyData("Deep").map((item, idx) => (
//                       <li key={idx} className="text-sm text-gray-600">
//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </PopoverContent>
//               </Popover>
//             </PopoverContent>
//           </Popover>
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import {
//   Popover,
//   PopoverTrigger,
//   PopoverContent,
// } from "@/components/ui/popover";
// import { Button } from "@/components/ui/button";

// const generateDummyData = (prefix) =>
//   Array.from({ length: 10 }, (_, i) => `${prefix} Item ${i + 1}`);

// export default function HoverPopoverList() {
//   const [openIndex, setOpenIndex] = useState(null);

//   const mainItems = generateDummyData("Main");
//   const subItems = (item) => generateDummyData(`Sub of ${item}`);

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button className="bg-blue-600 text-white hover:bg-blue-700">
//             Open Main List
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent side="right" className="w-64">
//           <div className="mb-2 font-bold text-gray-700">Main Items</div>
//           <ul className="space-y-1">
//             {mainItems.map((item, index) => (
//               <Popover
//                 key={index}
//                 open={openIndex === index}
//                 onOpenChange={(open) => setOpenIndex(open ? index : null)}
//               >
//                 <PopoverTrigger asChild>
//                   <div
//                     className="px-3 py-2 rounded hover:bg-gray-200 cursor-pointer text-sm font-medium text-gray-700 relative"
//                     onClick={() => setOpenIndex(index)}
//                     // onMouseLeave={() => setTimeout(() => setOpenIndex(null), 200)}
//                   >
//                     {item}
//                   </div>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   side="right"
//                   align="start"
//                   sideOffset={4}
//                   className="w-56"
//                   onClick={() => setOpenIndex(index)}
//                 //   onMouseLeave={() => setOpenIndex(null)}
//                 >
//                   <div className="font-semibold text-gray-700 mb-2">Sub Items</div>
//                   <ul className="space-y-1">
//                     {subItems(item).map((sub, i) => (
//                       <li key={i} className="text-sm text-gray-600 hover:bg-gray-100 px-2 py-1 rounded">
//                         {sub}
//                       </li>
//                     ))}
//                   </ul>
//                 </PopoverContent>
//               </Popover>
//             ))}
//           </ul>
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }


import React, { useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

const generateDummyData = (prefix) =>
  Array.from({ length: 3 }, (_, i) => `${prefix} Item ${i + 1}`);

export default function TripleNestedPopover() {
  const [openMain, setOpenMain] = useState(null); // which main item is hovered
  const [openSub, setOpenSub] = useState(null); // which sub item is clicked

  const mainItems = generateDummyData("Main");
  const subItems = (main) => generateDummyData(`Sub of ${main}`);
  const thirdItems = (sub) => generateDummyData(`Nested of ${sub}`);

  return (
    <div className="bg-gray-100">
      <Popover>
        <PopoverTrigger asChild>
          <Button className="bg-blue-600 text-left text-white hover:bg-blue-700">
            Open Main Popover
          </Button>
        </PopoverTrigger>
        <PopoverContent side="bottom"  align="start" className="">
          <div className="mb-2 font-bold text-gray-700">Main Items</div>
          <ul className="space-y-1">
            {mainItems.map((mainItem, mainIndex) => (
              <Popover
                key={mainIndex}
                open={openMain === mainIndex}
                onOpenChange={(open) => setOpenMain(open ? mainIndex : null)}
              >
                <PopoverTrigger asChild>
                  <div
                    className="px-3 py-2  hover:bg-gray-200 cursor-pointer text-sm text-gray-700"
                    onMouseEnter={() => setOpenMain(mainIndex)}
                    // onMouseLeave={() =>
                    //   setTimeout(() => {
                    //     if (openSub === null) setOpenMain(null);
                    //   }, 200)
                    // }
                  >
                    {mainItem}
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  side="right"
                  align="start"
                  sideOffset={4}
                  className="w-56"
                  onMouseEnter={() => setOpenMain(mainIndex)}
                //   onMouseLeave={() =>
                //     setTimeout(() => {
                //       if (openSub === null) setOpenMain(null);
                //     }, 200)
                //   }
                >
                  <div className="font-semibold text-gray-700 mb-2">
                    Sub Items
                  </div>
                  <ul className="space-y-1">
                    {subItems(mainItem).map((subItem, subIndex) => (
                      <Popover
                        key={subIndex}
                        open={openSub === subIndex}
                        onOpenChange={(open) =>
                          setOpenSub(open ? subIndex : null)
                        }
                      >
                        <PopoverTrigger asChild>
                          <div
                            className="px-2 py-1  hover:bg-gray-100 cursor-pointer text-sm text-gray-600"
                            onClick={() => setOpenSub(subIndex)}
                          >
                            {subItem}
                          </div>
                        </PopoverTrigger>
                        <PopoverContent
                          side="right"
                          align="start"
                          className="w-52"
                          onInteractOutside={() => setOpenSub(null)}
                        >
                          <div className="font-semibold text-gray-700 mb-2">
                            Nested Items
                          </div>
                          <ul className="space-y-1">
                            {thirdItems(subItem).map((nestedItem, i) => (
                              <li
                                key={i}
                                className="text-sm text-gray-600 hover:bg-gray-100 px-2 py-1 "
                              >
                                {nestedItem}
                              </li>
                            ))}
                          </ul>
                        </PopoverContent>
                      </Popover>
                    ))}
                  </ul>
                </PopoverContent>
              </Popover>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
}
