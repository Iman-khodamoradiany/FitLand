import { useSelector } from "react-redux"
import DiscountSliderM from "../../molecules/DiscountSlider/DiscountSliderM"
import OptionOrganisms from "../../organisms/AptionOrganisms/OptionOrganisms"
import BestsellingProductO from "../../organisms/BestsellingProductO/BestsellingProductO"
import BikeO from "../../organisms/BikeO/BikeO"
import SoonComponentsO from "../../organisms/BikeO/SoonComponenetsO"
import NewwestProductO from "../../organisms/NewestProduct/NewwestProductO"
import PinkImageo from "../../organisms/PinkImage/PinkImageO"
import UnderHeader from "../../organisms/UnderHeader/UnderHeader"

function HomePage() {
    const data = useSelector(state => state.Products.Products)
    const filterProduct = data.filter(item => item.ViP == true || item.Offer !== undefined)

    return (
        <div>

            <div className="w-[85%] mx-auto justify-end items-end  flex flex-col   ">
                <div
                    className="w-[100%] py-6   " >
                    <UnderHeader />
                </div>
                <div
                    className="w-[100%] py-10   ">
                    <NewwestProductO />
                </div>

            </div>

            <div className="w-[100%] py-5">
                <PinkImageo />
            </div>

            <div className="w-[100%] mx-auto py-11">
                <DiscountSliderM Data={filterProduct.slice(1, 6)}/>
            </div>

            <div className="w-[100%] mx-auto py-11">
                <DiscountSliderM Data={filterProduct.slice(6, 12)}/>

            </div>

            <div className="w-[100%] mx-auto py-12">
                <BikeO />
            </div>

            <div className="w-[100%] mx-auto py-11">
                {/* <DiscountSliderOrganisms /> */}

            </div>

            <div className="w-[85%]  mx-auto  py-10 ">
                <BestsellingProductO />
            </div>

            <div className="w-[100%] mx-auto py-10">
                <SoonComponentsO />
            </div>

            <div className="w-[100%] mx-auto py-11">
                {/* <DiscountSliderOrganisms /> */}

            </div>

            <div className="w-[100%] mx-auto py-8">
                <OptionOrganisms />
            </div>

        </div>


    )
}
export default HomePage