import {motion, AnimatePresence} from "framer-motion"
import {FiX} from "react-icons/fi";
export default function OverlayMenu({isOpen, onClose}){
  return(
    <AnimatePresence>
      { isOpen &&( 
         <motion.div className="fixed inset-0 flex items-center justify-center z-50"> 
         {/* when we click it then it should open with animation so we have used motion */}
          <button onClick ={onClose} className="absolute top-6 right-6 text-white text-3xl"> 
            {/* // when we press cross then this overlay should be crossed and closed */}
            <FiX/> {/*name of the cross button */}
          </button>
          {/* // now we have create a list of the items that has to be displayed ont the overlay menu */}
          <ul className="space-y-6 text-center">
            {[ "Home","About","Skills","Projects","Experience","Contact"].map((item,index)=> (
              <motion.li key={item}
              initial={{opacity:0, y:20}}
              animate={{opacity:1, y:0}}
              transition ={{delay:0.3 +index*0.1}}> 


              <a href={`#${item.toLowerCase()}`}
              onClick={onClose} // when any link is clicked among the array then wwe need to close this overlay menu and go to that section of the page
              className="text-4xl text-white font-semibold hover:text-pink-400 transition-colors duration-300">
                {item}
              </a>
              </motion.li>
            ))}

          </ul>
         </motion.div>
      )}
    </AnimatePresence>
  )

}