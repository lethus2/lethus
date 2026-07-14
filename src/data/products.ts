import keyboard from "../assets/keyboard.png";
import mouse from "../assets/mouse.png";
import mousepad from "../assets/mousepad.png";
import microphone from "../assets/yetixmic.png";


export const products = [

  {
    id:1,
    name:"Gaming Mouse",
    image:mouse,
    category:"Mouse",
    description:"High precision gaming mouse with RGB lighting",
    price:199,
    specs:[
      "16000 DPI",
      "RGB Lighting",
      "Wireless"
    ]
  },


  {
    id:2,
    name:"Mechanical Keyboard",
    image:keyboard,
    category:"Keyboard",
    description:"Premium mechanical keyboard for gaming",
    price:299,
    specs:[
      "RGB",
      "Mechanical Switch",
      "Anti Ghosting"
    ]
  },


  {
    id:3,
    name:"Gaming Microphone",
    image:microphone,
    category:"Audio",
    description:"Studio quality microphone for streaming",
    price:249,
    specs:[
      "Noise Canceling",
      "USB",
      "Studio Sound"
    ]
  },


  {
    id:4,
    name:"Premium Mouse Pad",
    image:mousepad,
    category:"Accessories",
    description:"XL speed surface mouse pad",
    price:89,
    specs:[
      "XL Size",
      "Speed Surface",
      "Anti Slip"
    ]
  }

];